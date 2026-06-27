"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/icon";
import { Skeleton } from "@/components/skeleton";
import { api } from "@/lib/api";
import type {
  DiagnosticReport,
  DiagnosticStatus,
  Specimen,
  TreatmentKind,
} from "@/lib/api";

type AnalysisState = "idle" | "loading" | "done" | "error";

const STATUS_BADGE: Record<
  DiagnosticStatus,
  { label: string; className: string; dot: string }
> = {
  infected: {
    label: "INFECTED",
    className: "bg-error-container/30 text-error",
    dot: "bg-error",
  },
  healthy: {
    label: "HEALTHY",
    className: "bg-primary/15 text-primary",
    dot: "bg-primary",
  },
  inconclusive: {
    label: "INCONCLUSIVE",
    className: "bg-tertiary/15 text-tertiary",
    dot: "bg-tertiary",
  },
};

const TREATMENT_ICON: Record<TreatmentKind, string> = {
  organic: "eco",
  chemical: "science",
  cultural: "agriculture",
};

export default function DiagnosticPage() {
  const [cloudMode, setCloudMode] = useState(true);
  const [specimens, setSpecimens] = useState<Specimen[]>([]);
  const [specimensLoading, setSpecimensLoading] = useState(true);
  const [selected, setSelected] = useState<string>("");

  const [analysis, setAnalysis] = useState<AnalysisState>("idle");
  const [report, setReport] = useState<DiagnosticReport | null>(null);
  const [openTreatment, setOpenTreatment] = useState<string | null>(null);

  useEffect(() => {
    let on = true;
    (async () => {
      try {
        const list = await api.diagnostics.listSpecimens();
        if (!on) return;
        setSpecimens(list);
        setSelected((s) => s || list[0]?.id || "");
      } finally {
        if (on) setSpecimensLoading(false);
      }
    })();
    return () => {
      on = false;
    };
  }, []);

  async function runAnalysis() {
    setAnalysis("loading");
    setOpenTreatment(null);
    setReport(null);
    try {
      // In the live app this is the captured/uploaded photo. With mocks the
      // backend AI agent returns a diagnosis after a short delay.
      const image = new Blob([], { type: "image/jpeg" });
      const result = await api.diagnostics.analyzeCrop({
        image,
        mode: cloudMode ? "cloud" : "offline",
        specimenId: selected || undefined,
      });
      setReport(result);
      setAnalysis("done");
    } catch {
      setAnalysis("error");
    }
  }

  const badge = report ? STATUS_BADGE[report.status] : null;

  return (
    <div className="px-container-padding-mobile md:px-container-padding-desktop pt-6 space-y-8">
      {/* Mode toggle */}
      <div className="flex justify-between items-center">
        <h2 className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
          Diagnostic Engine
        </h2>
        <div className="bg-surface-container-low p-1 rounded-full flex gap-1 border border-outline-variant">
          <button
            type="button"
            onClick={() => setCloudMode((v) => !v)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-label-sm font-label-sm transition-all duration-300 ${
              cloudMode
                ? "bg-primary text-on-primary"
                : "bg-surface-container-highest text-on-surface-variant"
            }`}
          >
            <Icon
              name={cloudMode ? "cloud_done" : "signal_disconnected"}
              className="text-sm"
            />
            <span>{cloudMode ? "Cloud API" : "Offline Standby"}</span>
          </button>
        </div>
      </div>

      {/* Specimen Selection */}
      <section className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
            Select Specimen
          </h2>
          <span className="text-metadata-tag text-on-surface-variant">
            {specimensLoading
              ? "Loading…"
              : `${specimens.length} Presets Available`}
          </span>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-2 -mx-2 px-2 no-scrollbar">
          {specimensLoading
            ? [0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="shrink-0 w-32 h-40 bg-surface-container rounded-3xl p-4 flex flex-col items-center justify-between border border-outline-variant"
                >
                  <Skeleton className="w-16 h-16 rounded-full" />
                  <Skeleton className="w-20 h-4" />
                </div>
              ))
            : specimens.map((specimen) => {
                const active = selected === specimen.id;
                return (
                  <button
                    key={specimen.id}
                    type="button"
                    onClick={() => setSelected(specimen.id)}
                    className={`shrink-0 w-32 h-40 bg-surface-container rounded-3xl p-4 flex flex-col items-center justify-between border transition-all active:scale-95 group ${
                      active
                        ? "border-primary"
                        : "border-outline-variant hover:border-primary/50"
                    }`}
                  >
                    <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:scale-110 transition-transform">
                      <img
                        className="w-12 h-12 object-contain"
                        alt={specimen.alt}
                        src={specimen.imageUrl}
                      />
                    </div>
                    <span className="text-label-sm font-label-sm text-center leading-tight">
                      {specimen.label}
                    </span>
                  </button>
                );
              })}
        </div>
      </section>

      {/* Upload Zone */}
      <section className="space-y-4">
        <h2 className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
          Digital Sample Input
        </h2>
        <div className="relative group">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-xl group-hover:bg-primary/10 transition-colors" />
          <div className="relative w-full aspect-video border-2 border-dashed border-outline rounded-3xl bg-surface-container/50 flex flex-col items-center justify-center p-8 text-center cursor-pointer hover:border-primary transition-all">
            <Icon name="add_a_photo" className="text-4xl text-primary mb-3" />
            <p className="text-body-md font-body-md text-on-surface">
              Capture or Upload Leaf Specimen
            </p>
            <p className="text-label-sm font-label-sm text-on-surface-variant mt-2">
              Supports JPG, PNG (Max 10MB)
            </p>
          </div>
        </div>
      </section>

      {/* Primary CTA */}
      <button
        type="button"
        onClick={runAnalysis}
        disabled={analysis === "loading"}
        className="w-full py-4 bg-primary text-on-primary rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 duration-150 disabled:opacity-70 disabled:active:scale-100"
      >
        {analysis === "loading" ? (
          <>
            <Icon name="progress_activity" className="animate-spin" />
            Analyzing Specimen…
          </>
        ) : (
          <>
            <Icon name="analytics" />
            Run Diagnostic Analysis
          </>
        )}
      </button>

      {/* Results */}
      <section className="space-y-4 pb-12">
        <h2 className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
          Diagnostic Report
        </h2>

        {analysis === "loading" && (
          <div className="space-y-4">
            <Skeleton className="w-full h-48 rounded-3xl" />
            <Skeleton className="w-2/3 h-6 rounded-full" />
            <Skeleton className="w-full h-24 rounded-3xl" />
          </div>
        )}

        {analysis === "done" && report && badge && (
          <div className="glass-panel rounded-3xl p-6 animate-fade-in-up">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-headline-md font-headline-md">{report.crop}</h3>
                <p className="text-on-surface-variant text-label-sm">
                  Sample ID: #{report.id} · {Math.round(report.confidence * 100)}%
                  confidence
                </p>
              </div>
              <span
                className={`px-4 py-1.5 rounded-full text-metadata-tag flex items-center gap-2 ${badge.className}`}
              >
                <span className={`w-2 h-2 rounded-full animate-pulse ${badge.dot}`} />
                {badge.label}
              </span>
            </div>

            {report.pathogen && (
              <div className="bg-surface-container-lowest rounded-2xl p-4 mb-6 border border-outline-variant">
                <p className="text-label-sm text-primary mb-1 uppercase tracking-tight">
                  Identified Pathogen
                </p>
                <p className="text-body-lg font-body-lg text-on-surface">
                  {report.pathogen.name}
                </p>
                <p className="text-label-sm text-on-surface-variant mt-2 leading-relaxed">
                  {report.pathogen.description}
                </p>
              </div>
            )}

            {report.treatments.length > 0 && (
              <div className="space-y-3">
                {report.treatments.map((t) => {
                  const open = openTreatment === t.id;
                  return (
                    <div key={t.id}>
                      <button
                        type="button"
                        onClick={() => setOpenTreatment(open ? null : t.id)}
                        className="w-full flex justify-between items-center p-4 bg-surface-container rounded-2xl border border-outline-variant hover:bg-surface-container-highest transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <Icon
                            name={TREATMENT_ICON[t.kind]}
                            className="text-primary"
                          />
                          <span>{t.label}</span>
                        </span>
                        <Icon
                          name="expand_more"
                          className={`text-on-surface-variant transition-transform ${
                            open ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {open && (
                        <p className="text-label-sm text-on-surface-variant leading-relaxed px-4 py-3">
                          {t.description}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            <button
              type="button"
              className="w-full mt-8 py-3 bg-surface-container-highest text-primary border border-primary/30 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              Match with B2B Processors
              <Icon name="arrow_forward" />
            </button>
          </div>
        )}

        {analysis === "error" && (
          <div className="border-2 border-dashed border-error/40 rounded-3xl p-8 text-center text-error text-label-sm flex flex-col items-center gap-3">
            <Icon name="error" className="text-3xl" />
            <p>Analysis failed. Check your connection and try again.</p>
            <button
              type="button"
              onClick={runAnalysis}
              className="px-4 py-2 bg-surface-container-highest text-primary rounded-xl font-bold"
            >
              Retry
            </button>
          </div>
        )}

        {analysis === "idle" && (
          <div className="border-2 border-dashed border-outline-variant rounded-3xl p-8 text-center text-on-surface-variant text-label-sm">
            Run a diagnostic to see the pathogen report and treatment options.
          </div>
        )}
      </section>
    </div>
  );
}
