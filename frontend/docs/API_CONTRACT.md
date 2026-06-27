# AgriSupa API Contract (for the Backend Team)

This document is the source of truth for what the **frontend expects from the backend**.
It is derived directly from the screens already built in the app.

- Machine-readable spec: [`openapi.yaml`](./openapi.yaml) (OpenAPI 3.1 — import into Swagger UI / Postman / code generators)
- Typed client the frontend actually calls: [`../src/lib/api`](../src/lib/api)

## Conventions

- **Base URL**: configured via `NEXT_PUBLIC_API_BASE_URL` (e.g. `https://api.agrisupa.com/v1`).
- **Auth**: Bearer JWT in `Authorization: Bearer <accessToken>`. Token comes from any of the auth endpoints.
- **Content type**: `application/json` for everything except image upload, which is `multipart/form-data`.
- **Money**: amounts are in **GHS** (whole units unless a `currency`/minor-unit convention is agreed).
- **Timestamps**: ISO-8601 UTC strings (e.g. `2026-06-27T01:59:00Z`).
- **Errors**: non-2xx responses return:

```json
{ "error": { "code": "invalid_credentials", "message": "Human readable", "details": {} } }
```

## Endpoint summary

| Area | Method & Path | Purpose |
|------|---------------|---------|
| Auth | `POST /auth/google` | Exchange Google ID token → session (primary login) |
| Auth | `POST /auth/login` | Email/phone + password login |
| Auth | `POST /auth/register` | Create farmer/processor account |
| Auth | `GET /auth/me` | Current user |
| Auth | `POST /auth/logout` | End session |
| Diagnostics | `GET /diagnostics/specimens` | Preset specimens for the picker |
| **Diagnostics** | **`POST /diagnostics/analyze`** | **AI agent: analyze a crop image → diagnosis** |
| Diagnostics | `GET /diagnostics` | Diagnosis history |
| Diagnostics | `GET /diagnostics/{id}` | Single report |
| Processors | `GET /processors` | B2B buyer directory (matched/filtered/geo) |
| Processors | `GET /processors/{id}` | Procurement desk detail |
| Processors | `GET /processors/{id}/messages` | Negotiation messages |
| Processors | `POST /processors/{id}/messages` | Send negotiation message |
| Processors | `POST /contracts/draft` | Draft escrow contract |
| Listings | `GET /listings` | User's offers |
| Listings | `POST /listings` | Publish offer |
| Listings | `PATCH /listings/{id}` | Update/change status |
| Listings | `DELETE /listings/{id}` | Remove offer |
| Listings | `GET /listings/{id}/matches` | Processors matched to a listing |
| Market | `GET /market/insights` | Market intelligence cards |
| Reference | `GET /reference/regions` | Ghana regions for dropdowns |

## The AI agent endpoint (most important)

`POST /diagnostics/analyze` is powered by an **AI vision agent**. The "capture image of crops"
flow on the Diagnostic screen calls this.

**Request** — `multipart/form-data`:

| Field | Type | Notes |
|-------|------|-------|
| `image` | file (binary) | JPG/PNG, max 10MB — the captured crop photo |
| `mode` | `cloud` \| `offline` | `cloud` = hosted agent; `offline` = lightweight fallback |
| `specimenId` | string (optional) | Set when the user picked a preset specimen |
| `location` | string (optional) | JSON `{ "lat": number, "lng": number }` for regional context |

**Response** `200` — `DiagnosticReport`:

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
    { "id": "organic", "kind": "organic", "label": "Organic Treatment", "description": "..." },
    { "id": "chemical", "kind": "chemical", "label": "Chemical Treatment", "description": "..." }
  ],
  "mode": "cloud",
  "imageUrl": "https://cdn.agrisupa.com/uploads/ag-98241.jpg",
  "createdAt": "2026-06-27T01:59:00Z"
}
```

Notes for the agent integration:
- Return `status: "healthy"` with empty/absent `pathogen` when no disease is detected.
- `confidence` is `0..1`; the UI surfaces it as a percentage.
- `treatments` may be empty for healthy crops.
- The frontend lets the user jump from a diagnosis to "Match with B2B Processors" — so it's helpful if the
  report's `crop` aligns with `Processor.tags` values.

## Auth flow

1. The primary login screen offers **Continue with Google** only. The frontend obtains a Google ID token
   and calls `POST /auth/google`.
2. `POST /auth/login` and `POST /auth/register` exist for email/phone accounts (signup screen).
3. All three return `AuthSession { user, accessToken, expiresAt, refreshToken? }`. The frontend stores
   `accessToken` and sends it as a bearer token.

## Data models

All schemas are defined in [`openapi.yaml`](./openapi.yaml) under `components.schemas`, and as TypeScript
types in [`../src/lib/api/types.ts`](../src/lib/api/types.ts). Key entities:

- `User`, `AuthSession`
- `Specimen`, `DiagnosticReport`, `Treatment`
- `Processor`, `ChatMessage`, `EscrowContract`
- `Listing`, `MarketInsight`

## Local development against mocks

Until the backend is live, the frontend serves realistic mock data:

```bash
# frontend/.env.local
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/v1
NEXT_PUBLIC_USE_MOCKS=true   # flip to false to hit the real backend
```

When `NEXT_PUBLIC_USE_MOCKS=false`, every client function in `src/lib/api` issues a real HTTP request
to the paths above. No frontend code changes are required to switch over.
