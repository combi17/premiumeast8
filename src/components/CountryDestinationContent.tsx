import { ContentImage as Image } from "./ContentImage";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import {
  COUNTRIES,
  type CountryInfo,
  type AdvisorProfile,
  type BlogPost,
  type Property,
  getEnclaveCounts,
} from "@/data/content";
import { CountrySearchBar } from "@/components/CountrySearchBar";
import { PropertyCard } from "@/components/PropertyCard";
import { InsightsSpread } from "@/components/InsightsSpread";

export function CountryDestinationContent({ country, advisor, properties, articles }: {
  country: CountryInfo;
  advisor: AdvisorProfile;
  properties: Property[];
  articles: BlogPost[];
}) {
  const countryProperties = properties.filter((property) => property.country === country.code);
  const enclaveCounts = getEnclaveCounts(countryProperties);
  const featuredProperties = countryProperties
    .toSorted((a, b) => Number(b.featured) - Number(a.featured))
    .slice(0, 3);
  const otherCountries = COUNTRIES.filter((c) => c.code !== country.code);

  // Build quick-action cards with verified country/property thumbnails
  const saleSample =
    countryProperties.find((p) => p.transactionType === "sale") ??
    countryProperties[0];
  const rentSample =
    countryProperties.find(
      (p) => p.transactionType === "rent" && p.propertyType !== "commercial"
    ) ?? countryProperties[1] ?? countryProperties[0];
  const officeSample =
    countryProperties.find((p) => p.propertyType === "commercial") ??
    countryProperties[0];

  const quickActions = [
    {
      title: `Buy in ${country.shortLabel}`,
      subtitle: "Villas, penthouses & residences",
      image: saleSample?.images[0] ?? country.heroImage,
      href: `/properties?country=${country.code}&transaction=sale`,
    },
    {
      title: `Prime Rentals`,
      subtitle: "Turnkey residential leases",
      image: rentSample?.images[0] ?? country.heroImage,
      href: `/properties?country=${country.code}&transaction=rent`,
    },
    {
      title: `Corporate Office Space`,
      subtitle: "Grade-A executive floors for rent",
      image: officeSample?.images[0] ?? country.heroImage,
      href: `/properties?country=${country.code}&type=commercial&transaction=rent`,
    },
  ];

  // Prioritize country-related editorial briefings
  const countryPosts = articles.filter(
    (p) => p.relatedCountry === country.code
  );
  const fallbackPosts = articles.filter(
    (p) => p.relatedCountry !== country.code
  );
  const orderedPosts = [...countryPosts, ...fallbackPosts].slice(0, 3);

  return (
    <main className="flex-1 bg-surface">
      {/* =================================================================
          1. COUNTRY HEADER + TABBED SEARCH (ENGEL & VÖLKERS COUNTRY HOME)
      ================================================================== */}
      <section className="bg-surface pb-12 pt-8 sm:pb-16 sm:pt-10">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          {/* Quiet breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-ink-muted"
          >
            <Link href="/" className="transition-colors hover:text-ink hover:underline">
              Countries
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-ink-secondary">{country.name}</span>
          </nav>

          {/* Split Title Left + Tabbed Search Right */}
          <div className="mt-6 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
                {country.name}
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {country.tagline}
              </p>
            </div>

            <CountrySearchBar
              countryCode={country.code}
              popularAreas={country.popularAreas}
            />
          </div>

          {/* Full-width Architectural Plate */}
          <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle sm:aspect-[21/9]">
            <Image
              src={country.heroImage}
              alt={country.heroAlt}
              fill
              priority
              sizes="(max-width: 1360px) 100vw, 1360px"
              className="object-cover"
            />
          </div>

          {/* 3 Clean White Quick-Action Strips (E&V thumbnail + arrow pattern) */}
          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                href={action.href}
                className="group flex items-center justify-between gap-4 rounded-[2px] border border-rule bg-surface p-3.5 transition-colors hover:border-rule-strong hover:bg-canvas"
              >
                <div className="flex items-center gap-4">
                  <div className="relative h-14 w-16 shrink-0 overflow-hidden rounded-[2px] border border-rule bg-surface-subtle">
                    <Image
                      src={action.image}
                      alt={action.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-serif text-lg font-normal text-ink transition-colors group-hover:text-accent">
                      {action.title}
                    </p>
                    <p className="text-xs text-ink-muted">{action.subtitle}</p>
                  </div>
                </div>
                <ArrowRight
                  className="mr-1 h-4 w-4 shrink-0 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                  strokeWidth={1.6}
                />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================
          2. MARKET FUNDAMENTALS & ENCLAVE DRILL-DOWNS (ASYMMETRIC 7/5)
      ================================================================== */}
      <section className="border-t border-rule bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left narrative + clickable E&V enclave drill-downs */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl">
                Market overview &amp; prime enclaves
              </h2>

              <div className="mt-5 max-w-[65ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.96rem]">
                {country.fullDescription.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-8 border-t border-rule pt-6">
                <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Explore by Enclave
                </h3>
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2.5">
                  {enclaveCounts.map((enclave) => (
                    <Link
                      key={enclave.name}
                      href={`/properties?country=${country.code}&area=${encodeURIComponent(
                        enclave.name
                      )}`}
                      className="tabular-dossier text-sm text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {enclave.name} ({enclave.count})
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Right hairline-ruled fundamentals ledger */}
            <div className="border-t border-rule pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
              <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                Key Market Fundamentals
              </h3>
              <dl className="mt-4 divide-y divide-rule border-y border-rule">
                {country.highlights.map((item) => (
                  <div
                    key={item.label}
                    className="grid grid-cols-12 items-baseline gap-4 py-4"
                  >
                    <dt className="col-span-7 text-sm font-medium text-ink">
                      {item.label}
                      <span className="mt-0.5 block text-xs font-normal text-ink-muted">
                        {item.detail}
                      </span>
                    </dt>
                    <dd className="tabular-dossier col-span-5 text-right font-serif text-xl font-normal text-ink">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          3. FEATURED PROPERTIES IN COUNTRY
      ================================================================== */}
      <section className="border-t border-rule bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl">
                Curated portfolio in {country.shortLabel}
              </h2>
              <p className="mt-2.5 text-sm text-ink-muted">
                Showing {featuredProperties.length} of {countryProperties.length}{" "}
                vetted residential and corporate listings.
              </p>
            </div>

            <Link
              href={`/properties?country=${country.code}`}
              className="inline-flex w-fit items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
            >
              View all {countryProperties.length} properties
              <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
            </Link>
          </div>

          {featuredProperties.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {featuredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-[2px] border border-rule bg-canvas px-6 py-12 text-center text-sm text-ink-muted">
              No active listings are currently published in {country.shortLabel}.
            </p>
          )}
        </div>
      </section>

      {/* =================================================================
          4. REGIONAL INSIGHTS SPREAD
      ================================================================== */}
      {orderedPosts[0] && (
        <InsightsSpread
          leadPost={orderedPosts[0]}
          companionPosts={orderedPosts.slice(1, 3)}
          heading={`${country.shortLabel} & Cross-Border Insights`}
          description="Market research, acquisition frameworks, and corporate leasing notes relevant to this corridor."
          surface="canvas"
        />
      )}

      {/* =================================================================
          5. LOCAL ADVISORY DESK + SWITCH CORRIDOR (QUIET STONE SURFACE)
      ================================================================== */}
      <section className="border-t border-rule bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 rounded-[2px] border border-rule bg-surface-tint p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                Speak with Elena Miu
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary">
                Arrange a confidential consultation, request unadvertised
                inventory, or schedule a live virtual architectural walkthrough
                with your advisor for {country.shortLabel}.
              </p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-ink-muted">
                {advisor.office && <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {advisor.office}
                </span>}
                {advisor.phone && <a className="inline-flex items-center gap-1.5" href={`tel:${advisor.phone.replace(/\s+/g, "")}`}>
                  <Phone className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {advisor.phone}
                </a>}
                {advisor.email && <a className="inline-flex items-center gap-1.5" href={`mailto:${advisor.email}`}>
                  <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                  {advisor.email}
                </a>}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-rule pt-6 lg:col-span-5 lg:items-end lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="text-sm font-medium text-ink">
                {advisor.name}
              </p>
              <p className="text-xs text-ink-muted">
                {advisor.role}
              </p>
              <Link
                href={`/contact?country=${country.code}`}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
              >
                Schedule Consultation
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>
          </div>

          {/* Quiet switch to other countries */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-6 text-xs text-ink-muted">
            <span>Explore our other markets:</span>
            <div className="flex flex-wrap items-center gap-6">
              {otherCountries.map((other) => (
                <Link
                  key={other.code}
                  href={`/destinations/${other.slug}`}
                  className="inline-flex items-center gap-1.5 font-semibold tracking-[0.08em] uppercase text-ink transition-colors hover:text-accent"
                >
                  {other.name}
                  <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
