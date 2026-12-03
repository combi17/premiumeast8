"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONFIG } from "@/lib/site-config";

const NAV_LINKS = [
  { label: "Destinations", href: "#core-markets" },
  { label: "Portfolio", href: "#featured-portfolio" },
  { label: SITE_CONFIG.editorialSectionLabel, href: "#market-insights" },
  { label: "Track Record", href: "#trust-check" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-obsidian-rule bg-obsidian/95 text-obsidian-ink backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <BrandLogo variant="light" />

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-9 lg:flex"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.8125rem] font-medium tracking-[0.12em] uppercase text-obsidian-muted transition-colors duration-200 hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            onClick={() => {
              window.dispatchEvent(new CustomEvent("pe:filter-office"));
            }}
            className="text-[0.75rem] font-medium tracking-[0.14em] uppercase text-accent-luminous transition-colors duration-200 hover:text-white"
          >
            Office Leasing
          </button>
          <Link
            href="#private-office"
            className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-white transition-colors duration-200 hover:bg-accent-hover"
          >
            Private Consultation
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-obsidian-rule text-obsidian-ink transition-colors hover:border-accent-luminous lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-obsidian-rule bg-obsidian px-5 py-6 sm:px-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-obsidian-rule/70 pb-3 text-sm font-medium tracking-[0.12em] uppercase text-obsidian-ink"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <p className="mb-3 text-xs font-medium tracking-[0.14em] uppercase text-obsidian-muted">
                Regional Desks
              </p>
              <div className="grid grid-cols-3 gap-2">
                {SITE_CONFIG.corridors.map((corridor) => (
                  <Link
                    key={corridor.code}
                    href={`#market-${corridor.code}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-[2px] border border-obsidian-rule px-3 py-2 text-center text-xs font-medium text-obsidian-ink hover:border-accent-luminous"
                  >
                    {corridor.label}
                  </Link>
                ))}
              </div>
            </div>
            <Link
              href="#private-office"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-[2px] bg-accent px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white"
            >
              Private Consultation
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
