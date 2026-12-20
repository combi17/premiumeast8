"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { BlogPost, Property } from "@/data/content";
import { InsightsSpread } from "@/components/InsightsSpread";
import { useLocale } from "@/components/PreferencesProvider";
import { gsap, MOTION_MEDIA, useGSAP } from "@/lib/gsap";
import {
  formatListingCount,
  getLocalizedCountries,
  MESSAGES,
} from "@/lib/i18n";

export function HomeContentClient({
  properties,
  articles,
}: {
  properties: Property[];
  articles: BlogPost[];
}) {
  const locale = useLocale();
  const t = MESSAGES[locale].home;
  const countries = getLocalizedCountries(locale);
  const gatewayRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        MOTION_MEDIA,
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

          tl.from(
            "[data-gsap='gateway-rule']",
            {
              scaleX: 0,
              duration: 0.65,
              clearProps: "transform",
            },
            0
          )
            .from(
              "[data-gsap='country-card']",
              {
                y: isDesktop ? 14 : 8,
                duration: isDesktop ? 0.65 : 0.45,
                stagger: isDesktop ? 0.08 : 0.05,
                clearProps: "transform",
              },
              0.03
            )
            .from(
              "[data-gsap='country-meta']",
              {
                opacity: 0,
                y: 6,
                duration: 0.5,
                stagger: isDesktop ? 0.08 : 0.05,
                clearProps: "transform,opacity",
              },
              0.08
            );

          if (isDesktop) {
            tl.from(
              "[data-gsap='country-media']",
              {
                scale: 1.055,
                duration: 0.78,
                stagger: 0.08,
                clearProps: "transform",
              },
              0.03
            );
          }
        },
        gatewayRef
      );

      return () => mm.revert();
    },
    { scope: gatewayRef }
  );

  return (
    <main className="flex-1 bg-surface">
      {/* =================================================================
          1. SHORT COUNTRY SELECTION GATEWAY (ENGEL & VÖLKERS INSPIRED)
      ================================================================== */}
      <section
        ref={gatewayRef}
        aria-labelledby="gateway-heading"
        className="bg-surface pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="relative flex flex-col justify-between gap-6 pb-10 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h1
                id="gateway-heading"
                className="font-serif text-[2.2rem] font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl lg:text-[3.35rem]"
              >
                {t.heading}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {t.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
              >
                {t.browseAll(properties.length)}
              </Link>
              <Link
                href="/properties?type=commercial&transaction=rent"
                className="inline-flex items-center gap-1.5 px-2 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary transition-colors hover:text-accent"
              >
                {t.officeLeasing}
                <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
              </Link>
            </div>

            <span
              aria-hidden="true"
              data-gsap="gateway-rule"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-rule"
            />
          </div>

          {/* 3 Architectural Country Selection Portals */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3 lg:mt-12">
            {countries.map((country) => {
              const listingCount = properties.filter(
                (property) => property.country === country.code
              ).length;
              return (
                <article
                  key={country.code}
                  data-gsap="country-card"
                  className="group flex flex-col overflow-hidden rounded-[2px] border border-rule bg-surface transition-colors duration-200 hover:border-rule-strong"
                >
                  <Link
                    href={`/destinations/${country.slug}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle"
                  >
                    <div
                      data-gsap="country-media"
                      className="relative h-full w-full"
                    >
                      <Image
                        src={country.heroImage}
                        alt={country.heroAlt}
                        fill
                        priority={country.code === "uae"}
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.03]"
                      />
                    </div>
                  </Link>

                  <div
                    data-gsap="country-meta"
                    className="flex flex-1 flex-col justify-between p-6"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-3">
                        <h2 className="font-serif text-2xl font-normal tracking-[-0.01em] text-ink transition-colors group-hover:text-accent sm:text-[1.7rem]">
                          <Link href={`/destinations/${country.slug}`}>
                            {country.name}
                          </Link>
                        </h2>
                        <span className="tabular-dossier text-xs text-ink-muted">
                          {formatListingCount(listingCount, locale)}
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
                        {t.explore(country.shortLabel)}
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
