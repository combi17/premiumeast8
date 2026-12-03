"use client";

import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { COUNTRIES } from "@/data/mock-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function SiteFooter() {
  function handleOfficeLeasingJump() {
    window.dispatchEvent(new CustomEvent("pe:filter-office"));
  }

  return (
    <footer className="border-t border-obsidian-rule bg-obsidian text-obsidian-ink">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-obsidian-rule pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-obsidian-muted">
              Private cross-border real estate advisory and market intelligence
              exclusively for investors, private residential buyers, and
              corporate office tenants across Romania, UAE (Dubai), and Spain.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-accent-luminous">
                Core Corridors
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-obsidian-muted">
                {COUNTRIES.map((country) => (
                  <li key={country.code}>
                    <Link
                      href={`#market-${country.code}`}
                      className="transition-colors hover:text-white"
                    >
                      {country.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-obsidian-muted/80">
                      {country.officeLocation}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-accent-luminous">
                Acquisition &amp; Leasing
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-obsidian-muted">
                <li>
                  <Link
                    href="#featured-portfolio"
                    className="transition-colors hover:text-white"
                  >
                    Featured International Portfolio
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={handleOfficeLeasingJump}
                    className="text-left transition-colors hover:text-white"
                  >
                    Corporate Office Space (Rent)
                  </button>
                </li>
                <li>
                  <Link
                    href="#trust-check"
                    className="transition-colors hover:text-white"
                  >
                    Client Endorsements &amp; Volume
                  </Link>
                </li>
                <li>
                  <Link
                    href="#market-insights"
                    className="transition-colors hover:text-white"
                  >
                    {SITE_CONFIG.editorialSectionLabel} &amp; Market Briefings
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.16em] uppercase text-accent-luminous">
                Private Desk
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-obsidian-muted">
                <li>
                  <Link
                    href="#private-office"
                    className="transition-colors hover:text-white"
                  >
                    Request a Private Briefing
                  </Link>
                </li>
                <li>
                  <Link
                    href="#private-office"
                    className="transition-colors hover:text-white"
                  >
                    Live Virtual Video Walkthroughs
                  </Link>
                </li>
                <li className="pt-2 text-xs text-obsidian-muted/85">
                  {SITE_CONFIG.contactEmail}
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-obsidian-muted/80 sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.brandName}. Buyers &amp; corporate tenants
            advisory desk.
          </p>
          <p>
            Phase 1 preview — illustrative listings, demo figures, and temporary
            brand mark pending official assets.
          </p>
        </div>
      </div>
    </footer>
  );
}
