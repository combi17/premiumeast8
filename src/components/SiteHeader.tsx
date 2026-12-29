"use client";

import { Suspense, useState, useRef, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { ChevronDown, Heart, Menu, X, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useSavedProperties } from "./SavedPropertiesProvider";
import { useSlidingIndicator } from "./useSlidingIndicator";
import { useLocale } from "./PreferencesProvider";
import { LanguageSwitcher, ThemeSwitcher } from "./PreferencesControls";
import { getLocalizedCountries, MESSAGES } from "@/lib/i18n";

function DesktopNav({
  pathname,
  typeParam,
}: {
  pathname: string;
  typeParam: string | null;
}) {
  const locale = useLocale();
  const t = MESSAGES[locale].nav;
  const countries = getLocalizedCountries(locale);
  const [destinationsOpen, setDestinationsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDestinationsOpen(false);
  }, [pathname, typeParam]);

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
  const isOfficeActive =
    pathname === "/properties" && typeParam === "commercial";
  const isPropertiesActive =
    pathname.startsWith("/properties") && !isOfficeActive;
  const isInsightsActive = pathname.startsWith("/news");
  const isAboutActive = pathname === "/about";

  const activeNavKey = isDestinationsActive
    ? "countries"
    : isOfficeActive
      ? "office"
      : isPropertiesActive
        ? "properties"
        : isInsightsActive
          ? "insights"
          : isAboutActive
            ? "about"
            : null;

  const { containerRef, registerItem, rect, animate } =
    useSlidingIndicator(activeNavKey ? `${activeNavKey}:${locale}` : null);

  const navLinkClass = (active: boolean) =>
    `relative flex h-20 items-center text-[0.8125rem] font-medium tracking-[0.06em] transition-colors duration-200 ${
      active ? "text-ink" : "text-ink-secondary hover:text-ink"
    }`;

  return (
    <nav
      aria-label={t.primaryNav}
      className="hidden items-center lg:flex"
    >
      <div ref={containerRef} className="relative flex items-center gap-5 xl:gap-8">
        <div ref={dropdownRef} className="relative flex h-20 items-center">
          <button
            ref={registerItem(`countries:${locale}`)}
            type="button"
            onClick={() => setDestinationsOpen((prev) => !prev)}
            aria-expanded={destinationsOpen}
            aria-haspopup="menu"
            className={`${navLinkClass(isDestinationsActive)} gap-1.5`}
          >
            <span>{t.countries}</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-ink-muted transition-transform duration-200 dossier-ease ${
                destinationsOpen ? "rotate-180" : ""
              }`}
              strokeWidth={1.75}
            />
          </button>

          {destinationsOpen && (
            <div
              role="menu"
              className="animate-dropdown-in absolute left-0 top-[calc(100%+1px)] w-[360px] rounded-[2px] border border-rule bg-overlay p-2 shadow-[0_12px_32px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))]"
            >
              {countries.map((country) => (
                <Link
                  key={country.code}
                  role="menuitem"
                  href={`/destinations/${country.slug}`}
                  className="group flex items-start justify-between gap-4 rounded-[2px] px-4 py-3.5 transition-colors duration-150 hover:bg-hover"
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
                    className="mt-1 h-4 w-4 shrink-0 text-ink-muted transition-all duration-200 dossier-ease group-hover:translate-x-0.5 group-hover:text-accent"
                    strokeWidth={1.5}
                  />
                </Link>
              ))}
            </div>
          )}
        </div>

        <Link
          ref={registerItem(`properties:${locale}`)}
          href="/properties"
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
          className={navLinkClass(isPropertiesActive)}
        >
          <span>{t.properties}</span>
        </Link>

        <Link
          ref={registerItem(`office:${locale}`)}
          href="/properties?type=commercial&transaction=rent"
          onClick={() => window.scrollTo({ top: 0, left: 0, behavior: "instant" })}
          className={navLinkClass(isOfficeActive)}
        >
          <span>{t.officeSpace}</span>
        </Link>

        <Link
          ref={registerItem(`insights:${locale}`)}
          href="/news"
          className={navLinkClass(isInsightsActive)}
        >
          <span>{t.insights}</span>
        </Link>

        <Link
          ref={registerItem(`about:${locale}`)}
          href="/about"
          className={navLinkClass(isAboutActive)}
        >
          <span>{t.about}</span>
        </Link>

        {/* Single gliding hairline indicator */}
        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${rect.left}px, 0, 0)`,
            width: `${rect.width}px`,
            opacity: rect.visible ? 1 : 0,
          }}
          className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-accent ${
            animate
              ? "transition-[transform,width,opacity] duration-[220ms] dossier-ease motion-reduce:transition-[opacity] motion-reduce:duration-150"
              : ""
          }`}
        />
      </div>
    </nav>
  );
}

function DesktopNavWithParams({ pathname }: { pathname: string }) {
  const searchParams = useSearchParams();
  return <DesktopNav pathname={pathname} typeParam={searchParams.get("type")} />;
}

export function SiteHeader({
  adminBar,
  adminDrawer,
}: {
  adminBar?: ReactNode;
  adminDrawer?: ReactNode;
} = {}) {
  const pathname = usePathname();
  const locale = useLocale();
  const t = MESSAGES[locale].nav;
  const countries = getLocalizedCountries(locale);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedIds } = useSavedProperties();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    }
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [mobileOpen]);

  const isContactActive = pathname === "/contact";

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-surface/96 backdrop-blur-sm">
      <div className="relative flex h-20 w-full items-center px-5 sm:px-8 lg:px-6 xl:px-10 min-[1720px]:px-0">
        {/* Far-left navbar edge: signed-in Admin shortcut */}
        {adminBar}

        {/* Main 1360px architectural bar keeping Brand, Nav, Saved & Contact aligned with page grid */}
        <div className="mx-auto flex min-w-0 flex-1 max-w-[1360px] items-center justify-between gap-4 min-[1720px]:px-12">
          <BrandLogo />

          <Suspense fallback={<DesktopNav pathname={pathname} typeParam={null} />}>
            <DesktopNavWithParams pathname={pathname} />
          </Suspense>

          {/* Saved + Contact (preserved in their original position) */}
          <div className="hidden items-center gap-3 lg:flex">
            <Link
              href="/properties?saved=1"
              aria-label={t.savedLabel(savedIds.length)}
              className="inline-flex h-[34px] items-center gap-1.5 rounded-[2px] px-2.5 text-xs font-medium text-ink-secondary transition-colors duration-150 hover:bg-hover hover:text-ink"
            >
              <Heart
                className={`h-4 w-4 transition-colors duration-150 ${
                  savedIds.length > 0 ? "fill-accent text-accent" : "text-ink-muted"
                }`}
                strokeWidth={1.6}
              />
              <span className="tabular-dossier">{savedIds.length}</span>
            </Link>

            <Link
              href="/contact"
              className={`inline-flex h-[34px] items-center justify-center rounded-[2px] border px-4 text-xs font-semibold tracking-[0.1em] uppercase transition-colors duration-200 ${
                isContactActive
                  ? "border-accent bg-control text-accent"
                  : "border-rule-strong bg-control text-ink hover:border-ink"
              }`}
            >
              {t.contact}
            </Link>
          </div>

          {/* Mobile utility controls (Theme left of EN/RO) + menu trigger */}
          <div className="flex items-center gap-2 lg:hidden">
            <ThemeSwitcher size="md" />
            <LanguageSwitcher size="md" />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? t.closeMenu : t.openMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule-strong bg-control text-ink transition-colors duration-150 hover:border-ink"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>

        {/* Far-right navbar edge: generous separation after Contact → Theme toggle → EN/RO */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex lg:pl-5 xl:pl-12 2xl:pl-16 min-[1720px]:absolute min-[1720px]:right-8 min-[1720px]:top-1/2 min-[1720px]:-translate-y-1/2 min-[1720px]:pl-0">
          <ThemeSwitcher size="sm" />
          <LanguageSwitcher size="sm" />
        </div>
      </div>

      {/* Clean mobile drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="animate-dropdown-in max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-rule bg-surface px-5 py-6 sm:px-8 lg:hidden"
        >
          <nav aria-label={t.mobileNav} className="flex flex-col">
            {adminDrawer}
            <p className="pb-2 text-xs font-medium tracking-[0.12em] uppercase text-ink-muted">
              {t.selectCountry}
            </p>
            <div className="mb-4 grid grid-cols-1 divide-y divide-rule border-y border-rule">
              {countries.map((country) => (
                <Link
                  key={country.code}
                  href={`/destinations/${country.slug}`}
                  className="flex items-center justify-between py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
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
                className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {t.allProperties}
              </Link>
              <Link
                href="/properties?type=commercial&transaction=rent"
                className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {t.corporateOfficeSpace}
              </Link>
              <Link
                href="/news"
                className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {t.insights}
              </Link>
              <Link
                href="/about"
                className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                {t.about}
              </Link>
              <Link
                href="/properties?saved=1"
                className="flex items-center justify-between py-3 text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>{t.savedProperties}</span>
                <span className="tabular-dossier text-xs text-ink-muted">
                  {savedIds.length}
                </span>
              </Link>
            </div>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center justify-center rounded-[2px] bg-accent px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors duration-150 hover:bg-accent-hover"
            >
              {t.privateConsultation}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
