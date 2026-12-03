import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import { COUNTRIES } from "@/data/mock-data";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: `About ${SITE_CONFIG.brandName}`,
  description:
    "Buyer- and corporate-tenant-only cross-border real estate advisory across Romania, UAE (Dubai), and Spain.",
};

const MANDATES = [
  {
    title: "Luxury Real Estate Investors",
    description:
      "Comparative yield evaluation, service-charge auditing, residency and tax context (UAE Golden Visa, Spanish NIE, EU ownership), and discreet access to low-supply residences and income assets.",
    href: "/properties?transaction=sale",
    linkLabel: "Explore acquisitions",
  },
  {
    title: "Private Residential Buyers & Tenants",
    description:
      "Tailored residential sourcing across heritage villas in Primăverii, waterfront estates on Palm Jumeirah, Mediterranean retreats in Marbella and Mallorca, and turnkey urban apartments.",
    href: "/properties",
    linkLabel: "Browse residences",
  },
  {
    title: "Companies Leasing Office Space",
    description:
      "Dedicated tenant representation for regional headquarters, investment firms, and multinational teams securing turnkey Grade-A office floors in Bucharest, DIFC Dubai, and Madrid.",
    href: "/properties?type=commercial&transaction=rent",
    linkLabel: "View office spaces",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-surface">
      {/* Editorial Intro */}
      <section className="mx-auto max-w-[1360px] px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:px-12 lg:pb-20">
        <div className="grid items-start gap-10 border-b border-rule pb-14 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Image
              src="/images/logo-emblem.png"
              alt="Premium East8 emblem"
              width={312}
              height={312}
              className="mb-6 h-11 w-11 object-contain"
            />
            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
              Cross-border advisory structured exclusively for buyers and
              tenants.
            </h1>
            <div className="mt-6 max-w-[65ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
              <p>
                Active in real estate since 2004, {SITE_CONFIG.brandName}{" "}
                operates across three complementary markets—Romania, the United
                Arab Emirates (Dubai), and Spain—connecting discerning buyers,
                international investors, and corporate tenants with vetted
                residences and Grade-A office floors.
              </p>
              <p>
                Rather than aggregating high-volume public listings, our
                regional desks curate finite architectural inventory and pair
                every shortlist with clear market fundamentals, EUR/AED pricing
                transparency, and end-to-end local legal coordination.
              </p>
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

        {/* Who We Advise — clean hairline-ruled 3-column layout (no heavy boxes) */}
        <div className="mt-14">
          <h2 className="font-serif text-3xl font-normal text-ink">
            Who we advise
          </h2>
          <div className="mt-8 grid grid-cols-1 divide-y divide-rule border-y border-rule lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {MANDATES.map((item, idx) => (
              <div
                key={item.title}
                className={`flex flex-col justify-between py-8 lg:px-8 lg:py-9 ${
                  idx === 0 ? "lg:pl-0" : ""
                } ${idx === MANDATES.length - 1 ? "lg:pr-0" : ""}`}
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

      {/* Regional Desks */}
      <section className="border-t border-rule bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-4 border-b border-rule pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-normal text-ink">
                Three regional desks
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted">
                Local specialists handling on-the-ground due diligence,
                in-person inspections, and live architectural video tours.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex w-fit items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
            >
              Schedule a Consultation
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {COUNTRIES.map((country) => (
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
                  <p className="flex items-start gap-2">
                    <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>{country.officeLocation}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>{country.leadAdvisor.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Mail className="h-3.5 w-3.5 shrink-0" strokeWidth={1.6} />
                    <span>{country.leadAdvisor.email}</span>
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/destinations/${country.slug}`}
                      className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:text-accent"
                    >
                      Enter {country.shortLabel}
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
