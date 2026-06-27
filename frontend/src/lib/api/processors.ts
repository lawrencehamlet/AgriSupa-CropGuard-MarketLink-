import { apiFetch } from "./client";
import { USE_MOCKS } from "./config";
import { MOCK_PROCESSORS, delay } from "./mocks";
import type {
  ChatMessage,
  DraftContractRequest,
  EscrowContract,
  Processor,
  SendMessageRequest,
} from "./types";

export type ListProcessorsParams = {
  /** Filter to processors matching a crop or diagnostic. */
  crop?: string;
  diagnosticReportId?: string;
  region?: string;
  /** Map viewport filtering. */
  near?: { lat: number; lng: number; radiusKm?: number };
};

/** GET /processors — directory of B2B buyers (optionally matched/filtered). */
export async function listProcessors(
  params: ListProcessorsParams = {},
): Promise<Processor[]> {
  if (USE_MOCKS) return delay(MOCK_PROCESSORS);
  return apiFetch<Processor[]>("/processors", {
    query: {
      crop: params.crop,
      diagnosticReportId: params.diagnosticReportId,
      region: params.region,
      lat: params.near?.lat,
      lng: params.near?.lng,
      radiusKm: params.near?.radiusKm,
    },
  });
}

/** GET /processors/{id} — full procurement desk detail. */
export async function getProcessor(id: string): Promise<Processor> {
  if (USE_MOCKS) {
    const found = MOCK_PROCESSORS.find((p) => p.id === id) ?? MOCK_PROCESSORS[0];
    return delay(found);
  }
  return apiFetch<Processor>(`/processors/${id}`);
}

/** GET /processors/{id}/messages — conversation with the procurement officer. */
export async function getMessages(processorId: string): Promise<ChatMessage[]> {
  if (USE_MOCKS) {
    return delay([
      {
        id: "m1",
        conversationId: processorId,
        sender: "processor",
        text: "Hello! I see you have high-grade mangoes in Nsawam. Our current gate price is GHS 12.50 per kg. Interested?",
        createdAt: new Date().toISOString(),
      },
      {
        id: "m2",
        conversationId: processorId,
        sender: "user",
        text: "I can offer 5 tons by Friday, but looking for GHS 13.00 for A1 quality.",
        createdAt: new Date().toISOString(),
      },
    ]);
  }
  return apiFetch<ChatMessage[]>(`/processors/${processorId}/messages`);
}

/** POST /processors/{id}/messages — send a message in the negotiation. */
export async function sendMessage(
  processorId: string,
  body: SendMessageRequest,
): Promise<ChatMessage> {
  if (USE_MOCKS) {
    return delay({
      id: `m_${Date.now()}`,
      conversationId: processorId,
      sender: "user",
      text: body.text,
      createdAt: new Date().toISOString(),
    });
  }
  return apiFetch<ChatMessage>(`/processors/${processorId}/messages`, {
    method: "POST",
    json: body,
  });
}

/** POST /contracts/draft — generate an escrow contract proposal. */
export async function draftContract(
  body: DraftContractRequest,
): Promise<EscrowContract> {
  if (USE_MOCKS) {
    return delay({
      id: "8292-X",
      processorId: body.processorId,
      amount: body.amount || 65000,
      currency: body.currency ?? "GHS",
      terms:
        body.terms ??
        "Secure B2B Escrow Lock. Funds will be released upon QR validation at the processor logistics gate.",
      status: "draft",
      createdAt: new Date().toISOString(),
    });
  }
  return apiFetch<EscrowContract>("/contracts/draft", {
    method: "POST",
    json: body,
  });
}
