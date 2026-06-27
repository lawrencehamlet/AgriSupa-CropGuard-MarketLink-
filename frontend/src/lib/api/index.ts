/**
 * AgriSupa frontend API client.
 *
 * Usage:
 *   import { api } from "@/lib/api";
 *   const report = await api.diagnostics.analyzeCrop({ image, mode: "cloud" });
 *
 * The backend contract is documented in `docs/API_CONTRACT.md` and
 * `docs/openapi.yaml`. Set NEXT_PUBLIC_API_BASE_URL and NEXT_PUBLIC_USE_MOCKS=false
 * to point at the real backend.
 */
export * from "./types";
export { ApiError, setAuthToken, getAuthToken } from "./client";
export { API_BASE_URL, USE_MOCKS } from "./config";

import * as auth from "./auth";
import * as diagnostics from "./diagnostics";
import * as processors from "./processors";
import * as listings from "./listings";

export const api = {
  auth,
  diagnostics,
  processors,
  listings,
};

export { auth, diagnostics, processors, listings };
