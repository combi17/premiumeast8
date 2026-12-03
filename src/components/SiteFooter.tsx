import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { COUNTRIES } from "@/data/mock-data";
import { SITE_CONFIG } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-rule bg-canvas text-ink">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 border-b border-rule pb-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="stacked" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-muted">
              Curated international real estate and market intelligence
              exclusively for buyers, investors, and corporate office tenants
              across Romania, UAE (Dubai), and Spain.
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                Countries
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                {COUNTRIES.map((country) => (
                  <li key={country.code}>
                    <Link
                      href={`/destinations/${country.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {country.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-ink-muted">
                      {country.officeLocation}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                Portfolio
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link
                    href="/properties"
                    className="transition-colors hover:text-accent"
                  >
                    All Properties
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?transaction=sale"
                    className="transition-colors hover:text-accent"
                  >
                    Residences for Sale
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?transaction=rent"
                    className="transition-colors hover:text-accent"
                  >
                    Prime Rentals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/properties?type=commercial&transaction=rent"
                    className="transition-colors hover:text-accent"
                  >
                    Corporate Office Space
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                Advisory
              </h2>
              <ul className="mt-4 space-y-3 text-sm text-ink-secondary">
                <li>
                  <Link
                    href="/news"
                    className="transition-colors hover:text-accent"
                  >
                    {SITE_CONFIG.editorialSectionLabel} &amp; Research
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-accent"
                  >
                    About {SITE_CONFIG.brandName}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="transition-colors hover:text-accent"
                  >
                    Private Consultation
                  </Link>
                </li>
                <li className="pt-1 text-xs text-ink-muted">
                  <a
                    href={`mailto:${SITE_CONFIG.contactEmail}`}
                    className="transition-colors hover:text-ink hover:underline"
                  >
                    {SITE_CONFIG.contactEmail}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 pt-8 text-xs text-ink-muted sm:flex-row sm:items-center">
          <p>
            © 2026 {SITE_CONFIG.brandName} — Real Estate Since 2004. Buyer &amp;
            corporate tenant advisory.
          </p>
          <p>
            Phase 1 preview — illustrative listings pending live catalog
            integration.
          </p>
        </div>
      </div>
    </footer>
  );
}
