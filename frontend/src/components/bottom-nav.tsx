"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";

const NAV_ITEMS = [
  { href: "/", icon: "biotech", label: "Diagnostic" },
  { href: "/b2b-map", icon: "factory", label: "B2B Map" },
  { href: "/listings", icon: "inventory_2", label: "Listings" },
  { href: "/pitch", icon: "school", label: "Pitch" },
] as const;

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 w-full z-50 flex justify-around items-center px-4 py-2 bg-surface/90 backdrop-blur-2xl border-t border-outline-variant rounded-t-xl">
      {NAV_ITEMS.map((item) => {
        const active =
          item.href === "/"
            ? pathname === "/"
            : pathname.startsWith(item.href);

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center p-2 w-20 rounded-2xl transition-all duration-200 active:scale-90 ${
              active
                ? "bg-primary-container/20 text-primary dark:text-primary-fixed-dim"
                : "text-on-surface-variant hover:bg-surface-container-highest/50"
            }`}
          >
            <Icon name={item.icon} filled={active} />
            <span className="text-label-sm font-label-sm mt-1">{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}
