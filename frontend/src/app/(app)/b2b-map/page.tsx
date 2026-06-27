"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";

type Processor = {
  id: string;
  name: string;
  location: string;
  icon: string;
  iconWrap: string;
  iconColor: string;
  matched?: boolean;
  tags: string[];
};

const PROCESSORS: Processor[] = [
  {
    id: "blue-skies",
    name: "Blue Skies Ltd",
    location: "Nsawam, Eastern Region",
    icon: "tsunami",
    iconWrap: "bg-secondary-container/30 border-secondary/20",
    iconColor: "text-secondary",
    matched: true,
    tags: ["MANGO", "PINEAPPLE"],
  },
  {
    id: "caltech",
    name: "Caltech Ventures",
    location: "Ho, Volta Region",
    icon: "energy_savings_leaf",
    iconWrap: "bg-tertiary-container/30 border-tertiary/20",
    iconColor: "text-tertiary",
    tags: ["CASSAVA", "STARCH"],
  },
  {
    id: "hpw",
    name: "HPW Fresh & Dry",
    location: "Adeiso",
    icon: "sunny",
    iconWrap: "bg-primary-container/30 border-primary/20",
    iconColor: "text-primary",
    tags: ["TROPICAL FRUIT", "COCONUT"],
  },
  {
    id: "cpc",
    name: "CPC Tema",
    location: "Tema Industrial Area",
    icon: "inventory",
    iconWrap: "bg-on-error-container/20 border-error/20",
    iconColor: "text-error",
    tags: ["COCOA", "BUTTER"],
  },
];

const MAP_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCtin12oV-AkVZ2NHcWktoz0PxpqM0ggcW66dbE0IWsUzhx2zT5HGGrmbBipYRWxSn2GvDkMCmbIByrRShoX9OvlNDBDu3Zj8P9vA2rR0XT1Czg7IcrbFSn6aRPngGtHeg8HFucDEi5A7n62rdFYJSwWix8pf59e0Sxl-Mhlw8X57Ssp7W0jAZoMWHnIZhmzgq1Ut7OUaAWZH0vKP4aW7--i8j2DHIHV_k2ABD8pyf9EXPrmfOP8Ka66QJUpq2B6EBxaWtzcQWsxU-a";

const AGENT_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBKoyx_0FSaRuhYYZbsPJTujaHSRf97Kr5opiHjHQiaUi-gT-23WarcOPL7ee0QLrvBKarsPoLRraCXEmCD6DKT6W8uYNcI9V5z9Qv5gmDC-B-LlptzdiygJeZVwAq26gkhR1-NpJDwbK7geOQn2aVlJxe67donPwVOfNf7CnGgpJ7uyoAuCBQH-kw0QUkwd4tMlpisYZNx2B0tkWfnA8ZWw4SBL26Sz2ercPgx3LCt5hvokWLQEbplAiEx_P_4qGBkeWm4SrYTFJ1T";

export default function B2BMapPage() {
  const [activeDesk, setActiveDesk] = useState<string | null>(null);
  const [showContract, setShowContract] = useState(false);

  function openDesk(name: string) {
    setActiveDesk(name);
    setShowContract(false);
  }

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
            {PROCESSORS.length} Active Buyers
          </span>
        </div>

        <div className="space-y-stack-md">
          {PROCESSORS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => openDesk(p.name)}
              className="w-full text-left glass-card rounded-3xl p-4 flex items-start gap-stack-md transition-all active:scale-[0.98] hover:-translate-y-0.5"
            >
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center border ${p.iconWrap}`}
              >
                <Icon name={p.icon} className={`${p.iconColor} text-3xl`} />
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
          ))}
        </div>
      </section>

      {/* Procurement Desk */}
      {activeDesk && (
        <section className="space-y-stack-md bg-surface-container rounded-3xl p-6 border border-outline-variant animate-fade-in-up">
          <div className="flex justify-between items-center">
            <h2 className="text-headline-md font-headline-md text-primary">
              {activeDesk} Procurement Desk
            </h2>
            <button
              type="button"
              onClick={() => setActiveDesk(null)}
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
                500 Tons/Month
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-surface-container-low border border-outline-variant">
              <p className="text-metadata-tag font-metadata-tag text-on-surface-variant uppercase">
                Accepted Grade
              </p>
              <p className="text-body-lg font-bold text-primary">A1 &amp; Export</p>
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
                  alt="Procurement officer Kwame Mensah"
                  src={AGENT_IMG}
                />
              </div>
              <div>
                <p className="text-label-sm font-bold text-on-surface">
                  Kwame Mensah
                </p>
                <p className="text-[10px] text-primary flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-primary rounded-full" /> Online
                </p>
              </div>
            </div>
            <div className="space-y-4 max-h-48 overflow-y-auto no-scrollbar mb-4">
              <div className="bg-surface-container-highest p-3 rounded-2xl rounded-tl-none mr-8">
                <p className="text-label-sm text-on-surface">
                  Hello! I see you have high-grade mangoes in Nsawam. Our current
                  gate price is GHS 12.50 per kg. Interested?
                </p>
              </div>
              <div className="bg-primary/20 border border-primary/20 p-3 rounded-2xl rounded-tr-none ml-8">
                <p className="text-label-sm text-on-surface">
                  I can offer 5 tons by Friday, but looking for GHS 13.00 for A1
                  quality.
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              <input
                className="flex-1 bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2 text-label-sm text-on-surface outline-none focus:border-primary"
                placeholder="Type message..."
                type="text"
              />
              <button
                type="button"
                className="bg-primary-container/20 p-3 rounded-xl text-primary"
              >
                <Icon name="send" />
              </button>
            </div>
          </div>

          {/* Contract */}
          <div className="mt-6">
            <button
              type="button"
              onClick={() => setShowContract((v) => !v)}
              className="w-full py-3 border border-primary/40 border-dashed text-primary text-label-sm rounded-xl hover:bg-primary/5 transition-all"
            >
              Draft Escrow Contract Proposal
            </button>
            {showContract && (
              <div className="mt-4 p-4 border border-dashed border-primary/30 bg-primary/5 rounded-2xl animate-fade-in-up">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-metadata-tag font-bold text-primary">
                    DRAFT #8292-X
                  </span>
                  <Icon name="verified_user" className="text-primary text-sm" />
                </div>
                <p className="text-label-sm text-on-surface-variant leading-relaxed">
                  Secure B2B Escrow Lock: GHS 65,000.00. Funds will be released
                  upon QR validation at Blue Skies logistics gate.
                </p>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
