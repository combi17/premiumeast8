import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Maximize2,
  Trees,
} from "lucide-react";
import {
  COUNTRIES,
  PROPERTIES,
  PROPERTY_TYPE_LABELS,
  STATUS_LABELS,
  formatPriceAed,
  formatPriceEur,
  formatPricePerSqm,
  getPropertyBySlug,
  getSimilarProperties,
} from "@/data/mock-data";
import { PropertyGallery } from "@/components/PropertyGallery";
import {
  PropertyAdvisorCard,
  PropertyUtilityActions,
} from "@/components/PropertyAdvisorCard";
import { PropertyCard } from "@/components/PropertyCard";

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.title} — ${property.city}`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({
  params,
}: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const country = COUNTRIES.find((c) => c.code === property.country)!;
  const similar = getSimilarProperties(property, 3);
  const pricePerSqm = formatPricePerSqm(
    property.priceEur,
    property.usableArea,
    property.transactionType
  );

  const badgeText =
    property.propertyType === "commercial"
      ? "Corporate Office Lease"
      : property.status === "exclusive"
        ? "Exclusive"
        : null;

  return (
    <main className="flex-1 bg-surface">
      <div className="mx-auto max-w-[1360px] px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        {/* Top Utility Row: Back left, Share & Save right */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <Link
            href={`/properties?country=${property.country}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            Back to {country.shortLabel} Portfolio
          </Link>

          <PropertyUtilityActions property={property} />
        </div>

        {/* 1+2 Asymmetric Photo Bento Grid + Lightbox */}
        <PropertyGallery
          images={property.images}
          title={property.title}
          statusLabel={badgeText}
        />

        {/* 2-Column Body: Specs & Story Left (~2/3) + Sticky Advisor Card Right (~1/3) */}
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {/* Underlined location breadcrumb */}
            <nav
              aria-label="Property location"
              className="flex flex-wrap items-center gap-2 text-xs text-ink-muted"
            >
              <Link
                href={`/destinations/${country.slug}`}
                className="underline decoration-rule-strong underline-offset-4 hover:text-ink"
              >
                {country.name}
              </Link>
              <span aria-hidden="true">/</span>
              <Link
                href={`/properties?country=${country.code}&area=${encodeURIComponent(
                  property.neighborhood
                )}`}
                className="underline decoration-rule-strong underline-offset-4 hover:text-ink"
              >
                {property.neighborhood}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-ink-secondary">{property.city}</span>
            </nav>

            <h1 className="mt-4 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.6rem]">
              {property.title}
            </h1>

            {/* Price Block */}
            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <p className="tabular-dossier font-serif text-3xl font-normal text-ink">
                {formatPriceEur(property.priceEur, property.transactionType)}
              </p>
              {property.priceAed && (
                <p className="tabular-dossier text-sm text-ink-muted">
                  ≈ {formatPriceAed(property.priceAed, property.transactionType)}
                </p>
              )}
              <p className="tabular-dossier text-xs text-ink-muted">
                {pricePerSqm}
              </p>
            </div>

            {/* Key Specs Icon Row (Engel & Völkers clean horizontal rule strip) */}
            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-y border-rule py-5 text-sm text-ink">
              <div className="inline-flex items-center gap-2">
                <BedDouble
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <span className="tabular-dossier">
                  {property.rooms}{" "}
                  {property.propertyType === "commercial" ? "Suites" : "Rooms"}
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Bath className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span className="tabular-dossier">
                  {property.bathrooms} Bathrooms
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Maximize2
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <span className="tabular-dossier">
                  {property.usableArea} m² Living area
                </span>
              </div>

              {property.plotArea && (
                <div className="inline-flex items-center gap-2">
                  <Trees className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-dossier">
                    {property.plotArea} m² Plot
                  </span>
                </div>
              )}

              {property.floor && (
                <div className="inline-flex items-center gap-2">
                  <Building2
                    className="h-4 w-4 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <span>{property.floor}</span>
                </div>
              )}

              {property.yearBuilt && (
                <div className="inline-flex items-center gap-2">
                  <Calendar
                    className="h-4 w-4 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <span className="tabular-dossier">
                    Built {property.yearBuilt}
                  </span>
                </div>
              )}
            </div>

            {/* Architectural Description */}
            <section className="mt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                Description
              </h2>
              <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.96rem]">
                {property.fullDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {/* Features & Amenities */}
            <section className="mt-12 border-t border-rule pt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                Features &amp; Amenities
              </h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {property.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2.5 text-sm text-ink-secondary"
                  >
                    <Check
                      className="h-4 w-4 shrink-0 text-accent"
                      strokeWidth={1.75}
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Property Specifications Table */}
            <section className="mt-12 border-t border-rule pt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                Property Details
              </h2>
              <dl className="mt-5 grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:gap-x-10">
                {[
                  { label: "Reference ID", value: property.referenceCode },
                  {
                    label: "Mandate",
                    value:
                      property.transactionType === "sale"
                        ? "For Sale"
                        : "For Rent / Lease",
                  },
                  {
                    label: "Asset Class",
                    value: PROPERTY_TYPE_LABELS[property.propertyType],
                  },
                  { label: "Status", value: STATUS_LABELS[property.status] },
                  { label: "Country", value: country.name },
                  {
                    label: "District",
                    value: `${property.neighborhood}, ${property.city}`,
                  },
                  {
                    label: "Usable Area",
                    value: `${property.usableArea} m²`,
                  },
                  ...(property.plotArea
                    ? [{ label: "Plot Area", value: `${property.plotArea} m²` }]
                    : []),
                  ...(property.floor
                    ? [{ label: "Floor", value: property.floor }]
                    : []),
                  ...(property.yearBuilt
                    ? [{ label: "Year Built", value: String(property.yearBuilt) }]
                    : []),
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-4 py-3.5 text-sm"
                  >
                    <dt className="text-ink-muted">{row.label}</dt>
                    <dd className="tabular-dossier font-medium text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Sticky Regional Advisor Box (Right 4 cols) */}
          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <PropertyAdvisorCard property={property} />
          </div>
        </div>

        {/* Similar Properties in Same Country */}
        {similar.length > 0 && (
          <section className="mt-20 border-t border-rule pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                More properties in {country.shortLabel}
              </h2>
              <Link
                href={`/properties?country=${country.code}`}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                View all {country.shortLabel} listings
              </Link>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {similar.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
