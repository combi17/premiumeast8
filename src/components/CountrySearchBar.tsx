"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { CountryCode, PropertyType } from "@/data/mock-data";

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
  const [tab, setTab] = useState<SearchTab>("sale");
  const [area, setArea] = useState<string>("all");
  const [propertyType, setPropertyType] = useState<PropertyType | "all">("all");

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
      {/* Engel & Völkers style minimal tabs with surgical turquoise active underline */}
      <div
        role="tablist"
        aria-label="Mandate type"
        className="flex items-center gap-6 border-b border-rule"
      >
        {(
          [
            { id: "sale", label: "Buy" },
            { id: "rent", label: "Rent" },
            { id: "office", label: "Office Space" },
          ] as const
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handleTabChange(item.id)}
              className={`relative pb-2.5 text-xs font-semibold tracking-[0.12em] uppercase transition-colors ${
                active ? "text-ink" : "text-ink-muted hover:text-ink"
              }`}
            >
              {item.label}
              {active && (
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-accent"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Crisp single-row gallery-white search input bar + ONE turquoise search button */}
      <div className="mt-3 flex flex-col gap-2 rounded-[2px] border border-rule-strong bg-surface p-1.5 sm:flex-row sm:items-center sm:gap-0">
        <div className="flex-1 sm:border-r sm:border-rule">
          <label htmlFor="country-area" className="sr-only">
            Enclave or district
          </label>
          <select
            id="country-area"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full bg-transparent px-3 py-2.5 text-sm text-ink focus:outline-none"
          >
            <option value="all">All enclaves &amp; districts</option>
            {popularAreas.map((district) => (
              <option key={district} value={district}>
                {district}
              </option>
            ))}
          </select>
        </div>

        {tab !== "office" && (
          <div className="sm:w-44">
            <label htmlFor="country-type" className="sr-only">
              Property type
            </label>
            <select
              id="country-type"
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value as PropertyType | "all")
              }
              className="w-full bg-transparent px-3 py-2.5 text-sm text-ink focus:outline-none"
            >
              <option value="all">All property types</option>
              <option value="villa">Villa</option>
              <option value="penthouse">Penthouse</option>
              <option value="apartment">Residence</option>
              <option value="commercial">Office Space</option>
            </select>
          </div>
        )}

        <button
          type="submit"
          aria-label="Search properties"
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-4 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover sm:w-11 sm:px-0"
        >
          <Search className="h-4 w-4" strokeWidth={1.75} />
          <span className="sm:hidden">Search</span>
        </button>
      </div>
    </form>
  );
}
