"use client";

import { useRef } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  Calendar,
  Check,
  Maximize2,
  Trees,
} from "lucide-react";
import {
  formatAreaOptions,
  formatPriceEur,
  formatSecondaryPrice,
  formatPricePerSqm,
  getAreaUnit,
  getLocalizedPropertyCopy,
  getSimilarProperties,
  getUsableAreaOptions,
  isOfficeSpace,
  isPerAreaUnitPrice,
  type AdvisorProfile,
  type Property,
} from "@/data/content";
import { PropertyGallery } from "@/components/PropertyGallery";
import { PropertyLocationMap } from "@/components/PropertyLocationMap";
import {
  PropertyAdvisorCard,
  PropertyUtilityActions,
} from "@/components/PropertyAdvisorCard";
import { PropertyCard } from "@/components/PropertyCard";
import { useLocale } from "@/components/PreferencesProvider";
import { gsap, MOTION_MEDIA, useGSAP } from "@/lib/gsap";
import {
  getLocalizedCountryByCode,
  getPropertyBadgeLabel,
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
  const copy = getLocalizedPropertyCopy(property, locale);
  const similar = getSimilarProperties(properties, property);
  const isOffice = isOfficeSpace(property);
  const isLand = property.propertyType === "land";
  const isHotel = property.propertyType === "hotel";
  const perUnitPrice = isPerAreaUnitPrice(property);
  const areaUnit = getAreaUnit(property.country);
  const priceOptions = {
    country: property.country,
    perUnit: perUnitPrice,
  };
  const areaOptions = getUsableAreaOptions(property);
  const hasTrailingSpecs = Boolean(
    property.plotArea || property.floor || property.yearBuilt
  );
  const pricePerUnit =
    perUnitPrice || areaOptions.length > 1
      ? ""
      : formatPricePerSqm(
          property.priceEur,
          property.usableArea,
          property.transactionType,
          locale,
          property.country
        );

  const badgeText = getPropertyBadgeLabel(property, locale, "detail");
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        MOTION_MEDIA,
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion || !containerRef.current) return;

          const tl = gsap.timeline({ defaults: { ease: "power2.out" } });
          const secondaryPlates = containerRef.current.querySelectorAll(
            "[data-gsap='gallery-secondary']"
          );
          if (secondaryPlates.length > 0) {
            tl.from(
              secondaryPlates,
              {
                autoAlpha: 0,
                y: isDesktop ? 10 : 6,
                duration: 0.48,
                stagger: 0.08,
                clearProps: "transform,opacity,visibility",
              },
              0
            );
          }

          const specItems = containerRef.current.querySelectorAll(
            "[data-gsap='spec-item']"
          );
          if (specItems.length > 0) {
            tl.from(
              specItems,
              {
                autoAlpha: 0,
                y: 8,
                duration: 0.42,
                stagger: 0.045,
                clearProps: "transform,opacity,visibility",
              },
              0.08
            );
          }
        },
        containerRef
      );

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <main ref={containerRef} className="flex-1 bg-surface">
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
          videos={property.videos}
          title={copy.title}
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

            <h1 className="mt-4 font-serif text-2xl font-normal leading-[1.14] tracking-[-0.02em] text-ink sm:text-3xl lg:text-[2.15rem]">
              {copy.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-baseline gap-x-6 gap-y-1">
              <p className="tabular-dossier font-serif text-3xl font-normal text-ink">
                {formatPriceEur(property.priceEur, property.transactionType, locale, priceOptions)}
              </p>
              {property.secondaryPrice && (
                <p className="tabular-dossier text-sm text-ink-muted">
                  ≈ {formatSecondaryPrice(property.secondaryPrice, property.transactionType, locale, priceOptions)}
                </p>
              )}
              {pricePerUnit && (
                <p className="tabular-dossier text-xs text-ink-muted">
                  {pricePerUnit}
                </p>
              )}
            </div>

            {/* 2-tier Architectural Specs Strip: crisp tabular value over quiet muted label */}
            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-rule py-5 sm:grid-cols-3 lg:flex lg:flex-wrap lg:gap-x-9 lg:gap-y-5">
              {!isOffice && !isLand && (!isHotel || property.rooms > 0) && (
                <div data-gsap="spec-item" className="flex items-start gap-2.5">
                  <BedDouble
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <dd className="tabular-dossier text-base font-medium leading-tight text-ink">
                      {property.rooms}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">
                      {t.rooms}
                    </dt>
                  </div>
                </div>
              )}

              {!isOffice && !isLand && (!isHotel || property.bathrooms > 0) && (
                <div data-gsap="spec-item" className="flex items-start gap-2.5">
                  <Bath
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <dd className="tabular-dossier text-base font-medium leading-tight text-ink">
                      {property.bathrooms}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">
                      {t.bathrooms}
                    </dt>
                  </div>
                </div>
              )}

              <div
                data-gsap="spec-item"
                className={`flex items-start gap-3 ${
                  isOffice && areaOptions.length > 1
                    ? `col-span-2 sm:col-span-3 lg:col-span-1${
                        hasTrailingSpecs ? " lg:border-r lg:border-rule lg:pr-9" : ""
                      }`
                    : ""
                }`}
              >
                <Maximize2
                  className="mt-[3px] h-4 w-4 shrink-0 text-ink-muted"
                  strokeWidth={1.5}
                />
                <div className="min-w-0">
                  {isOffice && areaOptions.length > 0 ? (
                    <dd className="tabular-dossier flex flex-wrap items-center gap-x-3 gap-y-1 text-base font-medium leading-tight tracking-[-0.01em] text-ink">
                      {areaOptions.map((size, idx) => (
                        <span
                          key={`${size}-${idx}`}
                          className="inline-flex items-baseline gap-x-3"
                        >
                          {idx > 0 && (
                            <span
                              aria-hidden="true"
                              className="h-1 w-1 shrink-0 self-center rounded-full bg-ink-muted/60"
                            />
                          )}
                          <span className="inline-flex items-baseline whitespace-nowrap">
                            <span>{size}</span>
                            <span className="ml-1 text-[0.75rem] font-normal text-ink-muted">
                              {areaUnit}
                            </span>
                          </span>
                        </span>
                      ))}
                    </dd>
                  ) : (
                    <dd className="tabular-dossier text-base font-medium leading-tight text-ink">
                      {property.usableArea}
                      <span className="ml-1 text-xs font-normal text-ink-secondary">
                        {areaUnit}
                      </span>
                    </dd>
                  )}
                  <dt className="mt-1 text-xs text-ink-muted">
                    {isOffice
                      ? areaOptions.length > 0
                        ? t.usableAreaOptions
                        : t.usableAreaSpec
                      : isLand
                        ? t.plotArea
                        : t.livingArea}
                  </dt>
                </div>
              </div>

              {property.plotArea && !isLand && (
                <div data-gsap="spec-item" className="flex items-start gap-2.5">
                  <Trees
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <dd className="tabular-dossier text-base font-medium leading-tight text-ink">
                      {property.plotArea}
                      <span className="ml-1 text-xs font-normal text-ink-secondary">
                        {areaUnit}
                      </span>
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">
                      {t.plotArea}
                    </dt>
                  </div>
                </div>
              )}

              {property.floor && (
                <div data-gsap="spec-item" className="flex items-start gap-2.5">
                  <Building2
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <dd className="text-base font-medium leading-tight text-ink">
                      {property.floor}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">{t.floor}</dt>
                  </div>
                </div>
              )}

              {property.yearBuilt && (
                <div data-gsap="spec-item" className="flex items-start gap-2.5">
                  <Calendar
                    className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted"
                    strokeWidth={1.5}
                  />
                  <div className="min-w-0">
                    <dd className="tabular-dossier text-base font-medium leading-tight text-ink">
                      {property.yearBuilt}
                    </dd>
                    <dt className="mt-1 text-xs text-ink-muted">
                      {t.yearBuilt}
                    </dt>
                  </div>
                </div>
              )}
            </dl>

            <section className="mt-10">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {t.description}
              </h2>
              <div className="mt-4 max-w-[68ch] space-y-4 text-sm leading-relaxed text-ink-secondary sm:text-[0.96rem]">
                {copy.fullDescription.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </section>

            {copy.features.length > 0 && (
              <section className="mt-12 border-t border-rule pt-10">
                <h2 className="font-serif text-2xl font-normal text-ink">
                  {t.featuresAmenities}
                </h2>
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                  {copy.features.map((feature, idx) => (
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
                    label:
                      isOffice && areaOptions.length > 0
                        ? t.usableAreaOptions
                        : isLand
                          ? t.plotArea
                          : t.usableArea,
                    value:
                      isOffice && areaOptions.length > 0
                        ? formatAreaOptions(areaOptions, property.country)
                        : `${(isLand && property.plotArea) || property.usableArea} ${areaUnit}`,
                  },
                  ...(property.plotArea && !isLand
                    ? [{ label: t.plotArea, value: `${property.plotArea} ${areaUnit}` }]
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

            {/* Interactive Location Map */}
            <PropertyLocationMap property={property} />
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-4">
            <PropertyAdvisorCard property={property} advisor={advisor} />
          </div>
        </div>
      </div>

      {/* Similar Properties — rendered strictly when >= 1 matching property exists */}
      {similar.length > 0 && (() => {
        const isOffice = property.propertyType === "commercial";
        const sameCityAndArea =
          property.neighborhood.trim().toLowerCase() ===
          property.city.trim().toLowerCase();
        const locationLabel = sameCityAndArea
          ? property.city
          : locale === "ro"
            ? `${property.neighborhood} și ${property.city}`
            : `${property.neighborhood} & ${property.city}`;
        const similarHref = `/properties?country=${property.country}&transaction=${property.transactionType}${
          isOffice ? "&type=commercial" : isHotel ? "&type=hotel" : ""
        }`;

        return (
          <section
            aria-labelledby="similar-properties-heading"
            className="border-t border-rule bg-canvas py-16 sm:py-20"
          >
            <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
              <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 sm:flex-row sm:items-end">
                <div>
                  <h2
                    id="similar-properties-heading"
                    className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl"
                  >
                    {isOffice ? t.similarOfficeHeading : t.similarHeading}
                  </h2>
                  <p className="mt-2.5 text-sm text-ink-muted">
                    {t.similarSubtitle(
                      isOffice,
                      property.transactionType,
                      locationLabel
                    )}
                  </p>
                </div>

                <Link
                  href={similarHref}
                  className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[2px] border border-rule-strong bg-control px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
                >
                  {t.viewAllSimilar}
                  <ArrowRight
                    className="h-3.5 w-3.5 text-accent"
                    strokeWidth={1.75}
                  />
                </Link>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {similar.map((item) => (
                  <PropertyCard key={item.id} property={item} />
                ))}
              </div>
            </div>
          </section>
        );
      })()}
    </main>
  );
}
