"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { CountryCode, PropertyType } from "@/data/content";
import { useSlidingIndicator } from "./useSlidingIndicator";
import { useLocale } from "./PreferencesProvider";
import { LOCALIZED_PROPERTY_TYPES, MESSAGES } from "@/lib/i18n";

interface CountrySearchBarProps {
  countryCode: CountryCode;
  popularAreas: string[];
}

type SearchTab = "sale" | "rent" | "office";

export function CountrySearchBar({
  countryCode,
  popularAreas,
}: CountrySearchBarProps) {
  const router = useRouter();
  const locale = useLocale();
  const t = MESSAGES[locale].searchBar;
  const typeLabels = LOCALIZED_PROPERTY_TYPES[locale];

  const searchTabs: readonly { id: SearchTab; label: string }[] = [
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
      params.set("transaction", "rent");
      params.set("type", "commercial");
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

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl">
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

      <div className="mt-3 flex flex-col gap-2 rounded-[2px] border border-rule-strong bg-surface p-1.5 transition-colors duration-150 focus-within:border-ink sm:flex-row sm:items-center sm:gap-0">
        <div
          className={`flex-1 ${
            tab !== "office" ? "sm:border-r sm:border-rule" : ""
          }`}
        >
          <label htmlFor="country-area" className="sr-only">
            {t.areaLabel}
          </label>
          <select
            id="country-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-surface px-3 py-2.5 text-base text-ink focus:outline-none sm:text-sm"
          >
            <option value="all">
              {tab === "office" ? t.allBusinessDistricts : t.allEnclaves}
            </option>
            {popularAreas.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {tab !== "office" && (
          <div className="animate-content-swap sm:w-44">
            <label htmlFor="country-type" className="sr-only">
              {t.propertyTypeLabel}
            </label>
            <select
              id="country-type"
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value as PropertyType | "all")
              }
              className="w-full bg-surface px-3 py-2.5 text-base text-ink focus:outline-none sm:text-sm"
            >
              <option value="all">{t.allPropertyTypes}</option>
              <option value="villa">{typeLabels.villa}</option>
              <option value="penthouse">{typeLabels.penthouse}</option>
              <option value="apartment">{typeLabels.apartment}</option>
              <option value="commercial">{typeLabels.commercial}</option>
            </select>
          </div>
        )}

        <button
          type="submit"
          aria-label={t.searchProperties}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors duration-150 hover:bg-accent-hover sm:w-11 sm:px-0"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} />
          <span className="sm:hidden">{t.search}</span>
        </button>
      </div>
    </form>
  );
}
