import { apiFetch } from "./client";
import { USE_MOCKS } from "./config";
import { MOCK_LISTINGS, MOCK_MARKET_INSIGHT, MOCK_REGIONS, delay } from "./mocks";
import type {
  CreateListingRequest,
  GhanaRegion,
  Listing,
  MarketInsight,
  Processor,
  UpdateListingRequest,
} from "./types";
import { MOCK_PROCESSORS } from "./mocks";

/** GET /listings — the current user's offers. */
export async function listListings(): Promise<Listing[]> {
  if (USE_MOCKS) return delay(MOCK_LISTINGS);
  return apiFetch<Listing[]>("/listings");
}

/** POST /listings — publish a new offer. */
export async function createListing(
  body: CreateListingRequest,
): Promise<Listing> {
  if (USE_MOCKS) {
    return delay({
      id: `l_${Date.now()}`,
      crop: body.crop,
      variety: body.variety,
      quantityKg: body.quantityKg,
      region: body.region,
      status: "awaiting_offers",
      diagnosticReportId: body.diagnosticReportId,
      createdAt: new Date().toISOString(),
    });
  }
  return apiFetch<Listing>("/listings", { method: "POST", json: body });
}

/** PATCH /listings/{id} — update or change status of an offer. */
export async function updateListing(
  id: string,
  body: UpdateListingRequest,
): Promise<Listing> {
  if (USE_MOCKS) {
    const base = MOCK_LISTINGS.find((l) => l.id === id) ?? MOCK_LISTINGS[0];
    return delay({ ...base, ...body });
  }
  return apiFetch<Listing>(`/listings/${id}`, { method: "PATCH", json: body });
}

/** DELETE /listings/{id} */
export async function deleteListing(id: string): Promise<void> {
  if (USE_MOCKS) return delay(undefined);
  return apiFetch<void>(`/listings/${id}`, { method: "DELETE" });
}

/** GET /listings/{id}/matches — processors matched to a listing. */
export async function getListingMatches(id: string): Promise<Processor[]> {
  if (USE_MOCKS) return delay(MOCK_PROCESSORS.filter((p) => p.matched));
  return apiFetch<Processor[]>(`/listings/${id}/matches`);
}

/** GET /market/insights — market intelligence cards. */
export async function getMarketInsights(): Promise<MarketInsight[]> {
  if (USE_MOCKS) return delay([MOCK_MARKET_INSIGHT]);
  return apiFetch<MarketInsight[]>("/market/insights");
}

/** GET /reference/regions — supported Ghana regions for dropdowns. */
export async function listRegions(): Promise<GhanaRegion[]> {
  if (USE_MOCKS) return delay(MOCK_REGIONS);
  return apiFetch<GhanaRegion[]>("/reference/regions");
}
