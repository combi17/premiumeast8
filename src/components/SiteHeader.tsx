"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Heart, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { COUNTRIES } from "@/data/mock-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { useSavedProperties } from "./SavedPropertiesProvider";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { savedIds } = useSavedProperties();

  useEffect(() => {
    setMobileOpen(false);
    setDestinationsOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDestinationsOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setDestinationsOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isDestinationsActive = pathname.startsWith("/destinations");
  const isPropertiesActive = pathname.startsWith("/properties");
  const isInsightsActive = pathname.startsWith("/news");
  const isAboutActive = pathname === "/about";
  const isContactActive = pathname === "/contact";

  const navLinkClass = (active: boolean) =>
    `relative flex h-20 items-center text-[0.8125rem] font-medium tracking-[0.06em] transition-colors duration-200 ${
      active ? "text-ink" : "text-ink-secondary hover:text-ink"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-surface/96 backdrop-blur-sm">
      <div className="mx-auto flex h-20 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <BrandLogo />

        {/* Desktop navigation — crisp white gallery bar with surgical turquoise active underline */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 lg:flex"
        >
          {/* Destinations dropdown modeled after Engel & Völkers' white dropdown */}
          <div ref={dropdownRef} className="relative flex h-20 items-center">
            <button
              type="button"
              onClick={() => setDestinationsOpen((prev) => !prev)}
              aria-expanded={destinationsOpen}
              aria-haspopup="menu"
              className={`${navLinkClass(isDestinationsActive)} gap-1.5`}
            >
              <span>Countries</span>
              <ChevronDown
                className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 ${
                  destinationsOpen ? "rotate-180" : ""
                }`}
                strokeWidth={1.75}
              />
              {isDestinationsActive && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                />
              )}
            </button>

            {destinationsOpen && (
              <div
                role="menu"
                className="absolute left-0 top-[calc(100%+1px)] w-[360px] rounded-[2px] border border-rule bg-surface p-2 shadow-[0_12px_32px_rgba(20,20,20,0.06)]"
              >
                {COUNTRIES.map((country) => (
                  <Link
                    key={country.code}
                    role="menuitem"
                    href={`/destinations/${country.slug}`}
                    className="group flex items-start justify-between gap-4 rounded-[2px] px-4 py-3.5 transition-colors hover:bg-canvas"
                  >
                    <div>
                      <p className="font-serif text-lg font-normal text-ink transition-colors group-hover:text-accent">
                        {country.name}
                      </p>
                      <p className="mt-0.5 text-xs text-ink-muted">
                        {country.popularAreas.slice(0, 3).join(" · ")}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                      strokeWidth={1.5}
                    />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link href="/properties" className={navLinkClass(isPropertiesActive)}>
            <span>Properties</span>
            {isPropertiesActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
              />
            )}
          </Link>

          <Link
            href="/properties?type=commercial&transaction=rent"
            className="flex h-20 items-center text-[0.8125rem] font-medium tracking-[0.06em] text-ink-secondary transition-colors duration-200 hover:text-ink"
          >
            Office Space
          </Link>

          <Link href="/news" className={navLinkClass(isInsightsActive)}>
            <span>{SITE_CONFIG.editorialSectionLabel}</span>
            {isInsightsActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
              />
            )}
          </Link>

          <Link href="/about" className={navLinkClass(isAboutActive)}>
            <span>About</span>
            {isAboutActive && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
              />
            )}
          </Link>
        </nav>

        {/* Right utility actions — quiet hairline outline, zero heavy fills */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            href="/properties?saved=1"
            aria-label={`Saved properties (${savedIds.length})`}
            className="inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:bg-canvas hover:text-ink"
          >
            <Heart
              className={`h-4 w-4 ${
                savedIds.length > 0 ? "fill-accent text-accent" : "text-ink-muted"
              }`}
              strokeWidth={1.6}
            />
            <span className="tabular-dossier">{savedIds.length}</span>
          </Link>

          <Link
            href="/contact"
            className={`inline-flex items-center justify-center rounded-[2px] border px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
              isContactActive
                ? "border-accent bg-surface text-accent"
                : "border-rule-strong bg-surface text-ink hover:border-ink"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-panel"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink transition-colors hover:border-ink lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {/* Clean pure-white mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="border-t border-rule bg-surface px-5 py-6 sm:px-8 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            <p className="pb-2 text-xs font-medium tracking-[0.12em] uppercase text-ink-muted">
              Select a Country
            </p>
            <div className="mb-4 grid grid-cols-1 divide-y divide-rule border-y border-rule">
              {COUNTRIES.map((country) => (
                <Link
                  key={country.code}
                  href={`/destinations/${country.slug}`}
                  className="flex items-center justify-between py-3 text-sm font-medium text-ink"
                >
                  <span>{country.name}</span>
                  <ArrowRight
                    className="h-4 w-4 text-ink-muted"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </div>

            <div className="flex flex-col divide-y divide-rule">
              <Link
                href="/properties"
                className="py-3 text-sm font-medium text-ink"
              >
                All Properties
              </Link>
              <Link
                href="/properties?type=commercial&transaction=rent"
                className="py-3 text-sm font-medium text-ink"
              >
                Corporate Office Space
              </Link>
              <Link
                href="/news"
                className="py-3 text-sm font-medium text-ink"
              >
                {SITE_CONFIG.editorialSectionLabel}
              </Link>
              <Link
                href="/about"
                className="py-3 text-sm font-medium text-ink"
              >
                About
              </Link>
              <Link
                href="/properties?saved=1"
                className="flex items-center justify-between py-3 text-sm font-medium text-ink"
              >
                <span>Saved Properties</span>
                <span className="tabular-dossier text-xs text-ink-muted">
                  {savedIds.length}
                </span>
              </Link>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-[2px] bg-accent px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-accent-hover"
            >
              Private Consultation
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
