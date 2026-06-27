"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Icon } from "@/components/icon";

const ROLES = [
  { id: "farmer", label: "Farmer", icon: "agriculture" },
  { id: "processor", label: "Processor", icon: "factory" },
] as const;

const REGIONS = [
  "Eastern",
  "Volta",
  "Ashanti",
  "Greater Accra",
  "Northern",
  "Central",
  "Western",
];

export default function SignupPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>("farmer");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    router.push("/");
  }

  return (
    <div className="flex flex-col min-h-screen px-container-padding-mobile py-12">
      <div className="w-full max-w-md mx-auto">
        {/* Brand */}
        <div className="text-center mb-8">
          <h1 className="text-headline-md font-headline-md font-bold text-primary">
            🌿 AgriSupa
          </h1>
          <p className="text-label-sm text-on-surface-variant mt-1">
            CropGuard &amp; MarketLink
          </p>
        </div>

        <div className="glass-panel rounded-3xl p-6 space-y-6">
          <div className="space-y-1">
            <h2 className="text-headline-md font-headline-md text-on-surface">
              Create account
            </h2>
            <p className="text-label-sm text-on-surface-variant">
              Join the agricultural marketplace ecosystem.
            </p>
          </div>

          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Role selector */}
            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                I am a
              </label>
              <div className="grid grid-cols-2 gap-3">
                {ROLES.map((r) => {
                  const active = role === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRole(r.id)}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border font-bold text-label-sm transition-all active:scale-95 ${
                        active
                          ? "bg-primary text-on-primary border-primary"
                          : "bg-surface-container-lowest text-on-surface-variant border-outline-variant hover:border-primary/40"
                      }`}
                    >
                      <Icon name={r.icon} />
                      {r.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Full Name
              </label>
              <div className="relative">
                <Icon
                  name="person"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl"
                />
                <input
                  type="text"
                  required
                  placeholder="Kwame Mensah"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl pl-12 pr-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Email or Phone
              </label>
              <div className="relative">
                <Icon
                  name="mail"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl"
                />
                <input
                  type="text"
                  required
                  placeholder="you@example.com"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl pl-12 pr-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Region
              </label>
              <select
                required
                defaultValue=""
                className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all appearance-none"
              >
                <option value="" disabled>
                  Select your region
                </option>
                {REGIONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-label-sm font-label-sm text-on-surface-variant">
                Password
              </label>
              <div className="relative">
                <Icon
                  name="lock"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-xl"
                />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="Create a password"
                  className="w-full bg-surface-container-lowest border border-outline-variant rounded-xl pl-12 pr-12 py-3 text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant hover:text-primary"
                >
                  <Icon name={showPassword ? "visibility_off" : "visibility"} />
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-primary text-on-primary rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-primary/20 active:scale-95 duration-150"
            >
              Create Account
              <Icon name="rocket_launch" />
            </button>
          </form>
        </div>

        <p className="text-center text-label-sm text-on-surface-variant mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-primary font-bold">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
