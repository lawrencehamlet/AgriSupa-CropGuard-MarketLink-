/**
 * Shared domain types — the data contract between the AgriSupa frontend and
 * backend. These mirror exactly what each screen renders today.
 */

/* ------------------------------------------------------------------ */
/* Common                                                              */
/* ------------------------------------------------------------------ */

export type ISODateString = string; // e.g. "2026-06-27T01:59:00Z"

export type Paginated<T> = {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
};

export type GhanaRegion =
  | "Eastern"
  | "Volta"
  | "Ashanti"
  | "Greater Accra"
  | "Northern"
  | string;

/* ------------------------------------------------------------------ */
/* Auth                                                                */
/* ------------------------------------------------------------------ */

export type UserRole = "farmer" | "processor";

export type User = {
  id: string;
  fullName: string;
  email?: string;
  phone?: string;
  role: UserRole;
  region?: GhanaRegion;
  avatarUrl?: string;
  createdAt: ISODateString;
};

export type AuthSession = {
  user: User;
  /** Bearer token the frontend stores and sends on subsequent requests. */
  accessToken: string;
  /** Unix epoch seconds when accessToken expires. */
  expiresAt: number;
  refreshToken?: string;
};

export type GoogleSignInRequest = {
  /** The Google OAuth ID token (JWT) obtained client-side. */
  idToken: string;
};

export type EmailLoginRequest = {
  identifier: string; // email or phone
  password: string;
};

export type RegisterRequest = {
  role: UserRole;
  fullName: string;
  identifier: string; // email or phone
  region: GhanaRegion;
  password: string;
};

/* ------------------------------------------------------------------ */
/* Diagnostics (AI agent)                                              */
/* ------------------------------------------------------------------ */

/** Cloud = live AI agent; offline = on-device fallback model. */
export type DiagnosticMode = "cloud" | "offline";

export type DiagnosticStatus = "healthy" | "infected" | "inconclusive";

export type TreatmentKind = "organic" | "chemical" | "cultural";

export type Treatment = {
  id: string;
  kind: TreatmentKind;
  label: string;
  description: string;
};

/** Preset specimen shown in the diagnostic picker. */
export type Specimen = {
  id: string;
  label: string;
  /** Reference/thumbnail image URL. */
  imageUrl: string;
  alt: string;
  crop: string;
};

/**
 * Result produced by the AI diagnosis agent for a single uploaded image.
 */
export type DiagnosticReport = {
  id: string; // e.g. "AG-98241"
  crop: string; // e.g. "Cassava"
  status: DiagnosticStatus;
  /** Model confidence 0..1. */
  confidence: number;
  pathogen?: {
    name: string; // e.g. "Cassava Mosaic Geminivirus (CMG)"
    code?: string; // e.g. "CMG"
    description: string;
  };
  treatments: Treatment[];
  mode: DiagnosticMode;
  /** URL of the stored image that was analyzed. */
  imageUrl?: string;
  createdAt: ISODateString;
};

export type AnalyzeDiagnosticRequest = {
  /** The captured/uploaded crop image. Sent as multipart/form-data. */
  image: File | Blob;
  mode: DiagnosticMode;
  /** Optional preset specimen id when the user picked a preset. */
  specimenId?: string;
  /** Optional GPS hint to improve the AI agent's regional context. */
  location?: { lat: number; lng: number };
};

/* ------------------------------------------------------------------ */
/* B2B Processors                                                      */
/* ------------------------------------------------------------------ */

export type Processor = {
  id: string;
  name: string;
  location: string;
  region?: GhanaRegion;
  coordinates?: { lat: number; lng: number };
  /** Crops/sectors this processor buys, e.g. ["MANGO","PINEAPPLE"]. */
  tags: string[];
  /** True when matched to the current user's crop/diagnosis. */
  matched?: boolean;
  capacity?: string; // e.g. "500 Tons/Month"
  acceptedGrade?: string; // e.g. "A1 & Export"
  procurementOfficer?: {
    id: string;
    name: string;
    avatarUrl?: string;
    online: boolean;
  };
};

export type ChatMessage = {
  id: string;
  conversationId: string;
  /** Who sent it: the current user or the processor's officer. */
  sender: "user" | "processor";
  text: string;
  createdAt: ISODateString;
};

export type SendMessageRequest = {
  text: string;
};

export type EscrowContract = {
  id: string; // e.g. "8292-X"
  processorId: string;
  amount: number; // in minor units or whole GHS — see API doc
  currency: string; // "GHS"
  terms: string;
  status: "draft" | "proposed" | "locked" | "released" | "cancelled";
  createdAt: ISODateString;
};

export type DraftContractRequest = {
  processorId: string;
  listingId?: string;
  amount: number;
  currency?: string;
  terms?: string;
};

/* ------------------------------------------------------------------ */
/* Marketplace listings                                                */
/* ------------------------------------------------------------------ */

export type ListingStatus =
  | "awaiting_offers"
  | "matching_buyers"
  | "offer_negotiated"
  | "sold"
  | "expired";

export type Listing = {
  id: string;
  crop: string; // e.g. "Cassava"
  variety?: string; // e.g. "Bankye"
  quantityKg: number;
  region: GhanaRegion;
  status: ListingStatus;
  imageUrl?: string;
  /** Optional link back to the diagnosis that seeded this listing. */
  diagnosticReportId?: string;
  createdAt: ISODateString;
};

export type CreateListingRequest = {
  crop: string;
  variety?: string;
  quantityKg: number;
  region: GhanaRegion;
  diagnosticReportId?: string;
};

export type UpdateListingRequest = Partial<CreateListingRequest> & {
  status?: ListingStatus;
};

/** Market intelligence card shown on the listings screen. */
export type MarketInsight = {
  id: string;
  title: string; // e.g. "Market Heatmap"
  message: string; // e.g. "Demand for Cassava ... up 12% this week."
  crop?: string;
  region?: GhanaRegion;
  changePct?: number;
};
