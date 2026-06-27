"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/icon";
import { Skeleton } from "@/components/skeleton";
import { api } from "@/lib/api";
import type { ChatMessage, EscrowContract, Processor } from "@/lib/api";

const ICON_STYLES: Record<
  string,
  { icon: string; wrap: string; color: string }
> = {
  "blue-skies": {
    icon: "tsunami",
    wrap: "bg-secondary-container/30 border-secondary/20",
    color: "text-secondary",
  },
  caltech: {
    icon: "energy_savings_leaf",
    wrap: "bg-tertiary-container/30 border-tertiary/20",
    color: "text-tertiary",
  },
  hpw: {
    icon: "sunny",
    wrap: "bg-primary-container/30 border-primary/20",
    color: "text-primary",
  },
  cpc: {
    icon: "inventory",
    wrap: "bg-on-error-container/20 border-error/20",
    color: "text-error",
  },
};
const DEFAULT_STYLE = {
  icon: "factory",
  wrap: "bg-primary-container/30 border-primary/20",
  color: "text-primary",
};

const MAP_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCtin12oV-AkVZ2NHcWktoz0PxpqM0ggcW66dbE0IWsUzhx2zT5HGGrmbBipYRWxSn2GvDkMCmbIByrRShoX9OvlNDBDu3Zj8P9vA2rR0XT1Czg7IcrbFSn6aRPngGtHeg8HFucDEi5A7n62rdFYJSwWix8pf59e0Sxl-Mhlw8X57Ssp7W0jAZoMWHnIZhmzgq1Ut7OUaAWZH0vKP4aW7--i8j2DHIHV_k2ABD8pyf9EXPrmfOP8Ka66QJUpq2B6EBxaWtzcQWsxU-a";

const AGENT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKoyx_0FSaRuhYYZbsPJTujaHSRf97Kr5opiHjHQiaUi-gT-23WarcOPL7ee0QLrvBKarsPoLRraCXEmCD6DKT6W8uYNcI9V5z9Qv5gmDC-B-LlptzdiygJeZVwAq26gkhR1-NpJDwbK7geOQn2aVlJxe67donPwVOfNf7CnGgpJ7uyoAuCBQH-kw0QUkwd4tMlpisYZNx2B0tkWfnA8ZWw4SBL26Sz2ercPgx3LCt5hvokWLQEbplAiEx_P_4qGBkeWm4SrYTFJ1T";

export default function B2BMapPage() {
  const [processors, setProcessors] = useState<Processor[]>([]);
  const [loading, setLoading] = useState(true);

  const [active, setActive] = useState<Processor | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messagesLoading, setMessagesLoading] = useState(false);
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  const [contract, setContract] = useState<EscrowContract | null>(null);
  const [drafting, setDrafting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let on = true;
    (async () => {
      try {
        const list = await api.processors.listProcessors();
        if (on) setProcessors(list);
      } finally {
        if (on) setLoading(false);
      }
    })();
    return () => {
      on = false;
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function openDesk(p: Processor) {
    setActive(p);
    setContract(null);
    setMessages([]);
    setMessagesLoading(true);
    try {
      const msgs = await api.processors.getMessages(p.id);
      setMessages(msgs);
    } finally {
      setMessagesLoading(false);
    }
  }

  async function send() {
    const text = draft.trim();
    if (!text || !active) return;

    const tempId = `temp_${Date.now()}`;
    const optimistic: ChatMessage = {
      id: tempId,
      conversationId: active.id,
      sender: "user",
      text,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, optimistic]);
    setDraft("");
    setSending(true);
    try {
      const saved = await api.processors.sendMessage(active.id, { text });
      setMessages((prev) => prev.map((m) => (m.id === tempId ? saved : m)));
    } catch {
      setMessages((prev) => prev.filter((m) => m.id !== tempId));
      setDraft(text);
    } finally {
      setSending(false);
    }
  }

  async function draftContract() {
    if (!active) return;
    if (contract) {
      setContract(null);
      return;
    }
    setDrafting(true);
    try {
      const c = await api.processors.draftContract({
        processorId: active.id,
        amount: 65000,
      });
      setContract(c);
    } finally {
      setDrafting(false);
    }
  }

  const officer = active?.procurementOfficer;

  return (
    <div className="px-container-padding-mobile md:px-container-padding-desktop py-6 space-y-stack-lg">
      {/* Map Mockup */}
      <section className="relative w-full h-48 rounded-3xl overflow-hidden glass-card border border-primary/20">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${MAP_IMG}')` }}
        />
        <div className="absolute top-4 left-4 bg-primary/20 backdrop-blur-md border border-primary/40 rounded-full px-3 py-1 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span className="text-metadata-tag font-metadata-tag text-primary">
            SCANNING ACCRA SECTOR
          </span>
        </div>
      </section>

      {/* Processors directory */}
      <section>
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-headline-md font-headline-md text-on-surface">
            B2B Processors
          </h2>
          <span className="text-label-sm font-label-sm text-primary">
            {loading ? "Locating…" : `${processors.length} Active Buyers`}
          </span>
        </div>

        {loading ? (
          <div className="space-y-stack-md">
            {[0, 1, 2, 3].map((i) => (
              <div
                key={i}
                className="glass-card rounded-3xl p-4 flex items-start gap-stack-md"
              >
                <Skeleton className="w-14 h-14 rounded-2xl" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="w-40 h-4" />
                  <Skeleton className="w-28 h-3" />
                  <div className="flex gap-2 pt-1">
                    <Skeleton className="w-16 h-5 rounded" />
                    <Skeleton className="w-16 h-5 rounded" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-stack-md">
            {processors.map((p) => {
              const style = ICON_STYLES[p.id] ?? DEFAULT_STYLE;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => openDesk(p)}
                  className="w-full text-left glass-card rounded-3xl p-4 flex items-start gap-stack-md transition-all active:scale-[0.98] hover:-translate-y-0.5 animate-fade-in-up"
                >
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${style.wrap}`}
                  >
                    <Icon name={style.icon} className={`${style.color} text-3xl`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex justify-between">
                      <h3 className="text-body-lg font-bold text-on-surface">
                        {p.name}
                      </h3>
                      {p.matched && (
                        <span className="bg-primary/10 text-primary text-metadata-tag font-metadata-tag px-2 py-0.5 rounded-full border border-primary/20">
                          MATCHED
                        </span>
                      )}
                    </div>
                    <p className="text-label-sm font-label-sm text-on-surface-variant">
                      {p.location}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {p.tags.map((tag) => (
                        <span
                          key={tag}
                          className="bg-surface-container-highest text-on-surface-variant text-metadata-tag px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Procurement Desk */}
      {active && (
        <section className="space-y-stack-md bg-surface-container rounded-3xl p-6 border border-outline-variant animate-fade-in-up">
          <div className="flex justify-between items-center">
            <h2 className="text-headline-md font-headline-md text-primary">
              {active.name} Procurement Desk
            </h2>
            <button
              type="button"
              onClick={() => setActive(null)}
              className="p-2 bg-surface-container-highest rounded-full"
            >
              <Icon name="close" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant">
              <p className="text-metadata-tag font-metadata-tag text-on-surface-variant uppercase">
                Current Capacity
              </p>
              <p className="text-body-lg font-bold text-on-surface">
                {active.capacity ?? "On request"}
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant">
              <p className="text-metadata-tag font-metadata-tag text-on-surface-variant uppercase">
                Accepted Grade
              </p>
              <p className="text-body-lg font-bold text-primary">
                {active.acceptedGrade ?? "A1 & Export"}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95 status-glow"
          >
            <Icon name="handshake" />
            Negotiation Sandbox
          </button>

          {/* Chat */}
          <div className="mt-8 border-t border-outline-variant pt-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary-container overflow-hidden border border-primary/30">
                <img
                  className="object-cover w-full h-full"
                  alt={officer?.name ?? "Procurement officer"}
                  src={officer?.avatarUrl ?? AGENT_IMG}
                />
              </div>
              <div>
                <p className="text-label-sm font-bold text-on-surface">
                  {officer?.name ?? "Procurement Officer"}
                </p>
                <p className="text-[10px] text-primary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" />{" "}
                  {officer?.online === false ? "Away" : "Online"}
                </p>
              </div>
            </div>

            <div className="space-y-4 max-h-48 overflow-y-auto no-scrollbar mb-4">
              {messagesLoading ? (
                <>
                  <Skeleton className="h-12 w-3/4 rounded-2xl rounded-tl-none mr-8" />
                  <Skeleton className="h-10 w-2/3 rounded-2xl rounded-tr-none ml-auto" />
                </>
              ) : (
                messages.map((m) =>
                  m.sender === "processor" ? (
                    <div
                      key={m.id}
                      className="bg-surface-container-highest p-3 rounded-2xl rounded-tl-none mr-8 animate-fade-in-up"
                    >
                      <p className="text-label-sm text-on-surface">{m.text}</p>
                    </div>
                  ) : (
                    <div
                      key={m.id}
                      className={`bg-primary/20 border border-primary/20 p-3 rounded-2xl rounded-tr-none ml-8 animate-fade-in-up ${
                        m.id.startsWith("temp_") ? "opacity-60" : ""
                      }`}
                    >
                      <p className="text-label-sm text-on-surface">{m.text}</p>
                    </div>
                  ),
                )
              )}
              <div ref={chatEndRef} />
            </div>

            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") send();
                }}
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2 text-label-sm text-on-surface outline-none focus:border-primary"
                placeholder="Type message..."
                type="text"
              />
              <button
                type="button"
                onClick={send}
                disabled={sending || !draft.trim()}
                className="bg-primary-container/20 p-3 rounded-xl text-primary disabled:opacity-50"
              >
                <Icon
                  name={sending ? "progress_activity" : "send"}
                  className={sending ? "animate-spin" : ""}
                />
              </button>
            </div>
          </div>

          {/* Contract */}
          <div className="mt-6">
            <button
              type="button"
              onClick={draftContract}
              disabled={drafting}
              className="w-full py-3 border border-primary/40 border-dashed text-primary text-label-sm rounded-xl hover:bg-primary/5 transition-all flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {drafting && (
                <Icon name="progress_activity" className="animate-spin text-sm" />
              )}
              {drafting
                ? "Drafting…"
                : contract
                  ? "Hide Escrow Contract Proposal"
                  : "Draft Escrow Contract Proposal"}
            </button>

            {drafting && (
              <div className="mt-4 p-4 border border-dashed border-primary/30 bg-primary/5 rounded-2xl space-y-2">
                <Skeleton className="w-24 h-3" />
                <Skeleton className="w-full h-10" />
              </div>
            )}

            {contract && !drafting && (
              <div className="mt-4 p-4 border border-dashed border-primary/30 bg-primary/5 rounded-2xl animate-fade-in-up">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-metadata-tag font-bold text-primary">
                    DRAFT #{contract.id}
                  </span>
                  <Icon name="verified_user" className="text-primary text-sm" />
                </div>
                <p className="text-label-sm text-on-surface-variant leading-relaxed">
                  Secure B2B Escrow Lock: {contract.currency}{" "}
                  {contract.amount.toLocaleString()}. {contract.terms}
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
