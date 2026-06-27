"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";

const SCAN_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAf0kSotXxcNKs-7j6UJKFb974ZGT2sSwG1h5gGnfYwGC1rJ72Cst5IuWGzzJSdJWAwcgQg7vTOTY13EI6fTSMJB4IkQy0RqAndIBTJnO10olv6949c8q7ja2atCmK-464rBaCrCQW7l40vQ948X88TWSTM5s_M2iTU3QERqVAjEo3ZRIuPwBKdVH80bHsJGEGE5VGC4w4Zji-qxBI2bnibqbCQRlQzfxe3UKgKTgk711x50DuMe1yH18X0j40ps5BUDX9-GtYtNG6o";
const FARM_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB9vK7nsc_jxees2hHlE6zkVUQGW2qhsgvtAMpjiu1bVVHIpqjQv3txZjytThHDg2eye5IYy-Y5SRPrsjF4syP75AoPdWNCu8J8RkrON7POCyi-tBiFihQrLViWzLD0DcBYKYUIxDmR8aJY_Kk1tNKeCasIVi_qIj-PluTiJTqo5j_QpAPWxmCy-gqZMpVvF-B9YjtgGPiZ03xRkHABWbTpXRYpuboOcjGf-KPub2kQWvaT-fsRuP8DwCxZ7Bk8QdNw-x9GiaikuoVe";
const CPC_LOGO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDT5ueQRUkGo-kWzbzHpHbpr5d6gVE7jOcNpBLkg3LHzfx_XI5a9OE6gHrItLiI4dfQiYHV4ps3x_YV5YNLxpgR7bfY6Ko33NRGfSPXO4Ur9epWOSSLgeZZGBSOjmEz_B-mtlNTgVMmWl5ialcq7j1BlIq99TCEJiWisU2wZ29ovyawOmGFsaCmSfUIp3kTl2LG4lWApxgaj74IHtoK8TVdMvLIcsWmYMfhfaLTvHvwPHL7npvYO7VAJKYi9YXJnZWjgpDLvRwEMtM1";

function ScanHero() {
  return (
    <div className="relative w-full aspect-square max-w-[340px] group">
      <div className="absolute inset-0 rounded-[48px] overflow-hidden border border-white/10 glass-card">
        <div className="w-full h-full relative">
          <img src={SCAN_IMG} alt="Farmer scanning a cocoa leaf" className="w-full h-full object-cover opacity-80" />
          <div className="scanner-beam" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(12,19,36,0.4)_100%)]" />
        </div>
      </div>

      <div className="absolute -top-4 -right-4 bg-surface-container-high/90 backdrop-blur-md border border-white/10 rounded-2xl p-3 shadow-2xl animate-bounce [animation-duration:3s]">
        <div className="flex items-center gap-2">
          <Icon name="check_circle" filled className="text-primary text-lg" />
          <span className="text-metadata-tag font-metadata-tag text-primary-fixed uppercase tracking-widest">
            Healthy
          </span>
        </div>
      </div>

      <div className="absolute -bottom-6 -left-4 bg-surface-container-high/90 backdrop-blur-md border border-white/10 rounded-2xl p-4 shadow-2xl">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <Icon name="bug_report" className="text-error text-lg" />
            <span className="text-metadata-tag font-metadata-tag text-error uppercase tracking-widest">
              Pest Found
            </span>
          </div>
          <div className="h-1.5 w-24 bg-surface-variant rounded-full overflow-hidden">
            <div className="h-full bg-error w-3/4 rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FactoryHero() {
  return (
    <div className="relative w-full max-w-[340px] aspect-square">
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-64 h-64 bg-primary/10 rounded-full blur-[80px]" />

      <div className="relative w-full h-full glass-card rounded-3xl p-8 flex flex-col justify-between items-center overflow-hidden">
        {/* Destination */}
        <div className="z-10 bg-surface-container-high p-4 rounded-2xl border border-white/5 animate-float text-center">
          <Icon name="factory" filled className="text-primary text-4xl" />
          <p className="text-metadata-tag font-metadata-tag mt-2 text-on-surface-variant">
            BLUE SKIES
          </p>
        </div>

        {/* Connection line */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          fill="none"
          viewBox="0 0 400 400"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            className="path-animation"
            d="M200 320C200 320 200 240 200 160"
            stroke="url(#paint0_linear)"
            strokeDasharray="12 12"
            strokeLinecap="round"
            strokeWidth="4"
          />
          <defs>
            <linearGradient
              gradientUnits="userSpaceOnUse"
              id="paint0_linear"
              x1="200"
              x2="200"
              y1="320"
              y2="160"
            >
              <stop stopColor="#5af0b3" stopOpacity="0" />
              <stop offset="0.5" stopColor="#5af0b3" />
              <stop offset="1" stopColor="#5af0b3" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* Floating chips */}
        <div className="absolute top-1/2 left-4 -translate-y-1/2 z-20">
          <div className="glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border-primary/20">
            <Icon name="trending_up" className="text-primary text-sm" />
            <span className="text-label-sm font-label-sm text-primary">Fair Pricing</span>
          </div>
        </div>
        <div className="absolute top-1/3 right-4 z-20">
          <div className="glass-card px-3 py-1.5 rounded-full flex items-center gap-2 border-primary/20">
            <Icon name="verified" className="text-primary text-sm" />
            <span className="text-label-sm font-label-sm text-primary">Direct Path</span>
          </div>
        </div>

        {/* Source */}
        <div className="z-10 bg-primary/10 p-4 rounded-2xl border border-primary/30 text-center">
          <Icon name="agriculture" filled className="text-primary text-4xl" />
          <p className="text-metadata-tag font-metadata-tag mt-2 text-on-surface-variant uppercase">
            Your Farm
          </p>
        </div>
      </div>

      {/* B2B badge */}
      <div className="absolute -bottom-4 right-10 z-30 flex items-center gap-2 bg-surface-container-highest px-4 py-2 rounded-xl border border-white/10 shadow-2xl">
        <div className="w-8 h-8 rounded bg-white flex items-center justify-center p-1 overflow-hidden">
          <img src={CPC_LOGO} alt="CPC Tema" className="w-full h-full object-contain" />
        </div>
        <span className="text-label-sm font-label-sm text-on-surface">CPC Tema</span>
      </div>
    </div>
  );
}

function GrowthHero() {
  return (
    <div className="relative w-full aspect-square max-w-[340px]">
      <div className="glass-card rounded-[48px] p-8 w-full h-full flex flex-col items-center justify-center relative overflow-hidden border border-white/10">
        <div className="absolute inset-0 impact-gradient" />
        <div className="relative z-10 w-full flex flex-col items-center justify-center gap-6">
          <div className="grid grid-cols-2 gap-4 w-full animate-float">
            <div className="aspect-square rounded-2xl bg-tertiary-container/20 flex flex-col items-center justify-center border border-tertiary/20 p-4">
              <Icon name="nutrition" filled className="text-tertiary text-4xl mb-2" />
              <span className="text-metadata-tag font-metadata-tag text-tertiary text-center">
                SDG 2
              </span>
            </div>
            <div className="aspect-square rounded-2xl bg-primary-container/20 flex flex-col items-center justify-center border border-primary/20 p-4">
              <Icon name="monitoring" filled className="text-primary text-4xl mb-2" />
              <span className="text-metadata-tag font-metadata-tag text-primary text-center">
                SDG 8
              </span>
            </div>
          </div>
          <div className="w-full h-20">
            <svg className="w-full h-full" viewBox="0 0 200 80" preserveAspectRatio="none">
              <path
                className="text-primary opacity-80"
                d="M0,60 C40,60 60,70 100,40 S160,10 200,5"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="3"
              />
              <circle className="growth-glow" cx="200" cy="5" fill="#5af0b3" r="4" />
            </svg>
          </div>
        </div>
        <div
          className="absolute bottom-0 left-0 w-full h-1/2 opacity-20 bg-cover bg-center mask-fade-top"
          style={{ backgroundImage: `url('${FARM_IMG}')` }}
        />
      </div>
      <div className="absolute -bottom-6 right-2 glass-card px-4 py-2 rounded-full border border-primary/30 flex items-center gap-2 animate-bounce [animation-duration:3s]">
        <Icon name="trending_up" filled className="text-primary text-sm" />
        <span className="text-label-sm font-label-sm text-primary">+45% Yield Increase</span>
      </div>
    </div>
  );
}

type Slide = {
  title: React.ReactNode;
  body: string;
  hero: React.ReactNode;
};

const SLIDES: Slide[] = [
  {
    title: (
      <>
        Scan. Diagnose. <span className="text-primary">Heal.</span>
      </>
    ),
    body: "Leverage Gemini 2.5 vision to identify pests and diseases in seconds, even offline.",
    hero: <ScanHero />,
  },
  {
    title: (
      <>
        Direct to <span className="text-primary">Factory</span>
      </>
    ),
    body: "Skip the middleman. Connect directly with major processors like Blue Skies and CPC Tema for fair, transparent pricing.",
    hero: <FactoryHero />,
  },
  {
    title: <>Empowering Growth.</>,
    body: "Reducing post-harvest loss and driving prosperity for Ghanaian smallholders. Join the impact movement.",
    hero: <GrowthHero />,
  },
];

function Particles() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const nodes: HTMLDivElement[] = [];
    for (let i = 0; i < 15; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      const size = Math.random() * 3 + 1;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}vw`;
      p.style.top = `${Math.random() * 100}vh`;
      const dur = (Math.random() * 10 + 10) * 1000;
      p.animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 0.1 },
          {
            transform: `translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px) scale(1.5)`,
            opacity: 0.4,
          },
          { transform: "translate(0,0) scale(1)", opacity: 0.1 },
        ],
        { duration: dur, iterations: Infinity, easing: "ease-in-out" },
      );
      container.appendChild(p);
      nodes.push(p);
    }
    return () => nodes.forEach((n) => n.remove());
  }, []);
  return <div ref={ref} aria-hidden className="pointer-events-none" />;
}

export default function OnboardingPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;
  const slide = SLIDES[index];

  function next() {
    if (isLast) router.push("/login");
    else setIndex((i) => i + 1);
  }

  return (
    <div className="flex flex-col min-h-screen relative overflow-hidden">
      {/* Atmospheric background */}
      <div className="blob-glow w-64 h-64 bg-primary/20 top-[-50px] left-[-50px] rounded-full" />
      <div className="blob-glow w-96 h-96 bg-secondary-container/10 bottom-[-100px] right-[-100px] rounded-full" />
      <Particles />

      {/* Header */}
      <header className="fixed top-0 w-full z-40 flex justify-between items-center px-container-padding-mobile py-6">
        <div className="flex items-center gap-2">
          <Icon name="eco" filled className="text-primary text-3xl" />
          <span className="text-headline-md font-headline-md font-bold text-primary tracking-tight">
            AgriSupa
          </span>
        </div>
        <Link
          href="/login"
          className="mr-12 text-on-surface-variant text-label-sm font-label-sm hover:text-primary transition-colors"
        >
          Skip
        </Link>
      </header>

      {/* Content */}
      <main className="grow flex flex-col items-center justify-center pt-24 pb-36 px-container-padding-mobile relative z-10">
        <div className="mb-stack-lg">{slide.hero}</div>

        <div className="text-center max-w-sm mx-auto">
          <h1 className="text-headline-lg-mobile font-headline-lg-mobile text-on-surface mb-stack-sm tracking-tight">
            {slide.title}
          </h1>
          <p className="text-body-md font-body-md text-on-surface-variant leading-relaxed opacity-90">
            {slide.body}
          </p>
        </div>

        <div className="flex gap-2 mt-stack-lg">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? "w-8 bg-primary" : "w-2 bg-surface-variant hover:bg-outline"
              }`}
            />
          ))}
        </div>
      </main>

      {/* CTA */}
      <footer className="fixed bottom-0 w-full px-container-padding-mobile pb-10 pt-4 z-40 bg-linear-to-t from-background via-background to-transparent">
        <button
          type="button"
          onClick={next}
          className="w-full bg-primary hover:bg-primary-fixed-dim text-on-primary font-bold py-5 rounded-3xl flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 shadow-[0_0_20px_rgba(90,240,179,0.3)] group"
        >
          <span className="text-body-lg font-body-lg">
            {isLast ? "Get Started" : "Next Step"}
          </span>
          <Icon
            name="arrow_forward"
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </button>
      </footer>
    </div>
  );
}
