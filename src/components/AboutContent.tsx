"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/PreferencesProvider";
import { getLocalizedCountries, MESSAGES } from "@/lib/i18n";

export function AboutContent() {
  const locale = useLocale();
  const t = MESSAGES[locale].about;
  const countries = getLocalizedCountries(locale);

  return (
    <main className="flex-1 bg-surface">
      <section className="mx-auto max-w-[1360px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-20">
        <div className="grid items-start gap-10 border-b border-rule pb-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Image
              src="/images/logo-emblem.png"
              alt="Premium East8 emblem"
              width={312}
              height={312}
              className="brand-logo-emblem mb-6 h-11 w-11 object-contain"
            />
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
              {t.heading}
            </h1>
            <div className="mt-6 max-w-[65ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
            </div>
          </div>

          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle lg:col-span-5">
            <Image
              src="/images/prop-ro-herastrau.jpg"
              alt="Sunlit architectural penthouse living room overlooking green parkland"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-14">
          <h2 className="font-serif text-3xl font-normal text-ink">
            {t.whoWeAdvise}
          </h2>
          <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {t.mandates.map((item, idx) => (
              <div
                key={item.href}
                className={`flex flex-col justify-between py-8 lg:px-8 lg:py-9 ${
                  idx === 0 ? "lg:pl-0" : ""
                } ${idx === t.mandates.length - 1 ? "lg:pr-0" : ""}`}
              >
                <div>
                  <h3 className="font-serif text-2xl font-normal text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
                <Link
                  href={item.href}
                  className="mt-6 inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:text-accent"
                >
                  {item.linkLabel}
                  <ArrowRight
                    className="h-3.5 w-3.5 text-accent"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-rule bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-rule pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-normal text-ink">
                {t.oneAdvisorHeading}
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted">
                {t.oneAdvisorSubtitle}
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
            >
              {t.scheduleConsultation}
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {countries.map((country) => (
              <div
                key={country.code}
                className="flex flex-col justify-between rounded-[2px] border border-rule bg-surface p-6"
              >
                <div>
                  <h3 className="font-serif text-2xl font-normal text-ink">
                    {country.name}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    {country.regionLabel}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {country.shortDescription}
                  </p>
                </div>

                <div className="mt-6 space-y-2 border-t border-rule pt-4 text-xs text-ink-muted">
                  <div className="pt-2">
                    <Link
                      href={`/destinations/${country.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:text-accent"
                    >
                      {t.enterCountry(country.shortLabel)}
                      <ArrowRight
                        className="h-3.5 w-3.5 text-accent"
                        strokeWidth={1.75}
                      />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
