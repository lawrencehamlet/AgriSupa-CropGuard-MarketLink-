"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";

type Specimen = {
  id: string;
  label: string;
  alt: string;
  src: string;
};

const SPECIMENS: Specimen[] = [
  {
    id: "cassava",
    label: "Mosaic Cassava",
    alt: "Cassava leaf with yellow mosaic spots",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuB5Yobq64JlqxiPfY61QCe35frLqI8hcjR-yJB54Y1cxrUMmXBAjGsqaAo5niGvMso9gGXvXzrP8NpZkXcHmV_maMLQZFseP_5xRx_lssNvfCq4HvHsh63418ju4MPL0_DBZibQ-qaEkfyq43dF0-9t1Uhb942S7bIRalH_UBChUOrRwMEz25iqJR49A2ikVUPUlJKjjaZAbOYp4nqFcJlRXQziMYm-YnaN2VYwL64DPnyuWMiaRlmy_tCbKZbX5vQmdLvyXPL5Uu10",
  },
  {
    id: "cocoa",
    label: "Swollen Cocoa",
    alt: "Swollen cocoa pod with reddish streaks",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuD0qp4h5MUaz9dxd3QOpvNTK0fy4FPZtJz0a52fp2Ds4CywJhaxrkftHc3r6cO95e6XrV5isudSJ-RAoRXD69gcg0CuQnA6xQWXRNBpgoIPPAPbvgRsYw5O29fhTqHaaL2MdFM9FrUCpjVK_S45xR6M_faiOZ3aKCRH17SeVzX-xbS9WPpUlzTy1I-7N4aM1jzIqh-pbRzr85DvzhkTQEzIBsxLhipgQ01PYU01XTgU4NHMCpsPuuL-G5te0fHFJcXCa0fwKh4gtfev",
  },
  {
    id: "mango",
    label: "Anthracnose Mango",
    alt: "Mango fruit with anthracnose black spots",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA49YfD6bWhQEGa6qsVR6r4_a4-fLVOE4kbw79vWZIdkd0xD7wtsjFcNLp9GBE_Cx9WRscfsVevyZJIGH_4RWaGanxSZ2GOs57LvLeZoZNBYaukkfZ9Q-z5avhdK47tv3w3Zvzat-rfcdjE7kGKPd7lXjrv-CWL6BRguDdjk2IxvXgh4Dok3OQlA-aISViyhOH6p9FeaeNlVzPIU3ITS5a1hrZq0Z0o-4YTPi-UK6MhAZuMPQF4p55luW5o-l6-2tt3nb1cxY1-fTpP",
  },
  {
    id: "pineapple",
    label: "Healthy Pineapple",
    alt: "Clean, vibrant green pineapple illustration",
    src: "https://lh3.googleusercontent.com/aida-public/AB6AXuA_G0IQCvQA0nzowhh7Zv_y7GDLjAi7Kj6NQfq2hOhSyLW3y-DRPfHVkhFGSqAzqfKphW1fdt7lzKSWAyrSzIZ0fK9bgQXjLRRYt0GCxHYBck7fHx6l5M3JM4LfPffeyLs_OHU0KKmzFNRi03XZCIGThJxy6vQjTPzIlwbPFPqHU4hbuvrv7I_DHgYsXOuu8pjejlqFwEUGL-APiWJgo16ViTyQpFdvtnXhSVguLW08ev-CZ0-VS54zw9UGbHnHTPHwK7u8EIqJ8uBe",
  },
];

type AnalysisState = "idle" | "loading" | "done";

export default function DiagnosticPage() {
  const [cloudMode, setCloudMode] = useState(true);
  const [selected, setSelected] = useState<string>("cassava");
  const [analysis, setAnalysis] = useState<AnalysisState>("idle");
  const [openTreatment, setOpenTreatment] = useState<string | null>(null);

  function runAnalysis() {
    setAnalysis("loading");
    setOpenTreatment(null);
    setTimeout(() => setAnalysis("done"), 2000);
  }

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
            {SPECIMENS.length} Presets Available
          </span>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-2 -mx-2 px-2 no-scrollbar">
          {SPECIMENS.map((specimen) => {
            const active = selected === specimen.id;
            return (
              <button
                key={specimen.id}
                type="button"
                onClick={() => setSelected(specimen.id)}
                className={`flex-shrink-0 w-32 h-40 bg-surface-container rounded-3xl p-4 flex flex-col items-center justify-between border transition-all active:scale-95 group ${
                  active
                    ? "border-primary"
                    : "border-outline-variant hover:border-primary/50"
                }`}
              >
                <div className="w-16 h-16 rounded-full bg-surface-container-highest flex items-center justify-center group-hover:scale-110 transition-transform">
                  <img
                    className="w-12 h-12 object-contain"
                    alt={specimen.alt}
                    src={specimen.src}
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
        className="w-full py-4 bg-primary text-on-primary rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 duration-150"
      >
        <Icon name="analytics" />
        Run Diagnostic Analysis
      </button>

      {/* Results */}
      <section className="space-y-4 pb-12">
        <h2 className="text-label-sm font-label-sm text-primary uppercase tracking-widest">
          Diagnostic Report
        </h2>

        {analysis === "loading" && (
          <div className="space-y-4">
            <div className="w-full h-48 rounded-3xl shimmer" />
            <div className="w-2/3 h-6 rounded-full shimmer" />
            <div className="w-full h-24 rounded-3xl shimmer" />
          </div>
        )}

        {analysis === "done" && (
          <div className="glass-panel rounded-3xl p-6 animate-fade-in-up">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-headline-md font-headline-md">Cassava</h3>
                <p className="text-on-surface-variant text-label-sm">
                  Sample ID: #AG-98241
                </p>
              </div>
              <span className="bg-error-container/30 text-error px-4 py-1.5 rounded-full text-metadata-tag flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                INFECTED
              </span>
            </div>

            <div className="bg-surface-container-lowest rounded-2xl p-4 mb-6 border border-outline-variant">
              <p className="text-label-sm text-primary mb-1 uppercase tracking-tight">
                Identified Pathogen
              </p>
              <p className="text-body-lg font-body-lg text-on-surface">
                Cassava Mosaic Geminivirus (CMG)
              </p>
              <p className="text-label-sm text-on-surface-variant mt-2 leading-relaxed">
                Typical symptoms include mosaic patterns, leaf distortion, and
                stunted plant growth resulting in significant yield loss.
              </p>
            </div>

            <div className="space-y-3">
              {[
                {
                  id: "organic",
                  icon: "eco",
                  label: "Organic Treatment",
                  body: "Remove and destroy infected plants, use virus-free cuttings, and introduce whitefly biological controls such as neem-based sprays.",
                },
                {
                  id: "chemical",
                  icon: "science",
                  label: "Chemical Treatment",
                  body: "Apply targeted systemic insecticides to control whitefly vectors and limit secondary spread across the plot.",
                },
              ].map((t) => {
                const open = openTreatment === t.id;
                return (
                  <div key={t.id}>
                    <button
                      type="button"
                      onClick={() => setOpenTreatment(open ? null : t.id)}
                      className="w-full flex justify-between items-center p-4 bg-surface-container rounded-2xl border border-outline-variant hover:bg-surface-container-highest transition-colors"
                    >
                      <span className="flex items-center gap-3">
                        <Icon name={t.icon} className="text-primary" />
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
                        {t.body}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              className="w-full mt-8 py-3 bg-surface-container-highest text-primary border border-primary/30 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary hover:text-on-primary transition-all duration-300"
            >
              Match with B2B Processors
              <Icon name="arrow_forward" />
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
