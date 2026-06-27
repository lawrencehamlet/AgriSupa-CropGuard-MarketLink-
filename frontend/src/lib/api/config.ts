/**
 * Central configuration for the AgriSupa frontend API client.
 *
 * The backend team only needs to implement the endpoints documented in
 * `docs/API_CONTRACT.md` (and `docs/openapi.yaml`). The frontend talks to a
 * single base URL configured here.
 */

/** Base URL of the AgriSupa backend, e.g. https://api.agrisupa.com/v1 */
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/$/, "") ?? "/api";

/**
 * When `true` the client returns local mock data instead of hitting the
 * network. This keeps the UI demo working before the backend exists.
 * Set NEXT_PUBLIC_USE_MOCKS=false once real endpoints are live.
 */
export const USE_MOCKS =
  (process.env.NEXT_PUBLIC_USE_MOCKS ?? "true").toLowerCase() !== "false";
