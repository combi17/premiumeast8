"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { isSaleOnlyCountry, type CountryCode, type PropertyType } from "@/data/content";
import { useSlidingIndicator } from "./useSlidingIndicator";
import { useLocale } from "./PreferencesProvider";
import { SelectMenu } from "./SelectMenu";
import { LOCALIZED_PROPERTY_TYPES, MESSAGES } from "@/lib/i18n";

interface CountrySearchBarProps {
  countryCode: CountryCode;
  popularAreas: string[];
}

type SearchTab = "sale" | "rent" | "office" | "hotel";

export function CountrySearchBar({
  countryCode,
  popularAreas,
}: CountrySearchBarProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = MESSAGES[locale].searchBar;
  const typeLabels = LOCALIZED_PROPERTY_TYPES[locale];

  const saleOnly = isSaleOnlyCountry(countryCode);
  const searchTabs: readonly { id: SearchTab; label: string }[] = saleOnly
    ? [
        { id: "sale", label: t.buy },
        { id: "hotel", label: t.hotels },
      ]
    : [
        { id: "sale", label: t.buy },
        { id: "rent", label: t.rent },
        { id: "office", label: t.officeSpace },
      ];

  const [tab, setTab] = useState<SearchTab>("sale");
  const [area, setArea] = useState<string>("all");
  const [propertyType, setPropertyType] = useState<PropertyType | "all">("all");
  const { containerRef, registerItem, rect, animate } = useSlidingIndicator(
    `${tab}:${locale}`
  );

  function handleTabChange(next: SearchTab) {
    setTab(next);
    if (next === "office") {
      setPropertyType("commercial");
    } else if (propertyType === "commercial") {
      setPropertyType("all");
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set("country", countryCode);
    if (tab === "office") {
      params.set("type", "commercial");
    } else if (tab === "hotel") {
      params.set("type", "hotel");
    } else {
      params.set("transaction", tab);
      if (propertyType !== "all") {
        params.set("type", propertyType);
      }
    }
    if (area !== "all") {
      params.set("area", area);
    }
    router.push(`/properties?${params.toString()}`);
  }

  const areaOptions = [
    {
      value: "all",
      label: tab === "office" ? t.allBusinessDistricts : t.allEnclaves,
    },
    ...popularAreas.map((district) => ({ value: district, label: district })),
  ];

  const propertyTypeOptions = [
    { value: "all", label: t.allPropertyTypes },
    { value: "villa", label: typeLabels.villa },
    { value: "penthouse", label: typeLabels.penthouse },
    { value: "apartment", label: typeLabels.apartment },
    ...(saleOnly ? [] : [{ value: "commercial", label: typeLabels.commercial }]),
  ];

  return (
    <form onSubmit={handleSubmit} className="relative z-20 w-full max-w-xl">
      <div
        ref={containerRef}
        role="tablist"
        aria-label={t.mandateType}
        className="relative flex items-center gap-6 border-b border-rule"
      >
        {searchTabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              ref={registerItem(`${item.id}:${locale}`)}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleTabChange(item.id)}
              className={`inline-flex min-h-11 items-center pb-2.5 pt-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                active ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
            </button>
          );
        })}

        <span
          aria-hidden="true"
          style={{
            transform: `translate3d(${rect.left}px, 0, 0)`,
            width: `${rect.width}px`,
            opacity: rect.visible ? 1 : 0,
          }}
          className={`pointer-events-none absolute bottom-[-1px] left-0 h-[2px] bg-accent ${
            animate
              ? "transition-[transform,width,opacity] duration-[220ms] dossier-ease motion-reduce:transition-[opacity] motion-reduce:duration-150"
              : ""
          }`}
        />
      </div>

      {/* Separated architectural dropdowns + search button: zero overlapping borders or chevrons */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch">
        <div className="min-w-0 flex-1">
          <label htmlFor="country-area" className="sr-only">
            {t.areaLabel}
          </label>
          <SelectMenu
            id="country-area"
            ariaLabel={t.areaLabel}
            value={area}
            onChange={setArea}
            options={areaOptions}
            triggerClassName="h-11"
          />
        </div>

        {tab !== "office" && tab !== "hotel" && (
          <div className="sm:w-[196px] sm:shrink-0">
            <label htmlFor="country-type" className="sr-only">
              {t.propertyTypeLabel}
            </label>
            <SelectMenu
              id="country-type"
              ariaLabel={t.propertyTypeLabel}
              value={propertyType}
              onChange={(next) => setPropertyType(next as PropertyType | "all")}
              options={propertyTypeOptions}
              triggerClassName="h-11"
            />
          </div>
        )}

        <button
          type="submit"
          aria-label={t.searchProperties}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors duration-150 hover:bg-accent-hover sm:w-11 sm:px-0"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} />
          <span className="sm:hidden">{t.search}</span>
        </button>
      </div>
    </form>
  );
}
