import { Suspense } from "react";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COUNTRIES } from "@/data/content";
import { getPublishedArticles, getPublishedProperties } from "@/server/content";
import { InsightsSpread } from "@/components/InsightsSpread";

export default function HomePage() {
  return <Suspense fallback={<main className="flex-1" aria-busy="true" />}><HomeContent /></Suspense>;
}

async function HomeContent() {
  const [properties, articles] = await Promise.all([getPublishedProperties(), getPublishedArticles()]);

  return (
    <main className="flex-1 bg-surface">
      {/* =================================================================
          1. SHORT COUNTRY SELECTION GATEWAY (ENGEL & VÖLKERS INSPIRED)
      ================================================================== */}
      <section
        aria-labelledby="gateway-heading"
        className="bg-surface pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Clean white split intro */}
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1
                id="gateway-heading"
                className="font-serif text-[2.2rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.35rem]"
              >
                Choose a country to explore curated residences and offices.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Private residential acquisitions, prime rentals, and Grade-A
                corporate office leases across Romania, UAE (Dubai), and
                Spain—advised exclusively for buyers, investors, and tenants.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
              >
                Browse All Properties ({properties.length})
              </Link>
              <Link
                href="/properties?type=commercial&transaction=rent"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary transition-colors hover:text-accent"
              >
                Office Leasing
                <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          {/* 3 Architectural Country Selection Portals */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-12">
            {COUNTRIES.map((country) => {
              const listingCount = properties.filter((property) => property.country === country.code).length;
              return (
                <article
                  key={country.code}
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-rule bg-surface transition-colors duration-200 hover:border-rule-strong"
                >
                  <Link
                    href={`/destinations/${country.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle"
                  >
                    <Image
                      src={country.heroImage}
                      alt={country.heroAlt}
                      fill
                      priority={country.code === "uae"}
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.03]"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-ink transition-colors group-hover:text-accent sm:text-[1.7rem]">
                          <Link href={`/destinations/${country.slug}`}>
                            {country.name}
                          </Link>
                        </h2>
                        <span className="tabular-dossier text-xs text-ink-muted">
                          {listingCount} listings
                        </span>
                      </div>

                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {country.tagline}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-rule pt-4">
                      <p className="truncate text-xs text-ink-muted">
                        {country.popularAreas.slice(0, 4).join(" · ")}
                      </p>
                      <Link
                        href={`/destinations/${country.slug}`}
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors group-hover:text-accent"
                      >
                        Explore {country.shortLabel}
                        <ArrowRight
                          className="h-3.5 w-3.5 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          2. INSIGHTS EDITORIAL SPREAD (ASYMMETRIC 7/5 SIGNATURE)
      ================================================================== */}
      {articles[0] && (
        <InsightsSpread
          leadPost={articles[0]}
          companionPosts={articles.slice(1, 3)}
          surface="canvas"
        />
      )}
    </main>
  );
}
