"use client";

import { ContentImage as Image } from "./ContentImage";
import Link from "next/link";
import { Heart } from "lucide-react";
import {
  formatAreaOptions,
  formatPriceEur,
  formatSecondaryPrice,
  getAreaUnit,
  getLocalizedPropertyCopy,
  getPropertyHref,
  getUsableAreaOptions,
  isOfficeSpace,
  isPerAreaUnitPrice,
  type Property,
} from "@/data/content";
import { useSavedProperties } from "./SavedPropertiesProvider";
import { useLocale } from "./PreferencesProvider";
import {
  getLocalizedCountryByCode,
  getPropertyBadgeLabel,
  LOCALIZED_PROPERTY_TYPES,
  MESSAGES,
} from "@/lib/i18n";

interface PropertyCardProps {
  property: Property;
  view?: "grid" | "list";
}

export function PropertyCard({ property, view = "grid" }: PropertyCardProps) {
  const { isSaved, toggleSaved } = useSavedProperties();
  const locale = useLocale();
  const t = MESSAGES[locale].propertyCard;
  const typeLabels = LOCALIZED_PROPERTY_TYPES[locale];

  const saved = isSaved(property.id);
  const countryName = getLocalizedCountryByCode(property.country, locale).shortLabel;
  const copy = getLocalizedPropertyCopy(property, locale);
  const isOffice = isOfficeSpace(property);
  const isLand = property.propertyType === "land";
  const areaUnit = getAreaUnit(property.country);
  const priceOptions = {
    country: property.country,
    perUnit: isPerAreaUnitPrice(property),
  };
  const areaOptions = getUsableAreaOptions(property);

  // Hotels can be listed without room or bathroom counts.
  const isHotel = property.propertyType === "hotel";
  const roomsLine = [
    [property.rooms, t.rooms] as const,
    [property.bathrooms, t.baths] as const,
  ]
    .filter(([count]) => !isHotel || count > 0)
    .map(([count, label]) => `${count} ${label} · `)
    .join("");

  const specsLine = isOffice
    ? `${
        areaOptions.length > 0
          ? `${formatAreaOptions(areaOptions, property.country)} — ${t.usableAreaOptions}`
          : `${property.usableArea} ${areaUnit} ${t.usableArea}`
      }${property.plotArea ? ` · ${t.plot} ${property.plotArea} ${areaUnit}` : ""}`
    : isLand
      ? `${t.plot} ${property.plotArea ?? property.usableArea} ${areaUnit}`
      : `${roomsLine}${property.usableArea} ${areaUnit}${
        property.plotArea ? ` · ${t.plot} ${property.plotArea} ${areaUnit}` : ""
      }`;

  const badgeText = getPropertyBadgeLabel(property, locale, "card");

  if (view === "list") {
    return (
      <article className="group grid grid-cols-1 overflow-hidden rounded-[2px] border border-rule bg-surface transition-colors duration-200 hover:border-rule-strong md:grid-cols-12">
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle md:col-span-5 md:aspect-auto md:min-h-[240px]">
          <Link
            href={getPropertyHref(property.slug)}
            className="block h-full w-full"
          >
            <Image
              src={property.images[0]}
              alt={`${copy.title} — ${property.neighborhood}, ${property.city}`}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
            />
          </Link>

          {badgeText && (
            <span className="pointer-events-none absolute left-3 top-3 rounded-[2px] border border-rule/80 bg-surface/95 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.1em] uppercase text-ink">
              {badgeText}
            </span>
          )}

          <button
            type="button"
            onClick={() => toggleSaved(property.id)}
            aria-label={saved ? t.removeFromSaved : t.saveProperty}
            aria-pressed={saved}
            className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule/80 bg-surface/95 text-ink-muted transition-colors hover:border-rule-strong hover:text-ink sm:h-9 sm:w-9"
          >
            <Heart
              className={`h-4 w-4 transition-colors duration-150 ${
                saved
                  ? "animate-heart-pop fill-accent text-accent"
                  : "text-ink-muted"
              }`}
              strokeWidth={1.6}
            />
          </button>
        </div>

        <div className="flex flex-col justify-between p-6 md:col-span-7">
          <div>
            <p className="text-xs text-ink-muted">
              {property.neighborhood}, {property.city}, {countryName} ·{" "}
              {typeLabels[property.propertyType]}
            </p>
            <h3 className="mt-1.5 font-serif text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
              <Link href={getPropertyHref(property.slug)}>{copy.title}</Link>
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted line-clamp-2">
              {copy.description}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-4 border-t border-rule pt-4">
            <div>
              <p className="text-[0.68rem] uppercase tracking-[0.1em] text-ink-muted">
                {property.transactionType === "rent" ? t.monthlyLease : t.price}
              </p>
              <p className="tabular-dossier mt-0.5 font-serif text-2xl font-normal text-ink">
                {formatPriceEur(property.priceEur, property.transactionType, locale, priceOptions)}
              </p>
              {property.secondaryPrice && (
                <p className="tabular-dossier text-xs text-ink-muted">
                  ≈ {formatSecondaryPrice(property.secondaryPrice, property.transactionType, locale, priceOptions)}
                </p>
              )}
            </div>

            <div className="flex flex-col items-end gap-2">
              <p className="tabular-dossier text-xs text-ink-muted">
                {specsLine}
              </p>
              <Link
                href={getPropertyHref(property.slug)}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink underline-offset-4 transition-colors hover:text-accent hover:underline"
              >
                {t.viewDetails}
              </Link>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[2px] border border-rule bg-surface transition-colors duration-200 hover:border-rule-strong">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-subtle">
        <Link
          href={getPropertyHref(property.slug)}
          className="block h-full w-full"
        >
          <Image
            src={property.images[0]}
            alt={`${copy.title} — ${property.neighborhood}, ${property.city}`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
          />
        </Link>

        {badgeText && (
          <span className="pointer-events-none absolute left-3 top-3 rounded-[2px] border border-rule/80 bg-surface/95 px-2.5 py-1 text-[0.68rem] font-medium tracking-[0.1em] uppercase text-ink">
            {badgeText}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleSaved(property.id)}
          aria-label={saved ? t.removeFromSaved : t.saveProperty}
          aria-pressed={saved}
          className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule/80 bg-surface/95 text-ink-muted transition-colors hover:border-rule-strong hover:text-ink sm:h-9 sm:w-9"
        >
          <Heart
            className={`h-4 w-4 transition-colors duration-150 ${
              saved
                ? "animate-heart-pop fill-accent text-accent"
                : "text-ink-muted"
            }`}
            strokeWidth={1.6}
          />
        </button>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="truncate text-xs text-ink-muted">
            {property.neighborhood}, {property.city} · {countryName}
          </p>
          <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
            <Link
              href={getPropertyHref(property.slug)}
              className="line-clamp-1"
            >
              {copy.title}
            </Link>
          </h3>
        </div>

        <div className="mt-4 border-t border-rule pt-3.5">
          <div className="flex items-baseline justify-between gap-2">
            <p className="tabular-dossier font-serif text-xl font-normal text-ink">
              {formatPriceEur(property.priceEur, property.transactionType, locale, priceOptions)}
            </p>
            <span className="text-[0.7rem] uppercase tracking-[0.1em] text-ink-muted">
              {typeLabels[property.propertyType]}
            </span>
          </div>
          {property.secondaryPrice && (
            <p className="tabular-dossier mt-0.5 text-xs text-ink-muted">
              ≈ {formatSecondaryPrice(property.secondaryPrice, property.transactionType, locale, priceOptions)}
            </p>
          )}
          <p className="tabular-dossier mt-2.5 text-xs text-ink-muted">
            {specsLine}
          </p>
        </div>
      </div>
    </article>
  );
}
