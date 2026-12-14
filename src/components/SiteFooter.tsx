"use client";

import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { useLocale } from "./PreferencesProvider";
import { getLocalizedCountries, MESSAGES } from "@/lib/i18n";

export function SiteFooter() {
  const locale = useLocale();
  const t = MESSAGES[locale].footer;
  const countries = getLocalizedCountries(locale);

  return (
    <footer className="border-t border-rule bg-canvas text-ink">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-rule pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="stacked" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              {t.tagline}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {t.countries}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                {countries.map((country) => (
                  <li key={country.code}>
                    <Link
                      href={`/destinations/${country.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {country.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {t.portfolio}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link
                    href="/properties"
                    className="transition-colors hover:text-accent"
                  >
                    {t.allProperties}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?transaction=sale"
                    className="transition-colors hover:text-accent"
                  >
                    {t.residencesForSale}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?transaction=rent"
                    className="transition-colors hover:text-accent"
                  >
                    {t.primeRentals}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?type=commercial&transaction=rent"
                    className="transition-colors hover:text-accent"
                  >
                    {t.corporateOfficeSpace}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {t.advisory}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link
                    href="/news"
                    className="transition-colors hover:text-accent"
                  >
                    {t.insightsResearch}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-accent"
                  >
                    {t.aboutBrand}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-accent"
                  >
                    {t.privateConsultation}
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {t.legal}
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link
                    href="/legal/gdpr"
                    className="transition-colors hover:text-accent"
                  >
                    {t.gdpr}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/cookies"
                    className="transition-colors hover:text-accent"
                  >
                    {t.cookiePolicy}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/legal/anpc"
                    className="transition-colors hover:text-accent"
                  >
                    {t.anpc}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
