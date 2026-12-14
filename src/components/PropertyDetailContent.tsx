"use client";

import Link from "next/link";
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
  formatPriceAed,
  formatPriceEur,
  formatPricePerSqm,
  getSimilarProperties,
  type AdvisorProfile,
  type Property,
} from "@/data/content";
import { PropertyGallery } from "@/components/PropertyGallery";
import {
  PropertyAdvisorCard,
  PropertyUtilityActions,
} from "@/components/PropertyAdvisorCard";
import { PropertyCard } from "@/components/PropertyCard";
import { useLocale } from "@/components/PreferencesProvider";
import {
  getLocalizedCountryByCode,
  LOCALIZED_PROPERTY_TYPES,
  LOCALIZED_STATUS_LABELS,
  MESSAGES,
} from "@/lib/i18n";

export function PropertyDetailContent({
  property,
  properties,
  advisor,
}: {
  property: Property;
  properties: Property[];
  advisor: AdvisorProfile;
}) {
  const locale = useLocale();
  const t = MESSAGES[locale].propertyDetail;
  const typeLabels = LOCALIZED_PROPERTY_TYPES[locale];
  const statusLabels = LOCALIZED_STATUS_LABELS[locale];
  const country = getLocalizedCountryByCode(property.country, locale);
  const similar = getSimilarProperties(properties, property);
  const pricePerSqm = formatPricePerSqm(
    property.priceEur,
    property.usableArea,
    property.transactionType,
    locale
  );

  const badgeText =
    property.propertyType === "commercial"
      ? t.corporateOfficeLease
      : property.status === "exclusive"
        ? statusLabels.exclusive
        : null;

  return (
    <main className="flex-1 bg-surface">
      <div className="mx-auto max-w-[1360px] px-5 pb-20 pt-6 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5">
          <Link
            href={`/properties?country=${property.country}`}
            className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
            {t.backToPortfolio(country.shortLabel)}
          </Link>

          <PropertyUtilityActions property={property} />
        </div>

        <PropertyGallery
          images={property.images}
          title={property.title}
          statusLabel={badgeText}
        />

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <nav
              aria-label={t.propertyLocation}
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

            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <p className="tabular-dossier font-serif text-3xl font-normal text-ink">
                {formatPriceEur(property.priceEur, property.transactionType, locale)}
              </p>
              {property.priceAed && (
                <p className="tabular-dossier text-sm text-ink-muted">
                  ≈ {formatPriceAed(property.priceAed, property.transactionType, locale)}
                </p>
              )}
              <p className="tabular-dossier text-xs text-ink-muted">
                {pricePerSqm}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-x-7 gap-y-4 border-y border-rule py-5 text-sm text-ink">
              <div className="inline-flex items-center gap-2">
                <BedDouble
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <span className="tabular-dossier">
                  {property.rooms}{" "}
                  {property.propertyType === "commercial" ? t.suites : t.rooms}
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Bath className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                <span className="tabular-dossier">
                  {property.bathrooms} {t.bathrooms}
                </span>
              </div>

              <div className="inline-flex items-center gap-2">
                <Maximize2
                  className="h-4 w-4 text-ink-muted"
                  strokeWidth={1.5}
                />
                <span className="tabular-dossier">
                  {property.usableArea} m² {t.livingArea}
                </span>
              </div>

              {property.plotArea && (
                <div className="inline-flex items-center gap-2">
                  <Trees className="h-4 w-4 text-ink-muted" strokeWidth={1.5} />
                  <span className="tabular-dossier">
                    {property.plotArea} m² {t.plot}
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
                    {t.built} {property.yearBuilt}
                  </span>
                </div>
              )}
            </div>

            <section className="mt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {t.description}
              </h2>
              <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.96rem]">
                {(property.fullDescription.length
                  ? property.fullDescription
                  : [property.description]
                ).map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {property.features.length > 0 && (
              <section className="mt-12 border-t border-rule pt-10">
                <h2 className="font-serif text-2xl font-normal text-ink">
                  {t.featuresAmenities}
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {property.features.map((feature, idx) => (
                    <li
                      key={`${feature}-${idx}`}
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
            )}

            <section className="mt-12 border-t border-rule pt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {t.propertyDetails}
              </h2>
              <dl className="mt-5 grid grid-cols-1 divide-y divide-rule border-y border-rule sm:grid-cols-2 sm:gap-x-10">
                {[
                  { label: t.referenceId, value: property.referenceCode },
                  {
                    label: t.mandate,
                    value:
                      property.transactionType === "sale"
                        ? t.forSale
                        : t.forRent,
                  },
                  {
                    label: t.assetClass,
                    value: typeLabels[property.propertyType],
                  },
                  { label: t.status, value: statusLabels[property.status] },
                  { label: t.country, value: country.name },
                  {
                    label: t.district,
                    value: `${property.neighborhood}, ${property.city}`,
                  },
                  {
                    label: t.usableArea,
                    value: `${property.usableArea} m²`,
                  },
                  ...(property.plotArea
                    ? [{ label: t.plotArea, value: `${property.plotArea} m²` }]
                    : []),
                  ...(property.floor
                    ? [{ label: t.floor, value: property.floor }]
                    : []),
                  ...(property.yearBuilt
                    ? [{ label: t.yearBuilt, value: String(property.yearBuilt) }]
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

          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <PropertyAdvisorCard property={property} advisor={advisor} />
          </div>
        </div>

        {similar.length > 0 && (
          <section className="mt-20 border-t border-rule pt-14">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-serif text-2xl font-normal text-ink sm:text-3xl">
                {t.morePropertiesIn(country.shortLabel)}
              </h2>
              <Link
                href={`/properties?country=${country.code}`}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                {t.viewAllCountry(country.shortLabel)}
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
