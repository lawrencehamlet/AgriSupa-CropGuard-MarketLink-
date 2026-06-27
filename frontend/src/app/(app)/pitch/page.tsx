import { Icon } from "@/components/icon";

const PROBLEM_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDiKXBI-PsPeFtE_Sw8X8Xi-R05iKiI6R3-JNnnmvnaUjJW6RZVlkoxUlIeC4b5l2bXtpgpRijAtvQXX6ukdB1Qxp2M6fkEcxdHDphRWvaqfgFAm1Q_9fiJI3WsWlloMFIpI1RDVdos25rx19NhwAU4Sw5Wi2uchOydUrKZfPGUEeIoF84NzY5eNbsMr18u2kZrAFB-p8r02lh1e_e0RCYJuXbcpR4dK5YrvE0YTK6a1d_lkp8wl4rRnAxWUbF5eWzbq4pmUOOfE4RJ";

export default function PitchPage() {
  return (
    <div className="px-container-padding-mobile md:px-container-padding-desktop pt-8 pb-12">
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-metadata-tag font-metadata-tag uppercase tracking-widest text-primary">
            Presentation Mode
          </span>
          <div className="h-px flex-grow bg-primary/20" />
        </div>
        <h2 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-2">
          Pitch Presentation Guide
        </h2>
        <p className="text-on-surface-variant text-body-md max-w-lg">
          Developer-focused strategic slides for the AgriSupa Hackathon pitch.
          Interactive visual blocks with diagnostic metadata.
        </p>
      </section>

      <div className="grid grid-cols-1 gap-6">
        {/* Slide 1: Problem */}
        <article className="dashed-border p-unit overflow-hidden">
          <div className="glass-card rounded-[22px] p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-tertiary-container/20 text-tertiary-fixed-dim px-3 py-1 rounded-full text-metadata-tag flex items-center gap-2">
                <Icon name="warning" className="text-[14px]" />
                PROBLEM STATEMENT
              </div>
              <span className="text-on-surface-variant font-mono text-label-sm">
                SLIDE_01
              </span>
            </div>
            <div className="mb-6">
              <h3 className="text-headline-md font-headline-md text-tertiary mb-2">
                The Post-Harvest Bleed
              </h3>
              <p className="text-on-surface-variant text-body-md">
                Inefficient logistics and lack of rapid diagnostics lead to a{" "}
                <span className="text-error font-bold">40% decay bottleneck</span>{" "}
                in Ghana&apos;s tomato belt.
              </p>
            </div>
            <div className="relative h-40 w-full rounded-2xl overflow-hidden bg-surface-container-highest">
              <img
                className="w-full h-full object-cover"
                alt="Tomato harvest with red rot heatmap overlay"
                src={PROBLEM_IMG}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent opacity-60" />
              <div className="absolute bottom-4 left-4 flex items-center gap-2">
                <Icon name="trending_down" className="text-error text-[24px]" />
                <span className="text-on-surface font-bold text-headline-md">
                  40% LOSS
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Slide 2: Tech */}
        <article className="dashed-border p-unit overflow-hidden">
          <div className="glass-card rounded-[22px] p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-primary-container/20 text-primary-fixed-dim px-3 py-1 rounded-full text-metadata-tag flex items-center gap-2">
                <Icon name="memory" className="text-[14px]" />
                CORE TECHNOLOGY
              </div>
              <span className="text-on-surface-variant font-mono text-label-sm">
                SLIDE_02
              </span>
            </div>
            <div className="mb-6">
              <h3 className="text-headline-md font-headline-md text-primary mb-2">
                Technical Architecture
              </h3>
              <p className="text-on-surface-variant text-body-md">
                Leveraging a custom{" "}
                <span className="text-primary-fixed-dim font-bold">
                  Gemini 2.5 vision pipeline
                </span>{" "}
                for sub-second field-to-factory diagnostic triage.
              </p>
            </div>
            <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-surface-container-lowest p-4 border border-primary/20">
              <div className="flex flex-col gap-4 h-full justify-center">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 bg-primary/20 rounded-lg flex items-center justify-center border border-primary/40">
                    <Icon name="camera" className="text-primary" />
                  </div>
                  <div className="h-1 bg-primary-container/20 flex-grow rounded-full overflow-hidden">
                    <div className="h-full bg-primary w-2/3 animate-pulse" />
                  </div>
                  <div className="h-10 w-10 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(90,240,179,0.4)]">
                    <Icon name="psychology" className="text-on-primary" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { k: "LATENCY", v: "120ms" },
                    { k: "MODEL", v: "G-2.5V" },
                    { k: "PRECISION", v: "98.4%" },
                  ].map((m) => (
                    <div
                      key={m.k}
                      className="h-12 bg-surface-container rounded-lg border border-outline-variant flex flex-col items-center justify-center"
                    >
                      <span className="text-metadata-tag text-[10px] text-on-surface-variant">
                        {m.k}
                      </span>
                      <span className="text-primary font-bold text-label-sm">
                        {m.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Slide 3: Commercial */}
        <article className="dashed-border p-unit overflow-hidden">
          <div className="glass-card rounded-[22px] p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-secondary-container/20 text-secondary-fixed-dim px-3 py-1 rounded-full text-metadata-tag flex items-center gap-2">
                <Icon name="hub" className="text-[14px]" />
                MARKET DYNAMICS
              </div>
              <span className="text-on-surface-variant font-mono text-label-sm">
                SLIDE_03
              </span>
            </div>
            <div className="mb-6">
              <h3 className="text-headline-md font-headline-md text-secondary mb-2">
                Commercial Integration
              </h3>
              <p className="text-on-surface-variant text-body-md">
                B2B direct-buying ecosystem connecting decentralized farmers to
                large-scale processors via transparent pricing tiers.
              </p>
            </div>
            <div className="flex gap-2">
              <div className="flex-1 glass-card p-3 rounded-xl">
                <span className="text-metadata-tag text-on-surface-variant block mb-1">
                  FACTORY PULL
                </span>
                <span className="text-secondary font-bold text-body-lg">
                  85% Efficiency
                </span>
              </div>
              <div className="flex-1 glass-card p-3 rounded-xl">
                <span className="text-metadata-tag text-on-surface-variant block mb-1">
                  VENDOR FEE
                </span>
                <span className="text-secondary font-bold text-body-lg">
                  1.5% Flat
                </span>
              </div>
            </div>
          </div>
        </article>

        {/* Slide 4: Resilience */}
        <article className="dashed-border p-unit overflow-hidden">
          <div className="glass-card rounded-[22px] p-6 h-full flex flex-col justify-between">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-surface-container-highest text-on-surface px-3 py-1 rounded-full text-metadata-tag flex items-center gap-2">
                <Icon name="signal_cellular_off" className="text-[14px]" />
                OPERATIONAL STRENGTH
              </div>
              <span className="text-on-surface-variant font-mono text-label-sm">
                SLIDE_04
              </span>
            </div>
            <div className="mb-6">
              <h3 className="text-headline-md font-headline-md text-on-surface mb-2">
                Infrastructure Resilience
              </h3>
              <p className="text-on-surface-variant text-body-md">
                Engineered for the last mile.{" "}
                <span className="font-bold underline decoration-primary">
                  Offline-first local DB sync
                </span>{" "}
                ensuring data integrity in zero-signal zones.
              </p>
            </div>
            <div className="p-4 bg-surface-container-low rounded-xl border border-outline-variant italic text-on-surface-variant text-label-sm">
              &quot;Seamless edge computation allows diagnostics to proceed
              without a cloud handshake, syncing only when the farmer hits the
              village node.&quot;
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
