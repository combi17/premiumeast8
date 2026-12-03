"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  COUNTRIES,
  PROPERTIES,
  PROPERTY_TYPE_LABELS,
  getEnclaveCounts,
  type CountryCode,
  type PropertyType,
  type TransactionType,
} from "@/data/mock-data";
import { PropertyCard } from "./PropertyCard";
import { useSavedProperties } from "./SavedPropertiesProvider";

type SortOption = "newest" | "price-asc" | "price-desc" | "area-desc";

export function PropertyCatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { savedIds } = useSavedProperties();

  const [country, setCountry] = useState<CountryCode | "all">(() => {
    const c = searchParams.get("country");
    return c === "romania" || c === "uae" || c === "spain" ? c : "all";
  });
  const [transaction, setTransaction] = useState<TransactionType | "all">(() => {
    const t = searchParams.get("transaction");
    return t === "sale" || t === "rent" ? t : "all";
  });
  const [propertyType, setPropertyType] = useState<PropertyType | "all">(() => {
    const pt = searchParams.get("type");
    return pt === "villa" ||
      pt === "penthouse" ||
      pt === "apartment" ||
      pt === "commercial" ||
      pt === "land"
      ? pt
      : "all";
  });
  const [selectedArea, setSelectedArea] = useState<string>(
    () => searchParams.get("area") ?? ""
  );
  const [query, setQuery] = useState<string>("");
  const [savedOnly, setSavedOnly] = useState<boolean>(
    () => searchParams.get("saved") === "1"
  );

  // Advanced drawer filters
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [minArea, setMinArea] = useState<string>("");
  const [minRooms, setMinRooms] = useState<number>(0);
  const [minBathrooms, setMinBathrooms] = useState<number>(0);
  const [exclusiveOnly, setExclusiveOnly] = useState<boolean>(false);

  // View & UI state
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [drawerMounted, setDrawerMounted] = useState<boolean>(false);
  const [drawerVisible, setDrawerVisible] = useState<boolean>(false);

  function openDrawer() {
    setDrawerMounted(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setDrawerVisible(true));
    });
  }

  function closeDrawer() {
    setDrawerVisible(false);
    setTimeout(() => setDrawerMounted(false), 190);
  }

  // Sync state when navigating via header/footer links with different query params
  useEffect(() => {
    const c = searchParams.get("country");
    setCountry(c === "romania" || c === "uae" || c === "spain" ? c : "all");

    const t = searchParams.get("transaction");
    setTransaction(t === "sale" || t === "rent" ? t : "all");

    const pt = searchParams.get("type");
    setPropertyType(
      pt === "villa" ||
        pt === "penthouse" ||
        pt === "apartment" ||
        pt === "commercial" ||
        pt === "land"
        ? pt
        : "all"
    );

    setSelectedArea(searchParams.get("area") ?? "");
    setSavedOnly(searchParams.get("saved") === "1");
  }, [searchParams]);

  useEffect(() => {
    if (!drawerMounted) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeDrawer();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerMounted]);

  // Base scope for enclave drill-down links (matches country + transaction + type)
  const scopeProperties = useMemo(() => {
    return PROPERTIES.filter((item) => {
      if (country !== "all" && item.country !== country) return false;
      if (transaction !== "all" && item.transactionType !== transaction)
        return false;
      if (propertyType !== "all" && item.propertyType !== propertyType)
        return false;
      if (savedOnly && !savedIds.includes(item.id)) return false;
      return true;
    });
  }, [country, transaction, propertyType, savedOnly, savedIds]);

  const enclaveCounts = useMemo(
    () => getEnclaveCounts(scopeProperties),
    [scopeProperties]
  );

  // Full filtered + sorted listing set
  const filteredProperties = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minP = minPrice ? Number(minPrice) : null;
    const maxP = maxPrice ? Number(maxPrice) : null;
    const minA = minArea ? Number(minArea) : null;

    const list = scopeProperties.filter((item) => {
      if (selectedArea && item.neighborhood !== selectedArea) return false;
      if (q) {
        const haystack = `${item.title} ${item.city} ${item.neighborhood} ${item.referenceCode}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (minP !== null && !Number.isNaN(minP) && item.priceEur < minP)
        return false;
      if (maxP !== null && !Number.isNaN(maxP) && item.priceEur > maxP)
        return false;
      if (minA !== null && !Number.isNaN(minA) && item.usableArea < minA)
        return false;
      if (minRooms > 0 && item.rooms < minRooms) return false;
      if (minBathrooms > 0 && item.bathrooms < minBathrooms) return false;
      if (exclusiveOnly && item.status !== "exclusive") return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return a.priceEur - b.priceEur;
        case "price-desc":
          return b.priceEur - a.priceEur;
        case "area-desc":
          return b.usableArea - a.usableArea;
        case "newest":
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [
    scopeProperties,
    selectedArea,
    query,
    minPrice,
    maxPrice,
    minArea,
    minRooms,
    minBathrooms,
    exclusiveOnly,
    sortBy,
  ]);

  const advancedFilterCount = [
    minPrice !== "",
    maxPrice !== "",
    minArea !== "",
    minRooms > 0,
    minBathrooms > 0,
    exclusiveOnly,
  ].filter(Boolean).length;

  const hasAnyFilter =
    country !== "all" ||
    transaction !== "all" ||
    propertyType !== "all" ||
    selectedArea !== "" ||
    query.trim() !== "" ||
    savedOnly ||
    advancedFilterCount > 0;

  function resetAllFilters() {
    setCountry("all");
    setTransaction("all");
    setPropertyType("all");
    setSelectedArea("");
    setQuery("");
    setSavedOnly(false);
    setMinPrice("");
    setMaxPrice("");
    setMinArea("");
    setMinRooms(0);
    setMinBathrooms(0);
    setExclusiveOnly(false);
    router.replace("/properties", { scroll: false });
  }

  function handleCountryChange(next: CountryCode | "all") {
    setCountry(next);
    setSelectedArea("");
  }

  const activeCountryName =
    country === "all"
      ? null
      : COUNTRIES.find((c) => c.code === country)?.name ?? null;

  const resultsHeading = savedOnly
    ? `Saved properties`
    : propertyType === "commercial"
      ? `Corporate office space${activeCountryName ? ` in ${activeCountryName}` : ""}`
      : transaction === "rent"
        ? `Properties for rent${activeCountryName ? ` in ${activeCountryName}` : ""}`
        : transaction === "sale"
          ? `Properties for sale${activeCountryName ? ` in ${activeCountryName}` : ""}`
          : activeCountryName
            ? `Properties in ${activeCountryName}`
            : `International portfolio`;

  return (
    <main className="flex-1 bg-surface">
      {/* =================================================================
          1. STICKY PURE-WHITE FILTER TOOLBAR (ENGEL & VÖLKERS PATTERN)
      ================================================================== */}
      <div className="sticky top-20 z-30 border-b border-rule bg-surface">
        <div className="mx-auto max-w-[1360px] px-5 py-3.5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Country select */}
            <select
              aria-label="Filter by country"
              value={country}
              onChange={(e) =>
                handleCountryChange(e.target.value as CountryCode | "all")
              }
              className="h-10 rounded-[2px] border border-rule-strong bg-surface px-3 text-sm text-ink transition-colors hover:border-ink focus:border-accent focus:outline-none"
            >
              <option value="all">All Countries</option>
              <option value="romania">Romania</option>
              <option value="uae">UAE — Dubai</option>
              <option value="spain">Spain</option>
            </select>

            {/* Transaction select */}
            <select
              aria-label="Filter by mandate"
              value={transaction}
              onChange={(e) =>
                setTransaction(e.target.value as TransactionType | "all")
              }
              className="h-10 rounded-[2px] border border-rule-strong bg-surface px-3 text-sm text-ink transition-colors hover:border-ink focus:border-accent focus:outline-none"
            >
              <option value="all">Buy &amp; Rent</option>
              <option value="sale">Buy</option>
              <option value="rent">Rent</option>
            </select>

            {/* Location / keyword search input */}
            <div className="relative min-w-[200px] flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="City, enclave, or reference ID"
                aria-label="Search by city, enclave, or reference"
                className="h-10 w-full rounded-[2px] border border-rule-strong bg-surface pl-9 pr-3 text-sm text-ink placeholder:text-ink-muted transition-colors hover:border-ink focus:border-accent focus:outline-none"
              />
            </div>

            {/* Property type select */}
            <select
              aria-label="Filter by property type"
              value={propertyType}
              onChange={(e) => {
                const next = e.target.value as PropertyType | "all";
                setPropertyType(next);
                if (next === "commercial") setTransaction("rent");
              }}
              className="h-10 rounded-[2px] border border-rule-strong bg-surface px-3 text-sm text-ink transition-colors hover:border-ink focus:border-accent focus:outline-none"
            >
              <option value="all">All property types</option>
              <option value="villa">Villa</option>
              <option value="penthouse">Penthouse</option>
              <option value="apartment">Residence</option>
              <option value="commercial">Office Space</option>
            </select>

            {/* Slide-over Filters drawer trigger (clean white outlined button) */}
            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex h-10 items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
            >
              <SlidersHorizontal className="h-4 w-4 text-ink-secondary" strokeWidth={1.6} />
              <span>Filters</span>
              {advancedFilterCount > 0 && (
                <span className="tabular-dossier inline-flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-accent px-1.5 text-[0.68rem] font-semibold text-white">
                  {advancedFilterCount}
                </span>
              )}
            </button>

            {/* Saved toggle */}
            <button
              type="button"
              onClick={() => setSavedOnly((prev) => !prev)}
              aria-pressed={savedOnly}
              className={`inline-flex h-10 items-center gap-2 rounded-[2px] border px-3.5 text-sm font-medium transition-colors ${
                savedOnly
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-rule-strong bg-surface text-ink hover:border-ink"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  savedOnly ? "fill-accent text-accent" : "text-ink-muted"
                }`}
                strokeWidth={1.6}
              />
              <span>Saved</span>
              <span className="tabular-dossier text-xs">({savedIds.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================
          2. RESULTS HEADER, ENCLAVE DRILL-DOWNS & SORT / VIEW BAR
      ================================================================== */}
      <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-8 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h1 className="font-serif text-3xl font-normal tracking-[-0.02em] text-ink sm:text-4xl">
              {resultsHeading}
              <span className="tabular-dossier ml-3 font-sans text-base font-normal text-ink-muted">
                — {filteredProperties.length}{" "}
                {filteredProperties.length === 1 ? "result" : "results"}
              </span>
            </h1>

            {hasAnyFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
              >
                Reset all filters
              </button>
            )}
          </div>

          {/* Active enclave chip if selected enclave isn't in current drill-down list */}
          {selectedArea && (
            <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
              <button
                type="button"
                onClick={() => setSelectedArea("")}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule-strong bg-canvas px-2.5 py-1 text-ink transition-colors hover:border-ink"
              >
                <span>Enclave: {selectedArea}</span>
                <X className="h-3 w-3 text-ink-muted" strokeWidth={1.75} />
              </button>
            </div>
          )}

          {/* Engel & Völkers underlined neighborhood drill-down links */}
          {enclaveCounts.length > 0 && (
            <div
              aria-label="Filter by enclave"
              className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
            >
              {enclaveCounts.map((enclave) => {
                const active = selectedArea === enclave.name;
                return (
                  <button
                    key={enclave.name}
                    type="button"
                    onClick={() =>
                      setSelectedArea((prev) =>
                        prev === enclave.name ? "" : enclave.name
                      )
                    }
                    className={`tabular-dossier underline underline-offset-4 transition-colors ${
                      active
                        ? "font-semibold text-accent decoration-accent"
                        : "text-ink-secondary decoration-rule-strong hover:text-ink hover:decoration-ink"
                    }`}
                  >
                    {enclave.name} ({enclave.count})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Sort left + Grid/List toggle right */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-3.5">
          <div className="flex items-center gap-2.5 text-sm">
            <label htmlFor="sort-select" className="text-xs text-ink-muted">
              Sort by
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent text-sm font-medium text-ink focus:outline-none"
            >
              <option value="newest">Newest first</option>
              <option value="price-asc">Price ascending</option>
              <option value="price-desc">Price descending</option>
              <option value="area-desc">Living area descending</option>
            </select>
          </div>

          <div
            role="group"
            aria-label="Layout view"
            className="inline-flex items-center rounded-[2px] border border-rule bg-canvas p-0.5"
          >
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              aria-pressed={viewMode === "grid"}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "grid"
                  ? "bg-surface text-ink shadow-[0_1px_2px_rgba(20,20,20,0.06)]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.6} />
              Grid
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              aria-pressed={viewMode === "list"}
              className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
                viewMode === "list"
                  ? "bg-surface text-ink shadow-[0_1px_2px_rgba(20,20,20,0.06)]"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              <List className="h-3.5 w-3.5" strokeWidth={1.6} />
              List
            </button>
          </div>
        </div>

        {/* =================================================================
            3. PROPERTY RESULTS GRID / LIST OR EMPTY STATE
        ================================================================== */}
        <div
          key={`${country}-${transaction}-${propertyType}-${selectedArea}-${savedOnly}-${sortBy}-${viewMode}`}
          className="animate-content-swap"
        >
          {filteredProperties.length === 0 ? (
            <div className="mt-10 rounded-[2px] border border-rule bg-canvas p-10 text-center sm:p-14">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {savedOnly
                  ? "No saved properties yet"
                  : "No public listings match these exact criteria"}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
                {savedOnly
                  ? "Select the heart icon on any residence or corporate office suite to shortlist it for comparison."
                  : "Adjust your filters or speak directly with our regional desks—additional off-market residences and office floors are available on private request."}
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="rounded-[2px] border border-rule-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
                >
                  Show All Properties
                </button>
                <Link
                  href="/contact"
                  className="rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
                >
                  Request Private Sourcing
                </Link>
              </div>
            </div>
          ) : viewMode === "list" ? (
            <div className="mt-8 flex flex-col gap-6">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} view="list" />
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => (
                <PropertyCard key={property.id} property={property} view="grid" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          4. SLIDE-OVER FILTERS DRAWER (ENGEL & VÖLKERS STYLE, GALLERY WHITE)
      ================================================================== */}
      {drawerMounted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="filters-drawer-title"
          className={`fixed inset-0 z-50 flex justify-end backdrop-blur-[1px] transition-colors duration-200 ${
            drawerVisible ? "bg-ink/25" : "bg-ink/0"
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            className={`flex h-full w-full max-w-md flex-col border-l border-rule bg-surface shadow-[0_16px_48px_rgba(20,20,20,0.12)] transition-transform motion-reduce:transition-opacity ${
              drawerVisible
                ? "translate-x-0 opacity-100 duration-[260ms] dossier-ease"
                : "translate-x-full opacity-0 duration-[180ms] ease-in motion-reduce:translate-x-0"
            }`}
          >
            <div className="flex items-center justify-between border-b border-rule px-6 py-5">
              <h2
                id="filters-drawer-title"
                className="font-serif text-2xl font-normal text-ink"
              >
                Filters
              </h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close filters"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-rule text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              {/* Mandate */}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Mandate
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "all", label: "All" },
                      { id: "sale", label: "Buy" },
                      { id: "rent", label: "Rent" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTransaction(opt.id)}
                      className={`rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        transaction === opt.id
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-surface text-ink hover:border-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Type */}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Property Type
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "all", label: "All Types" },
                      { id: "villa", label: PROPERTY_TYPE_LABELS.villa },
                      { id: "penthouse", label: PROPERTY_TYPE_LABELS.penthouse },
                      { id: "apartment", label: PROPERTY_TYPE_LABELS.apartment },
                      {
                        id: "commercial",
                        label: PROPERTY_TYPE_LABELS.commercial,
                      },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPropertyType(opt.id)}
                      className={`rounded-[2px] border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        propertyType === opt.id
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-surface text-ink hover:border-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Range (EUR) */}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Price Range (EUR)
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="min-price"
                      className="block text-xs text-ink-muted"
                    >
                      Minimum €
                    </label>
                    <input
                      id="min-price"
                      type="number"
                      min={0}
                      step={50000}
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      placeholder="No min"
                      className="tabular-dossier mt-1.5 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="max-price"
                      className="block text-xs text-ink-muted"
                    >
                      Maximum €
                    </label>
                    <input
                      id="max-price"
                      type="number"
                      min={0}
                      step={50000}
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      placeholder="No max"
                      className="tabular-dossier mt-1.5 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Living Area */}
              <div>
                <label
                  htmlFor="min-area"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-ink"
                >
                  Minimum Living Area (m²)
                </label>
                <input
                  id="min-area"
                  type="number"
                  min={0}
                  step={50}
                  value={minArea}
                  onChange={(e) => setMinArea(e.target.value)}
                  placeholder="e.g. 300"
                  className="tabular-dossier mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                />
              </div>

              {/* Rooms segmented buttons */}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Rooms / Suites
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[0, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMinRooms(n)}
                      className={`tabular-dossier rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        minRooms === n
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-surface text-ink hover:border-ink"
                      }`}
                    >
                      {n === 0 ? "Any" : `${n}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Bathrooms segmented buttons */}
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  Bathrooms
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[0, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMinBathrooms(n)}
                      className={`tabular-dossier rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        minBathrooms === n
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-surface text-ink hover:border-ink"
                      }`}
                    >
                      {n === 0 ? "Any" : `${n}+`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Exclusivity toggle */}
              <label className="flex cursor-pointer items-center gap-3 border-t border-rule pt-5">
                <input
                  type="checkbox"
                  checked={exclusiveOnly}
                  onChange={(e) => setExclusiveOnly(e.target.checked)}
                  className="h-4 w-4 rounded-[2px] border-rule-strong accent-accent"
                />
                <span className="text-sm text-ink">
                  Show Exclusive off-market listings only
                </span>
              </label>
            </div>

            {/* Sticky Drawer Footer — ONE turquoise primary Apply button */}
            <div className="flex items-center justify-between gap-4 border-t border-rule bg-canvas px-6 py-4">
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary hover:text-ink hover:underline"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
              >
                Show {filteredProperties.length}{" "}
                {filteredProperties.length === 1 ? "property" : "properties"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
