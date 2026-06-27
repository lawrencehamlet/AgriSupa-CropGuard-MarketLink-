import { API_BASE_URL } from "./config";

/** Standard error envelope returned by the backend on non-2xx responses. */
export type ApiErrorBody = {
  error: {
    code: string;
    message: string;
    details?: unknown;
  };
};

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly details?: unknown;

  constructor(status: number, code: string, message: string, details?: unknown) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

let authToken: string | null = null;

/** Set/clear the bearer token used for authenticated requests. */
export function setAuthToken(token: string | null) {
  authToken = token;
}

export function getAuthToken() {
  return authToken;
}

type RequestOptions = Omit<RequestInit, "body"> & {
  /** JSON body — serialized automatically. Use `formData` for file uploads. */
  json?: unknown;
  /** Raw multipart body for image uploads (do not set Content-Type yourself). */
  formData?: FormData;
  /** Query string parameters. */
  query?: Record<string, string | number | boolean | undefined | null>;
};

function buildUrl(path: string, query?: RequestOptions["query"]) {
  const url = new URL(
    path.startsWith("http") ? path : `${API_BASE_URL}${path}`,
    typeof window === "undefined" ? "http://localhost" : window.location.origin,
  );
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined && value !== null) {
        url.searchParams.set(key, String(value));
      }
    }
  }
  // Return absolute for cross-origin, relative-safe for same origin.
  return path.startsWith("http") || API_BASE_URL.startsWith("http")
    ? url.toString()
    : `${url.pathname}${url.search}`;
}

/**
 * Thin typed wrapper around fetch. Handles auth headers, JSON (de)serialization,
 * multipart uploads, and error normalization into `ApiError`.
 */
export async function apiFetch<T>(
  path: string,
  options: RequestOptions = {},
): Promise<T> {
  const { json, formData, query, headers, ...rest } = options;

  const finalHeaders: Record<string, string> = {
    Accept: "application/json",
    ...(headers as Record<string, string>),
  };
  if (authToken) finalHeaders.Authorization = `Bearer ${authToken}`;

  let body: BodyInit | undefined;
  if (formData) {
    body = formData; // browser sets multipart boundary automatically
  } else if (json !== undefined) {
    finalHeaders["Content-Type"] = "application/json";
    body = JSON.stringify(json);
  }

  const res = await fetch(buildUrl(path, query), {
    ...rest,
    headers: finalHeaders,
    body,
  });

  if (res.status === 204) return undefined as T;

  const text = await res.text();
  const data = text ? JSON.parse(text) : undefined;

  if (!res.ok) {
    const err = (data as ApiErrorBody | undefined)?.error;
    throw new ApiError(
      res.status,
      err?.code ?? "unknown_error",
      err?.message ?? res.statusText,
      err?.details,
    );
  }

  return data as T;
}
