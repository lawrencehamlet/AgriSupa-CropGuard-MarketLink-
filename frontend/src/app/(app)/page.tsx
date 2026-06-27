"use client";

import { useEffect, useRef, useState } from "react";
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

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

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

  // Revoke the object URL when it changes/unmounts to avoid memory leaks.
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  const MAX_BYTES = 10 * 1024 * 1024;

  function acceptFile(picked: File | undefined | null) {
    if (!picked) return;
    if (!picked.type.startsWith("image/")) {
      setUploadError("Please choose an image file (JPG or PNG).");
      return;
    }
    if (picked.size > MAX_BYTES) {
      setUploadError("Image is larger than 10MB. Please choose a smaller file.");
      return;
    }
    setUploadError(null);
    setFile(picked);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(picked);
    });
  }

  function openFilePicker() {
    fileInputRef.current?.click();
  }

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    acceptFile(e.target.files?.[0]);
    // Reset so selecting the same file again still fires onChange.
    e.target.value = "";
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragActive(false);
    acceptFile(e.dataTransfer.files?.[0]);
  }

  function stopStream() {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }

  function openCamera() {
    setUploadError(null);
    setCameraError(null);
    if (!navigator.mediaDevices?.getUserMedia) {
      // No live camera API (e.g. older browser) — fall back to file/native capture.
      openFilePicker();
      return;
    }
    setCameraOpen(true);
  }

  function closeCamera() {
    setCameraOpen(false); // effect cleanup stops the stream
  }

  // Acquire the camera stream while the capture modal is open.
  useEffect(() => {
    if (!cameraOpen) return;
    let cancelled = false;
    (async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" } },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {});
        }
      } catch {
        if (!cancelled)
          setCameraError(
            "Couldn't access the camera. Check permissions, or upload a file instead.",
          );
      }
    })();
    return () => {
      cancelled = true;
      stopStream();
    };
  }, [cameraOpen]);

  function capturePhoto() {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas || !video.videoWidth) return;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const captured = new File([blob], `capture-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        acceptFile(captured);
        setCameraOpen(false);
      },
      "image/jpeg",
      0.92,
    );
  }

  function clearImage() {
    setFile(null);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
    setUploadError(null);
  }

  async function runAnalysis() {
    // Require a real captured/uploaded image before contacting the AI agent.
    if (!file) {
      setUploadError("Capture or upload a crop image before running the analysis.");
      return;
    }
    setUploadError(null);
    setAnalysis("loading");
    setOpenTreatment(null);
    setReport(null);
    try {
      // Send the captured/uploaded photo to the backend AI agent for processing.
      const result = await api.diagnostics.analyzeCrop({
        image: file,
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

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
        />

        <div className="relative group">
          <div className="absolute inset-0 bg-primary/5 rounded-3xl blur-xl group-hover:bg-primary/10 transition-colors pointer-events-none" />

          {previewUrl ? (
            <div className="relative w-full aspect-video rounded-3xl overflow-hidden border-2 border-primary/40">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Selected crop specimen"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-linear-to-t from-black/70 to-transparent flex items-center justify-between gap-2">
                <span className="text-label-sm font-label-sm text-white truncate max-w-[40%]">
                  {file?.name}
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={openCamera}
                    className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-white text-label-sm font-bold flex items-center gap-1 active:scale-95"
                  >
                    <Icon name="photo_camera" className="text-sm" />
                    Retake
                  </button>
                  <button
                    type="button"
                    onClick={openFilePicker}
                    className="px-3 py-1.5 rounded-full bg-white/15 backdrop-blur text-white text-label-sm font-bold flex items-center gap-1 active:scale-95"
                  >
                    <Icon name="upload" className="text-sm" />
                    Upload
                  </button>
                  <button
                    type="button"
                    onClick={clearImage}
                    className="px-3 py-1.5 rounded-full bg-error/80 text-white text-label-sm font-bold flex items-center gap-1 active:scale-95"
                  >
                    <Icon name="delete" className="text-sm" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div
              role="button"
              tabIndex={0}
              onClick={openCamera}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") openCamera();
              }}
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`relative w-full aspect-video border-2 border-dashed rounded-3xl bg-surface-container/50 flex flex-col items-center justify-center p-8 text-center cursor-pointer transition-all ${
                dragActive
                  ? "border-primary bg-primary/10 scale-[1.01]"
                  : "border-outline hover:border-primary"
              }`}
            >
              <Icon name="photo_camera" className="text-4xl text-primary mb-3" />
              <p className="text-body-md font-body-md text-on-surface">
                {dragActive ? "Drop image to upload" : "Tap to open camera"}
              </p>
              <p className="text-label-sm font-label-sm text-on-surface-variant mt-2">
                or drag &amp; drop an image · JPG, PNG (Max 10MB)
              </p>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  openFilePicker();
                }}
                className="mt-4 px-4 py-2 rounded-full bg-surface-container-highest text-primary text-label-sm font-bold flex items-center gap-2 hover:bg-primary hover:text-on-primary transition-colors"
              >
                <Icon name="upload" className="text-sm" />
                Upload from device
              </button>
            </div>
          )}
        </div>

        {uploadError && (
          <p className="text-label-sm text-error flex items-center gap-2">
            <Icon name="error" className="text-sm" />
            {uploadError}
          </p>
        )}
      </section>

      {/* Camera capture modal */}
      {cameraOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 flex flex-col items-center justify-center p-4 animate-fade-in-up">
          <div className="relative w-full max-w-md aspect-3/4 rounded-3xl overflow-hidden bg-black border border-white/10">
            {cameraError ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 gap-4">
                <Icon name="videocam_off" className="text-5xl text-error" />
                <p className="text-body-md text-white">{cameraError}</p>
                <button
                  type="button"
                  onClick={() => {
                    closeCamera();
                    openFilePicker();
                  }}
                  className="px-5 py-2.5 rounded-full bg-primary text-on-primary font-bold flex items-center gap-2"
                >
                  <Icon name="upload" className="text-sm" />
                  Upload from device
                </button>
              </div>
            ) : (
              <>
                <video
                  ref={videoRef}
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-black/50 backdrop-blur px-3 py-1 rounded-full flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-error animate-pulse" />
                  <span className="text-metadata-tag font-metadata-tag text-white">
                    LIVE
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-8 mt-8">
            <button
              type="button"
              onClick={closeCamera}
              className="w-14 h-14 rounded-full bg-surface-container-highest text-on-surface flex items-center justify-center active:scale-95"
              aria-label="Cancel"
            >
              <Icon name="close" className="text-2xl" />
            </button>
            {!cameraError && (
              <button
                type="button"
                onClick={capturePhoto}
                className="w-20 h-20 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg shadow-primary/30 active:scale-95 ring-4 ring-white/20"
                aria-label="Capture photo"
              >
                <Icon name="photo_camera" className="text-3xl" />
              </button>
            )}
            <div className="w-14 h-14" />
          </div>

          <canvas ref={canvasRef} className="hidden" />
        </div>
      )}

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
            {(report.imageUrl || previewUrl) && (
              <div className="w-full aspect-video rounded-2xl overflow-hidden mb-6 border border-outline-variant">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={report.imageUrl || previewUrl || ""}
                  alt={`Analyzed ${report.crop} specimen`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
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
