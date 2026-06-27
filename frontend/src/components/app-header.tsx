import Link from "next/link";
import { Icon } from "./icon";
import { ThemeToggle } from "./theme-toggle";

export function AppHeader() {
  return (
    <header className="bg-surface/80 backdrop-blur-xl border-b border-outline-variant shadow-sm sticky top-0 z-50 flex justify-between items-center w-full px-container-padding-mobile md:px-container-padding-desktop py-4">
      <div className="flex flex-col">
        <h1 className="text-headline-md font-headline-md font-bold text-primary dark:text-primary-fixed-dim">
          🌿 AgriSupa
        </h1>
        <p className="text-label-sm font-label-sm text-on-surface-variant">
          CropGuard &amp; MarketLink
        </p>
      </div>

      <div className="flex items-center gap-stack-sm">
        <div className="hidden sm:flex items-center bg-surface-container rounded-full px-3 py-1 border border-outline-variant">
          <Icon name="cloud_done" className="text-primary text-sm" />
          <span className="text-label-sm font-label-sm text-on-surface-variant ml-1">
            Live
          </span>
        </div>

        <ThemeToggle />

        <Link
          href="/login"
          aria-label="Account"
          className="flex items-center justify-center w-10 h-10 rounded-full bg-surface-container border border-outline-variant text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all active:scale-90"
        >
          <Icon name="account_circle" />
        </Link>
      </div>
    </header>
  );
}
