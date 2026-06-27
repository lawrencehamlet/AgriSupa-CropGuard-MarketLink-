"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";

const SIDE_IMG =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCxv56Qhiyf1gseIcS6KJeSYmYX3VQbUhhn-UMTeXcQaZw7wPg5a4zKWHwDA69PBQTbw2x2RK_SgpZHODNlK8HjSBVt1qOBNE3PbQrEX_J3soI-SnJpJKgG77qDBOJ25cXCfmIkip0qhMvFeu8Zkb1OXb-ZP0AB4FTil2nlxOCsYhmlo6C3UcKpYPZLK7Z6KDLsmNtRPXcNHQGEK2RzYzB5P_2Mb1N9m59xrOCoShBLIRTbuaR5GU5y2Te5EIQUtGNrUb8Fnxica1ik";

export default function LoginPage() {
  const router = useRouter();
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onMove(e: MouseEvent) {
      const glow = glowRef.current;
      if (!glow) return;
      glow.style.transform = `translate(${e.clientX * 0.05}px, ${e.clientY * 0.05}px)`;
    }
    document.addEventListener("mousemove", onMove);
    return () => document.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="flex flex-col min-h-screen justify-center items-center px-container-padding-mobile py-12">
      {/* Atmospheric background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div ref={glowRef} className="glow-effect top-[-10%] left-[-10%]" />
        <div className="glow-effect bottom-[-10%] right-[-10%] animate-pulse" />
        <div className="absolute inset-0 opacity-10 dot-grid" />
      </div>

      {/* Decorative side image */}
      <div className="hidden lg:block fixed right-[-5%] top-[20%] w-[400px] h-[600px] opacity-20 pointer-events-none">
        <div
          className="w-full h-full bg-cover bg-center rounded-l-[100px] border-l-4 border-primary/20"
          style={{ backgroundImage: `url('${SIDE_IMG}')` }}
        />
      </div>

      <main className="w-full max-w-[480px] z-10 flex flex-col items-center">
        {/* Brand */}
        <div className="flex flex-col items-center mb-stack-lg animate-float">
          <div className="bg-primary-container/10 p-4 rounded-3xl mb-4 border border-primary-container/20">
            <Icon name="eco" filled className="text-primary text-[48px]" />
          </div>
          <h1 className="text-headline-lg-mobile font-headline-lg-mobile md:text-headline-lg md:font-headline-lg tracking-tighter text-on-surface">
            AgriSupa
          </h1>
        </div>

        {/* Auth card */}
        <div className="w-full glass-card rounded-3xl p-8 md:p-10 flex flex-col items-center text-center">
          <div className="mb-8">
            <h2 className="text-headline-md font-headline-md text-on-surface mb-2">
              Welcome to the Future of Farming.
            </h2>
            <p className="text-body-md font-body-md text-on-surface-variant px-4">
              Sign in to access your diagnostics and marketplace.
            </p>
          </div>

          {/* Google login */}
          <button
            type="button"
            onClick={() => router.push("/")}
            className="group relative w-full flex items-center justify-center gap-4 bg-on-surface text-surface py-4 px-6 rounded-full text-label-sm font-label-sm font-bold transition-all duration-300 hover:bg-primary hover:scale-[1.02] active:scale-95 shadow-lg"
          >
            <svg height="20" viewBox="0 0 24 24" width="20" xmlns="http://www.w3.org/2000/svg">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Continue with Google
          </button>

          {/* Separator */}
          <div className="w-full flex items-center gap-4 my-8">
            <div className="h-px flex-1 bg-outline-variant/30" />
            <span className="text-metadata-tag font-metadata-tag text-on-surface-variant/40">
              SECURE ACCESS
            </span>
            <div className="h-px flex-1 bg-outline-variant/30" />
          </div>

          {/* Partner access */}
          <div className="grid grid-cols-1 gap-4 w-full">
            <p className="text-label-sm font-label-sm text-on-surface-variant">
              Are you a partner?{" "}
              <Link
                href="/signup"
                className="text-primary hover:underline transition-all"
              >
                Request access
              </Link>
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-4">
          <a
            href="#"
            className="text-label-sm font-label-sm text-on-surface-variant/60 hover:text-primary transition-colors flex items-center gap-2"
          >
            <Icon name="support_agent" className="text-[18px]" />
            Farmer Support
          </a>
          <a
            href="#"
            className="text-label-sm font-label-sm text-on-surface-variant/60 hover:text-primary transition-colors"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="text-label-sm font-label-sm text-on-surface-variant/60 hover:text-primary transition-colors"
          >
            Privacy Policy
          </a>
        </footer>
      </main>
    </div>
  );
}
