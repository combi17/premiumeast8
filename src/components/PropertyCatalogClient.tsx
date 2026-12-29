"use client";

import {
  useState,
  useMemo,
  useEffect,
  useRef,
  useOptimistic,
  startTransition,
} from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Heart,
  LayoutGrid,
  List,
  Map as MapIcon,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  COUNTRIES,
  PROPERTY_TYPE_LABELS,
  getAreaUnit,
  getEnclaveCounts,
  getMaxUsableArea,
  getTotalPrices,
  isSaleOnlyCountry,
  toSquareMeters,
  type AreaUnit,
  type CountryCode,
  type Property,
  type PropertyType,
} from "@/data/content";
import { getPropertyCoordinates } from "@/lib/geo";
import { PropertyCard } from "./PropertyCard";
import { PropertySplitMap, type MapBoundsBox } from "./PropertySplitMap";
import { SelectMenu } from "./SelectMenu";
import { useSavedProperties } from "./SavedPropertiesProvider";
import { useLocale } from "./PreferencesProvider";
import {
  formatResultCount,
  getLocalizedCountries,
  getLocalizedCountryByCode,
  LOCALIZED_PROPERTY_TYPES,
  MESSAGES,
} from "@/lib/i18n";

type SortOption = "newest" | "price-asc" | "price-desc" | "area-desc";
type ViewMode = "grid" | "list" | "split";

const filterKeys = [
  "country",
  "transaction",
  "type",
  "area",
  "q",
  "saved",
  "minPrice",
  "maxPrice",
  "minArea",
  "minRooms",
  "minBathrooms",
  "exclusive",
] as const;
type CatalogParam = (typeof filterKeys)[number] | "sort" | "view";

export function PropertyCatalogClient({ properties }: { properties: Property[] }) {
  const searchParams = useSearchParams();
  const locale = useLocale();
  const t = MESSAGES[locale].catalog;
  const typeLabels = LOCALIZED_PROPERTY_TYPES[locale];
  const countries = getLocalizedCountries(locale);

  const [filterParams, setFilterParams] = useOptimistic(searchParams.toString());
  const params = new URLSearchParams(filterParams);
  const { savedIds: storedIds } = useSavedProperties();
  const savedIds = useMemo(() => {
    const visibleIds = new Set(properties.map(({ id }) => id));
    return storedIds.filter((id) => visibleIds.has(id));
  }, [properties, storedIds]);

  const countryParam = params.get("country");
  const country = COUNTRIES.find((item) => item.code === countryParam)?.code ?? "all";
  const transactionParam = params.get("transaction");
  const saleOnly = isSaleOnlyCountry(country);
  const showHotels = saleOnly || country === "all";
  // Older links can still ask for rentals or offices in a sale-only country.
  const transaction =
    transactionParam === "sale" || (transactionParam === "rent" && !saleOnly) ? transactionParam : "all";
  const typeParam = params.get("type");
  const propertyType =
    typeParam && Object.hasOwn(PROPERTY_TYPE_LABELS, typeParam) && !(saleOnly && typeParam === "commercial")
      ? (typeParam as PropertyType)
      : "all";
  const selectedArea = params.get("area") ?? "";
  const query = params.get("q") ?? "";
  const savedOnly = params.get("saved") === "1";
  const minPrice = params.get("minPrice") ?? "";
  const maxPrice = params.get("maxPrice") ?? "";
  const minArea = params.get("minArea") ?? "";
  const minRooms = Math.max(0, Number(params.get("minRooms")) || 0);
  const minBathrooms = Math.max(0, Number(params.get("minBathrooms")) || 0);
  const exclusiveOnly = params.get("exclusive") === "1";
  const sortParam = params.get("sort");
  const sortBy: SortOption =
    sortParam === "price-asc" || sortParam === "price-desc" || sortParam === "area-desc"
      ? sortParam
      : "newest";
  const viewParam = params.get("view");
  const viewMode: ViewMode =
    viewParam === "list" ? "list" : viewParam === "split" ? "split" : "grid";

  // Split-view interactive state (hover sync, selection sync, map-bounds filter, mobile pane)
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [mapBounds, setMapBounds] = useState<MapBoundsBox | null>(null);
  const [mobileSplitPane, setMobileSplitPane] = useState<"map" | "list">("map");
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  function updateFilters(changes: Partial<Record<CatalogParam, string>>, replace = false) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(changes)) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    if (url.href === window.location.href) return;
    startTransition(() => {
      setFilterParams(url.searchParams.toString());
      if (replace) window.history.replaceState(null, "", url);
      else window.history.pushState(null, "", url);
    });
  }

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

  useEffect(() => {
    if (!drawerMounted) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeDrawer();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerMounted]);

  // Clear map bounds filter if user switches away from split view or changes country/area
  useEffect(() => {
    setMapBounds(null);
    setSelectedPropertyId(null);
  }, [country, selectedArea, viewMode]);

  const scopeProperties = useMemo(() => {
    return properties.filter((item) => {
      if (country !== "all" && item.country !== country) return false;
      if (transaction !== "all" && item.transactionType !== transaction)
        return false;
      if (propertyType !== "all" && item.propertyType !== propertyType)
        return false;
      if (savedOnly && !savedIds.includes(item.id)) return false;
      return true;
    });
  }, [properties, country, transaction, propertyType, savedOnly, savedIds]);

  const enclaveCounts = useMemo(
    () => getEnclaveCounts(scopeProperties),
    [scopeProperties]
  );

  const baseFilteredProperties = useMemo(() => {
    const q = query.trim().toLowerCase();
    const minP = minPrice ? Number(minPrice) : null;
    const maxP = maxPrice ? Number(maxPrice) : null;
    const minA = minArea ? Number(minArea) : null;
    const getComparableArea = (item: Property) =>
      country === "uae"
        ? getMaxUsableArea(item)
        : toSquareMeters(getMaxUsableArea(item), item.country);

    const list = scopeProperties.filter((item) => {
      if (selectedArea && item.neighborhood !== selectedArea) return false;
      if (q) {
        const haystack =
          `${item.title} ${item.titleRo ?? ""} ${item.city} ${item.neighborhood} ${item.referenceCode}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      const fitsBudget = getTotalPrices(item).some(
        (price) =>
          (minP === null || !Number.isFinite(minP) || price >= minP) &&
          (maxP === null || !Number.isFinite(maxP) || price <= maxP)
      );
      if (!fitsBudget) return false;
      if (minA !== null && Number.isFinite(minA) && getComparableArea(item) < minA)
        return false;
      if (minRooms > 0 && item.rooms < minRooms) return false;
      if (minBathrooms > 0 && item.bathrooms < minBathrooms) return false;
      if (exclusiveOnly && item.status !== "exclusive") return false;
      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case "price-asc":
          return getTotalPrices(a)[0] - getTotalPrices(b)[0];
        case "price-desc":
          return getTotalPrices(b).at(-1)! - getTotalPrices(a).at(-1)!;
        case "area-desc":
          return getComparableArea(b) - getComparableArea(a);
        case "newest":
        default:
          return b.createdAt.localeCompare(a.createdAt);
      }
    });
  }, [
    country,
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

  const filteredProperties = useMemo(() => {
    if (viewMode !== "split" || !mapBounds) return baseFilteredProperties;
    return baseFilteredProperties.filter((item) => {
      const { lat, lng } = getPropertyCoordinates(item);
      return (
        lat >= mapBounds.south &&
        lat <= mapBounds.north &&
        lng >= mapBounds.west &&
        lng <= mapBounds.east
      );
    });
  }, [baseFilteredProperties, viewMode, mapBounds]);

  function handlePinSelect(id: string | null) {
    setSelectedPropertyId(id);
    if (!id) return;
    const node = cardRefs.current.get(id);
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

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
    advancedFilterCount > 0 ||
    mapBounds !== null;

  function resetAllFilters() {
    setMapBounds(null);
    setSelectedPropertyId(null);
    updateFilters(Object.fromEntries(filterKeys.map((key) => [key, ""])));
  }

  function handleCountryChange(next: string) {
    setMapBounds(null);
    const saleOnlyNext = isSaleOnlyCountry(next as CountryCode | "all");
    updateFilters({
      country: next === "all" ? "" : next,
      area: "",
      ...(saleOnlyNext && transactionParam === "rent" ? { transaction: "" } : {}),
      ...(typeParam === (saleOnlyNext ? "commercial" : next === "all" ? "" : "hotel") ? { type: "" } : {}),
    });
  }

  function handlePropertyTypeChange(next: string) {
    updateFilters({
      type: next === "all" ? "" : next,
    });
  }

  const filterAreaUnit: AreaUnit = country === "all" ? "m²" : getAreaUnit(country);

  const activeCountryName =
    country === "all" ? null : getLocalizedCountryByCode(country, locale).name;

  const resultsHeading = savedOnly
    ? t.savedHeading
    : propertyType === "commercial"
      ? t.officeHeading(activeCountryName)
      : propertyType === "hotel"
        ? t.hotelHeading(activeCountryName)
        : transaction === "rent"
          ? t.rentHeading(activeCountryName)
          : transaction === "sale"
            ? t.saleHeading(activeCountryName)
            : activeCountryName
              ? t.countryHeading(activeCountryName)
              : t.defaultHeading;

  const viewToggle = (
    <div
      role="group"
      aria-label={t.layoutView}
      className="inline-flex items-center rounded-[2px] border border-rule bg-canvas p-0.5"
    >
      <button
        type="button"
        onClick={() => updateFilters({ view: "" })}
        aria-pressed={viewMode === "grid"}
        className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
          viewMode === "grid"
            ? "bg-overlay text-ink shadow-[0_1px_2px_rgb(var(--shade)_/_calc(0.06*var(--shade-k)))]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.6} />
        {t.grid}
      </button>
      <button
        type="button"
        onClick={() => updateFilters({ view: "list" })}
        aria-pressed={viewMode === "list"}
        className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
          viewMode === "list"
            ? "bg-overlay text-ink shadow-[0_1px_2px_rgb(var(--shade)_/_calc(0.06*var(--shade-k)))]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <List className="h-3.5 w-3.5" strokeWidth={1.6} />
        {t.list}
      </button>
      <button
        type="button"
        onClick={() => updateFilters({ view: "split" })}
        aria-pressed={viewMode === "split"}
        className={`inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-1.5 text-xs font-medium transition-colors ${
          viewMode === "split"
            ? "bg-overlay text-ink shadow-[0_1px_2px_rgb(var(--shade)_/_calc(0.06*var(--shade-k)))]"
            : "text-ink-muted hover:text-ink"
        }`}
      >
        <MapIcon
          className={`h-3.5 w-3.5 ${viewMode === "split" ? "text-accent" : ""}`}
          strokeWidth={1.6}
        />
        {t.split}
      </button>
    </div>
  );

  const resultsHeaderBlock = (
    <>
      <div className="flex flex-col gap-3">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h1
            className={`font-serif font-normal tracking-[-0.02em] text-ink ${
              viewMode === "split" ? "text-2xl sm:text-3xl" : "text-3xl sm:text-4xl"
            }`}
          >
            {resultsHeading}
            <span className="tabular-dossier ml-3 font-sans text-sm font-normal text-ink-muted sm:text-base">
              — {formatResultCount(filteredProperties.length, locale)}
            </span>
          </h1>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {t.resetAllFilters}
            </button>
          )}
        </div>

        {(selectedArea || mapBounds) && (
          <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
            {selectedArea && (
              <button
                type="button"
                onClick={() => updateFilters({ area: "" })}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule-strong bg-canvas px-2.5 py-1 text-ink transition-colors hover:border-ink"
              >
                <span>{t.enclaveChip(selectedArea)}</span>
                <X className="h-3 w-3 text-ink-muted" strokeWidth={1.75} />
              </button>
            )}
            {mapBounds && (
              <button
                type="button"
                onClick={() => setMapBounds(null)}
                className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent bg-accent-soft px-2.5 py-1 text-accent transition-colors hover:border-ink"
              >
                <span>{t.mapAreaActive}</span>
                <X className="h-3 w-3" strokeWidth={1.75} />
              </button>
            )}
          </div>
        )}

        {enclaveCounts.length > 0 && (
          <div
            aria-label={t.filterByEnclave}
            className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm"
          >
            {enclaveCounts.map((enclave) => {
              const active = selectedArea === enclave.name;
              return (
                <button
                  key={enclave.name}
                  type="button"
                  onClick={() =>
                    updateFilters({
                      area: selectedArea === enclave.name ? "" : enclave.name,
                    })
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

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-y border-rule py-3.5">
        <div className="flex items-center gap-2 text-sm">
          <label htmlFor="sort-select" className="text-xs text-ink-muted">
            {t.sortBy}
          </label>
          <SelectMenu
            id="sort-select"
            ariaLabel={t.sortBy}
            variant="inline"
            value={sortBy}
            onChange={(next) =>
              updateFilters({
                sort: next === "newest" ? "" : next,
              })
            }
            options={[
              { value: "newest", label: t.sortNewest },
              { value: "price-asc", label: t.sortPriceAsc },
              { value: "price-desc", label: t.sortPriceDesc },
              { value: "area-desc", label: t.sortAreaDesc },
            ]}
          />
        </div>

        {viewToggle}
      </div>
    </>
  );

  const emptyStateBlock = (
    <div className="mt-8 rounded-[2px] border border-rule bg-canvas p-8 text-center sm:p-12">
      <h2 className="font-serif text-2xl font-normal text-ink">
        {mapBounds
          ? t.emptyMapArea
          : savedOnly
            ? t.emptySavedTitle
            : t.emptyFilteredTitle}
      </h2>
      <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
        {mapBounds
          ? t.emptyMapAreaBody
          : savedOnly
            ? t.emptySavedBody
            : t.emptyFilteredBody}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {mapBounds ? (
          <button
            type="button"
            onClick={() => setMapBounds(null)}
            className="rounded-[2px] border border-rule-strong bg-control px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
          >
            {t.clearMapArea}
          </button>
        ) : (
          <button
            type="button"
            onClick={resetAllFilters}
            className="rounded-[2px] border border-rule-strong bg-control px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
          >
            {t.showAllProperties}
          </button>
        )}
        <Link
          href="/contact"
          className="rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
        >
          {t.requestPrivateSourcing}
        </Link>
      </div>
    </div>
  );

  return (
    <main className="flex-1 bg-surface">
      {/* Sticky Filter Toolbar */}
      <div className="z-30 border-b border-rule bg-surface lg:sticky lg:top-20">
        <div
          className={`mx-auto px-5 py-3.5 sm:px-8 lg:px-10 ${
            viewMode === "split" ? "max-w-[1920px]" : "max-w-[1360px] lg:px-12"
          }`}
        >
          <div className="grid grid-cols-2 items-center gap-2.5 lg:flex lg:flex-wrap">
            <div className="relative col-span-2 lg:order-3 lg:min-w-[180px] lg:flex-1">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => updateFilters({ q: e.target.value }, true)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchAria}
                className="h-11 w-full rounded-[2px] border border-rule-strong bg-control pl-9 pr-3 text-base text-ink placeholder:text-ink-muted transition-colors duration-200 hover:border-accent focus:border-accent focus:outline-none sm:text-sm lg:h-10"
              />
            </div>

            <SelectMenu
              ariaLabel={t.filterByCountry}
              value={country}
              onChange={handleCountryChange}
              className="w-full lg:order-1 lg:w-auto lg:min-w-[144px]"
              triggerClassName="h-11 lg:h-10"
              options={[
                { value: "all", label: t.allCountries },
                ...countries.map((item) => ({ value: item.code, label: item.name })),
              ]}
            />

            <SelectMenu
              ariaLabel={t.filterByMandate}
              value={transaction}
              onChange={(next) =>
                updateFilters({
                  transaction: next === "all" ? "" : next,
                })
              }
              className="w-full lg:order-2 lg:w-auto lg:min-w-[148px]"
              triggerClassName="h-11 lg:h-10"
              options={
                saleOnly
                  ? [{ value: transaction, label: t.buy }]
                  : [
                      { value: "all", label: t.buyAndRent },
                      { value: "sale", label: t.buy },
                      { value: "rent", label: t.rent },
                    ]
              }
            />

            <SelectMenu
              ariaLabel={t.filterByType}
              value={propertyType}
              onChange={handlePropertyTypeChange}
              className="col-span-2 w-full lg:order-4 lg:w-auto lg:min-w-[164px]"
              triggerClassName="h-11 lg:h-10"
              options={[
                { value: "all", label: t.allTypesSelect },
                { value: "villa", label: typeLabels.villa },
                { value: "penthouse", label: typeLabels.penthouse },
                { value: "apartment", label: typeLabels.apartment },
                ...(saleOnly ? [] : [{ value: "commercial", label: typeLabels.commercial }]),
                { value: "land", label: typeLabels.land },
                ...(showHotels ? [{ value: "hotel", label: typeLabels.hotel }] : []),
              ]}
            />

            <button
              type="button"
              onClick={openDrawer}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border border-rule-strong bg-control px-3.5 text-sm font-medium text-ink transition-colors hover:border-ink lg:order-5 lg:h-10 lg:w-auto"
            >
              <SlidersHorizontal
                className="h-4 w-4 text-ink-secondary"
                strokeWidth={1.6}
              />
              <span>{t.filters}</span>
              {advancedFilterCount > 0 && (
                <span className="tabular-dossier inline-flex h-5 min-w-5 items-center justify-center rounded-[2px] bg-accent px-1.5 text-[0.68rem] font-semibold text-white">
                  {advancedFilterCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => updateFilters({ saved: savedOnly ? "" : "1" })}
              aria-pressed={savedOnly}
              className={`inline-flex h-11 w-full items-center justify-center gap-2 rounded-[2px] border px-3.5 text-sm font-medium transition-colors lg:order-6 lg:h-10 lg:w-auto ${
                savedOnly
                  ? "border-accent bg-accent-soft text-accent"
                  : "border-rule-strong bg-control text-ink hover:border-ink"
              }`}
            >
              <Heart
                className={`h-4 w-4 ${
                  savedOnly ? "fill-accent text-accent" : "text-ink-muted"
                }`}
                strokeWidth={1.6}
              />
              <span>{t.saved}</span>
              <span className="tabular-dossier text-xs">({savedIds.length})</span>
            </button>
          </div>
        </div>
      </div>

      {/* =================================================================
          SPLIT VIEW: SIDE-BY-SIDE LISTINGS + LIVE VECTOR MAP
      ================================================================== */}
      {viewMode === "split" ? (
        <section className="mx-auto max-w-[1920px] lg:flex lg:items-start">
          {/* Left: Independently scrollable property feed on desktop */}
          <div
            className={`w-full px-5 pb-12 pt-6 sm:px-8 lg:h-[calc(100dvh-9.25rem)] lg:w-[48%] lg:overflow-y-auto lg:pl-10 lg:pr-6 xl:w-[50%] ${
              mobileSplitPane === "map" ? "pb-6" : ""
            }`}
          >
            {resultsHeaderBlock}

            {/* Mobile Map / List quick switch inside Split mode */}
            <div className="mt-4 flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => setMobileSplitPane("map")}
                aria-pressed={mobileSplitPane === "map"}
                className={`flex-1 rounded-[2px] border py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                  mobileSplitPane === "map"
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-rule-strong bg-control text-ink-secondary"
                }`}
              >
                {t.showMap}
              </button>
              <button
                type="button"
                onClick={() => setMobileSplitPane("list")}
                aria-pressed={mobileSplitPane === "list"}
                className={`flex-1 rounded-[2px] border py-2 text-xs font-semibold tracking-[0.08em] uppercase transition-colors ${
                  mobileSplitPane === "list"
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-rule-strong bg-control text-ink-secondary"
                }`}
              >
                {t.showList} ({filteredProperties.length})
              </button>
            </div>

            <div
              className={
                mobileSplitPane === "map" ? "hidden lg:block" : "block"
              }
            >
              {filteredProperties.length === 0 ? (
                emptyStateBlock
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
                  {filteredProperties.map((property) => {
                    const isSelected = selectedPropertyId === property.id;
                    const isHovered = hoveredPropertyId === property.id;
                    return (
                      <div
                        key={property.id}
                        ref={(node) => {
                          if (node) cardRefs.current.set(property.id, node);
                          else cardRefs.current.delete(property.id);
                        }}
                        onMouseEnter={() => setHoveredPropertyId(property.id)}
                        onMouseLeave={() => setHoveredPropertyId(null)}
                        className={`rounded-[2px] transition-shadow duration-200 ${
                          isSelected
                            ? "ring-2 ring-accent"
                            : isHovered
                              ? "ring-1 ring-rule-strong"
                              : ""
                        }`}
                      >
                        <PropertyCard property={property} view="grid" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right: Sticky interactive vector map pane */}
          <div
            className={`w-full border-t border-rule lg:sticky lg:top-[9.25rem] lg:block lg:h-[calc(100dvh-9.25rem)] lg:w-[52%] lg:border-l lg:border-t-0 xl:w-[50%] ${
              mobileSplitPane === "map"
                ? "block h-[64dvh] min-h-[420px]"
                : "hidden"
            }`}
          >
            <PropertySplitMap
              properties={filteredProperties}
              activeCountry={country}
              hoveredId={hoveredPropertyId}
              selectedId={selectedPropertyId}
              boundsFilterActive={mapBounds !== null}
              onHover={setHoveredPropertyId}
              onSelect={handlePinSelect}
              onSearchBounds={setMapBounds}
            />
          </div>
        </section>
      ) : (
        /* =================================================================
           STANDARD GRID / LIST VIEW
        ================================================================== */
        <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-8 sm:px-8 lg:px-12">
          {resultsHeaderBlock}

          <div
            key={`${country}-${transaction}-${propertyType}-${selectedArea}-${savedOnly}-${sortBy}-${viewMode}`}
            className="animate-content-swap"
          >
            {filteredProperties.length === 0 ? (
              emptyStateBlock
            ) : viewMode === "list" ? (
              <div className="mt-8 flex flex-col gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    view="list"
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    view="grid"
                  />
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Slide-over Filters Drawer */}
      {drawerMounted && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="filters-drawer-title"
          className={`fixed inset-0 z-50 flex justify-end backdrop-blur-[1px] transition-colors duration-200 ${
            drawerVisible ? "bg-scrim" : "bg-transparent"
          }`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDrawer();
          }}
        >
          <div
            className={`flex h-full w-full max-w-md flex-col border-l border-rule bg-overlay shadow-[0_16px_48px_rgb(var(--shade)_/_calc(0.12*var(--shade-k)))] transition-transform motion-reduce:transition-opacity ${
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
                {t.filters}
              </h2>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t.closeFilters}
                className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-rule text-ink-secondary transition-colors hover:border-ink hover:text-ink"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            <div className="flex-1 space-y-7 overflow-y-auto px-6 py-6">
              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.mandate}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {(saleOnly
                    ? [{ id: transaction, label: t.buy }]
                    : ([
                        { id: "all", label: t.all },
                        { id: "sale", label: t.buy },
                        { id: "rent", label: t.rent },
                      ] as const)
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        updateFilters({
                          transaction: opt.id === "all" ? "" : opt.id,
                        })
                      }
                      className={`rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        transaction === opt.id
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-control text-ink hover:border-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.propertyType}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "all", label: t.allTypes },
                      { id: "villa", label: typeLabels.villa },
                      { id: "penthouse", label: typeLabels.penthouse },
                      { id: "apartment", label: typeLabels.apartment },
                      { id: "land", label: typeLabels.land },
                      { id: "commercial", label: typeLabels.commercial },
                      { id: "hotel", label: typeLabels.hotel },
                    ] as const
                  ).filter((opt) => (opt.id !== "commercial" || !saleOnly) && (opt.id !== "hotel" || showHotels)).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handlePropertyTypeChange(opt.id)}
                      className={`rounded-[2px] border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        propertyType === opt.id
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-control text-ink hover:border-ink"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.priceRangeEur}
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="min-price"
                      className="block text-xs text-ink-muted"
                    >
                      {t.minEur}
                    </label>
                    <input
                      id="min-price"
                      type="number"
                      min={0}
                      step={50000}
                      value={minPrice}
                      onChange={(e) =>
                        updateFilters({ minPrice: e.target.value }, true)
                      }
                      placeholder={t.noMin}
                      className="tabular-dossier mt-1.5 w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="max-price"
                      className="block text-xs text-ink-muted"
                    >
                      {t.maxEur}
                    </label>
                    <input
                      id="max-price"
                      type="number"
                      min={0}
                      step={50000}
                      value={maxPrice}
                      onChange={(e) =>
                        updateFilters({ maxPrice: e.target.value }, true)
                      }
                      placeholder={t.noMax}
                      className="tabular-dossier mt-1.5 w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="min-area"
                  className="block text-xs font-semibold tracking-[0.12em] uppercase text-ink"
                >
                  {t.minLivingArea(filterAreaUnit)}
                </label>
                <input
                  id="min-area"
                  type="number"
                  min={0}
                  step={filterAreaUnit === "sqft" ? 100 : 50}
                  value={minArea}
                  onChange={(e) =>
                    updateFilters({ minArea: e.target.value }, true)
                  }
                  placeholder={t.areaPlaceholder(filterAreaUnit)}
                  className="tabular-dossier mt-2 w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                />
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.roomsSuites}
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[0, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() =>
                        updateFilters({ minRooms: n ? String(n) : "" })
                      }
                      className={`tabular-dossier rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        minRooms === n
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-control text-ink hover:border-ink"
                      }`}
                    >
                      {n === 0 ? t.any : `${n}+`}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-ink">
                  {t.bathrooms}
                </p>
                <div className="mt-3 grid grid-cols-5 gap-2">
                  {[0, 3, 4, 5, 6].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() =>
                        updateFilters({ minBathrooms: n ? String(n) : "" })
                      }
                      className={`tabular-dossier rounded-[2px] border py-2 text-xs font-medium transition-colors ${
                        minBathrooms === n
                          ? "border-accent bg-accent-soft text-accent"
                          : "border-rule-strong bg-control text-ink hover:border-ink"
                      }`}
                    >
                      {n === 0 ? t.any : `${n}+`}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center gap-3 border-t border-rule pt-5">
                <input
                  type="checkbox"
                  checked={exclusiveOnly}
                  onChange={(e) =>
                    updateFilters({ exclusive: e.target.checked ? "1" : "" })
                  }
                  className="h-4 w-4 rounded-[2px] border-rule-strong accent-accent"
                />
                <span className="text-sm text-ink">{t.exclusiveOnly}</span>
              </label>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-rule bg-hover px-6 py-4">
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold tracking-[0.1em] uppercase text-ink-secondary hover:text-ink hover:underline"
              >
                {t.reset}
              </button>
              <button
                type="button"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
              >
                {t.showCount(filteredProperties.length)}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
