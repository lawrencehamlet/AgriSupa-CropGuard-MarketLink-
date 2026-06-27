# AgriSupa Backend Integration Guide

Audience: the **backend team** building the API that powers the AgriSupa
CropGuard + MarketLink app.

This guide explains *what to build, why, and how the frontend consumes it*. It
complements the two machine/spec references:

- [`API_CONTRACT.md`](./API_CONTRACT.md) — concise endpoint contract
- [`openapi.yaml`](./openapi.yaml) — OpenAPI 3.1 spec (import into Swagger/Postman/codegen)
- [`../src/lib/api`](../src/lib/api) — the typed client the app actually calls

---

## 1. Architecture overview

```mermaid
flowchart LR
  subgraph Client [Next.js Frontend]
    UI[Screens: Diagnostic / B2B Map / Listings]
    SDK[src/lib/api client]
    UI --> SDK
  end
  SDK -->|HTTPS + Bearer JWT| API[(AgriSupa Backend API)]
  API --> DB[(Database)]
  API --> OBJ[(Object storage / CDN<br/>crop images)]
  API --> AGENT[[AI Vision Agent<br/>crop diagnosis]]
```

- The frontend is a **stateless SPA-style client**. It holds a JWT and calls the
  backend over HTTPS. It never talks to the database or the AI agent directly.
- The backend is the single integration point. It owns auth, persistence, image
  storage, and orchestration of the AI agent.
- Today the frontend runs against **local mocks** (`NEXT_PUBLIC_USE_MOCKS=true`).
  Flipping that to `false` makes every call in `src/lib/api` hit your endpoints —
  no frontend code changes required.

---

## 2. Conventions (read first)

| Topic | Rule |
|-------|------|
| Base URL | `NEXT_PUBLIC_API_BASE_URL`, e.g. `https://api.agrisupa.com/v1` |
| Auth | `Authorization: Bearer <accessToken>` on every authenticated request |
| Request body | `application/json` (except image upload → `multipart/form-data`) |
| Response body | `application/json` |
| Timestamps | ISO-8601 UTC strings, e.g. `2026-06-27T01:59:00Z` |
| IDs | Opaque strings (the UI never parses them) |
| Money | GHS; send `amount` + `currency` |
| Empty success | `204 No Content` is acceptable (e.g. logout, delete) |
| Casing | `camelCase` JSON keys (matches the TypeScript types) |

### Error envelope

Every non-2xx response must use this shape:

```json
{
  "error": {
    "code": "invalid_credentials",
    "message": "Email or password is incorrect.",
    "details": { "field": "password" }
  }
}
```

- `code` — stable machine string the frontend can branch on.
- `message` — safe to display to users.
- `details` — optional, for field-level validation errors.

Suggested status codes: `400` validation, `401` unauthenticated, `403`
forbidden, `404` not found, `409` conflict (e.g. email exists), `422`
unprocessable (e.g. bad image), `429` rate limited, `5xx` server.

---

## 3. Authentication

The app's primary login is **Google only**; email/phone exists for the signup
screen.

### Flow

```mermaid
sequenceDiagram
  participant U as User
  participant FE as Frontend
  participant BE as Backend
  U->>FE: Tap "Continue with Google"
  FE->>FE: Google OAuth → idToken (JWT)
  FE->>BE: POST /auth/google { idToken }
  BE->>BE: Verify idToken, upsert user, issue session
  BE-->>FE: AuthSession { user, accessToken, expiresAt, refreshToken? }
  FE->>BE: Subsequent calls with Authorization: Bearer accessToken
```

### Endpoints

| Method & Path | Body | Returns |
|---------------|------|---------|
| `POST /auth/google` | `{ idToken }` | `AuthSession` |
| `POST /auth/login` | `{ identifier, password }` | `AuthSession` |
| `POST /auth/register` | `{ role, fullName, identifier, region, password }` | `AuthSession` |
| `GET /auth/me` | – | `User` |
| `POST /auth/logout` | – | `204` |

- `identifier` is **email or phone** (accept both).
- `role` is `farmer` or `processor`.
- `AuthSession.expiresAt` is Unix epoch **seconds**.
- Verify the Google `idToken` server-side against Google's certs; never trust the
  client's claims.

---

## 4. The AI diagnosis agent (core feature)

`POST /diagnostics/analyze` is the **crop image capture** flow and is expected to
be backed by an **AI vision agent**.

```mermaid
sequenceDiagram
  participant FE as Frontend
  participant BE as Backend
  participant ST as Object Storage
  participant AG as AI Vision Agent
  FE->>BE: POST /diagnostics/analyze (multipart: image, mode, specimenId?, location?)
  BE->>ST: Store image, get imageUrl
  BE->>AG: Run inference on image (+ region context)
  AG-->>BE: status, pathogen, confidence, treatments
  BE-->>FE: DiagnosticReport (persisted)
```

### Request — `multipart/form-data`

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `image` | file (binary) | yes | JPG/PNG, ≤ 10 MB — captured crop photo |
| `mode` | `cloud` \| `offline` | yes | `cloud` = hosted agent; `offline` = lightweight fallback |
| `specimenId` | string | no | Set when user picked a preset specimen |
| `location` | string | no | JSON `{ "lat": number, "lng": number }` for regional context |

### Response `200` — `DiagnosticReport`

```json
{
  "id": "AG-98241",
  "crop": "Cassava",
  "status": "infected",
  "confidence": 0.94,
  "pathogen": {
    "name": "Cassava Mosaic Geminivirus (CMG)",
    "code": "CMG",
    "description": "Mosaic patterns, leaf distortion, stunted growth..."
  },
  "treatments": [
    { "id": "organic",  "kind": "organic",  "label": "Organic Treatment",  "description": "..." },
    { "id": "chemical", "kind": "chemical", "label": "Chemical Treatment", "description": "..." }
  ],
  "mode": "cloud",
  "imageUrl": "https://cdn.agrisupa.com/uploads/ag-98241.jpg",
  "createdAt": "2026-06-27T01:59:00Z"
}
```

### Agent integration rules

- `status`: `healthy` | `infected` | `inconclusive`.
- For `healthy`, omit/empty `pathogen` and `treatments` are optional.
- `confidence` is `0..1`; UI renders it as a percentage.
- `treatments[].kind` is `organic` | `chemical` | `cultural` (drives the UI icon).
- Persist every analysis so `GET /diagnostics` and `GET /diagnostics/{id}` work.
- Keep `crop` values aligned with `Processor.tags` so "Match with B2B Processors"
  can link a diagnosis to buyers.
- **Latency**: the UI shows a skeleton loader and a spinning button during the
  call. Target < 5s for `cloud`; if longer, consider an async job pattern (see §8).

### Other diagnostics endpoints

| Method & Path | Returns |
|---------------|---------|
| `GET /diagnostics/specimens` | `Specimen[]` (preset picker) |
| `GET /diagnostics` | `Paginated<DiagnosticReport>` (history) |
| `GET /diagnostics/{id}` | `DiagnosticReport` |

---

## 5. B2B processors & negotiation

Consumed by the **B2B Map** screen.

| Method & Path | Purpose | Returns |
|---------------|---------|---------|
| `GET /processors` | Directory (filter by `crop`, `diagnosticReportId`, `region`, `lat/lng/radiusKm`) | `Processor[]` |
| `GET /processors/{id}` | Procurement desk detail (capacity, accepted grade, officer) | `Processor` |
| `GET /processors/{id}/messages` | Negotiation history | `ChatMessage[]` |
| `POST /processors/{id}/messages` | Send a message | `ChatMessage` |
| `POST /contracts/draft` | Draft an escrow contract | `EscrowContract` |

Frontend behaviors to support:
- The directory shows **skeletons** while loading and a `MATCHED` badge when
  `Processor.matched === true`.
- Chat uses **optimistic send**: the UI appends the user's message immediately,
  then replaces it with your `POST .../messages` response. Return the persisted
  message (same `text`, real `id`, `createdAt`).
- For real-time officer replies, see §8 (polling vs websockets).
- `POST /contracts/draft` returns an `EscrowContract` with `status: "draft"`. The
  UI shows `currency amount` and `terms`.

---

## 6. Marketplace listings

Consumed by the **Listings** screen.

| Method & Path | Purpose | Returns |
|---------------|---------|---------|
| `GET /listings` | The user's offers | `Listing[]` |
| `POST /listings` | Publish an offer | `Listing` |
| `PATCH /listings/{id}` | Update / change status | `Listing` |
| `DELETE /listings/{id}` | Remove an offer | `204` |
| `GET /listings/{id}/matches` | Matched processors | `Processor[]` |
| `GET /market/insights` | Market intelligence cards | `MarketInsight[]` |
| `GET /reference/regions` | Region dropdown options | `string[]` |

Frontend behaviors to support:
- **Optimistic create**: the new listing is shown instantly with a "Publishing…"
  state, then reconciled with your `POST /listings` response. On error the UI
  rolls it back — so return proper error envelopes.
- **Optimistic delete**: removed instantly, restored if `DELETE` fails.
- `Listing.status`: `awaiting_offers` | `matching_buyers` | `offer_negotiated` |
  `sold` | `expired`.
- New listings should default to `awaiting_offers`.

---

## 7. Data models

Authoritative definitions live in two places (keep them in sync):

- TypeScript: [`../src/lib/api/types.ts`](../src/lib/api/types.ts)
- OpenAPI schemas: [`openapi.yaml`](./openapi.yaml) → `components.schemas`

Core entities: `User`, `AuthSession`, `Specimen`, `DiagnosticReport`,
`Treatment`, `Processor`, `ChatMessage`, `EscrowContract`, `Listing`,
`MarketInsight`, and the generic `Paginated<T>`.

### Pagination

List endpoints that can grow (e.g. diagnostics history) return:

```json
{ "items": [ /* ... */ ], "page": 1, "pageSize": 20, "total": 137 }
```

Query params: `?page=1&pageSize=20`.

---

## 8. Real-time, async jobs & uploads

These are recommendations where the contract leaves room for backend choices.

- **Chat replies**: simplest is short-poll `GET /processors/{id}/messages` every
  few seconds while the desk is open. If you prefer push, expose a WebSocket/SSE
  channel and document the URL; the frontend can adopt it later.
- **Long AI jobs**: if `cloud` analysis can exceed ~5s, switch
  `POST /diagnostics/analyze` to return `202 Accepted` with a job id and add
  `GET /diagnostics/jobs/{id}` for polling. Tell us and we'll adapt the client.
- **Image uploads**: accept direct `multipart/form-data` to
  `/diagnostics/analyze`. For very large/slow networks, a pre-signed upload URL
  flow is acceptable — coordinate the contract change first.
- **Rate limiting**: return `429` with the error envelope; the UI surfaces the
  message.

---

## 9. Local development

```bash
# frontend/.env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/v1
NEXT_PUBLIC_USE_MOCKS=false   # set true to use built-in mock data
```

- With `NEXT_PUBLIC_USE_MOCKS=true`, the app serves realistic mock data and never
  calls the network — useful for frontend work before the API exists.
- Enable permissive **CORS** for the frontend origin during development.
- The mock payloads in [`../src/lib/api/mocks.ts`](../src/lib/api/mocks.ts) are
  good fixtures to mirror in your responses.

---

## 10. Implementation checklist

Suggested build order (each milestone unblocks a screen end-to-end):

- [ ] **M1 Auth** — `/auth/google`, `/auth/me`, `/auth/logout` (+ `/auth/login`,
      `/auth/register`). JWT issuance + Google token verification.
- [ ] **M2 Diagnostics** — image upload + storage, AI agent wiring,
      `/diagnostics/analyze`, `/diagnostics/specimens`, history endpoints.
- [ ] **M3 Processors** — `/processors`, `/processors/{id}`, messaging, contract draft.
- [ ] **M4 Listings** — listings CRUD, matches, `/market/insights`,
      `/reference/regions`.
- [ ] **Cross-cutting** — error envelope, pagination, CORS, rate limiting, auth
      middleware on protected routes.

When an endpoint is live, set `NEXT_PUBLIC_USE_MOCKS=false` and verify the
corresponding screen against the real backend.
