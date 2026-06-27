import { apiFetch } from "./client";
import { USE_MOCKS } from "./config";
import { MOCK_DIAGNOSTIC_REPORT, MOCK_SPECIMENS, delay } from "./mocks";
import type {
  AnalyzeDiagnosticRequest,
  DiagnosticReport,
  Paginated,
  Specimen,
} from "./types";

/**
 * GET /diagnostics/specimens — preset specimens for the picker.
 */
export async function listSpecimens(): Promise<Specimen[]> {
  if (USE_MOCKS) return delay(MOCK_SPECIMENS);
  return apiFetch<Specimen[]>("/diagnostics/specimens");
}

/**
 * POST /diagnostics/analyze — **AI agent endpoint**.
 *
 * Uploads a captured crop image (multipart/form-data) and returns the AI
 * agent's diagnosis: status, pathogen, confidence, and treatment options.
 * In `cloud` mode this runs the hosted vision agent; in `offline` mode the
 * backend may route to a lightweight on-device-compatible model.
 */
export async function analyzeCrop(
  req: AnalyzeDiagnosticRequest,
): Promise<DiagnosticReport> {
  if (USE_MOCKS) {
    return delay({ ...MOCK_DIAGNOSTIC_REPORT, mode: req.mode }, 2000);
  }

  const form = new FormData();
  form.append("image", req.image);
  form.append("mode", req.mode);
  if (req.specimenId) form.append("specimenId", req.specimenId);
  if (req.location) form.append("location", JSON.stringify(req.location));

  return apiFetch<DiagnosticReport>("/diagnostics/analyze", {
    method: "POST",
    formData: form,
  });
}

/** GET /diagnostics/{id} — fetch a previously generated report. */
export async function getReport(id: string): Promise<DiagnosticReport> {
  if (USE_MOCKS) return delay({ ...MOCK_DIAGNOSTIC_REPORT, id });
  return apiFetch<DiagnosticReport>(`/diagnostics/${id}`);
}

/** GET /diagnostics — the user's diagnosis history. */
export async function listReports(
  page = 1,
  pageSize = 20,
): Promise<Paginated<DiagnosticReport>> {
  if (USE_MOCKS) {
    return delay({
      items: [MOCK_DIAGNOSTIC_REPORT],
      page,
      pageSize,
      total: 1,
    });
  }
  return apiFetch<Paginated<DiagnosticReport>>("/diagnostics", {
    query: { page, pageSize },
  });
}
