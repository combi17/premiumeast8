"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Maximize2,
  Minus,
  Plus,
  Search,
  X,
} from "lucide-react";
import type * as maplibregl from "maplibre-gl";
import {
  formatPriceEur,
  formatSecondaryPrice,
  getLocalizedPropertyCopy,
  getPropertyHref,
  isPerAreaUnitPrice,
  type CountryCode,
  type Property,
  type PropertyType,
} from "@/data/content";
import {
  COUNTRY_VIEWPORTS,
  formatCompactPriceEur,
  getPropertyCoordinates,
} from "@/lib/geo";
import {
  getLocalizedCountries,
  getLocalizedCountryByCode,
  getPropertyBadgeLabel,
  MESSAGES,
} from "@/lib/i18n";
import { usePreferences } from "./PreferencesProvider";
import { useSavedProperties } from "./SavedPropertiesProvider";
import { ContentImage } from "./ContentImage";

const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
} as const;

const FALLBACK_MAP_STYLES = {
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
} as const;

export interface MapBoundsBox {
  north: number;
  south: number;
  east: number;
  west: number;
}

interface PropertySplitMapProps {
  properties: Property[];
  activeCountry: CountryCode | "all";
  hoveredId: string | null;
  selectedId: string | null;
  boundsFilterActive: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string | null) => void;
  onSearchBounds: (bounds: MapBoundsBox | null) => void;
}

/**
 * Crisp custom architectural house / building / land SVG glyph for map pins.
 */
function pinIconSvg(propertyType: PropertyType): string {
  if (propertyType === "commercial" || propertyType === "hotel") {
    return `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3 14V2.5h6V14M9 6.5h4V14M1.5 14h13"/><path d="M5.25 5h1.5M5.25 7.5h1.5M5.25 10h1.5M10.75 9h1M10.75 11.25h1"/></svg>`;
  }
  if (propertyType === "land") {
    return `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M8 2.25 13.75 8 8 13.75 2.25 8 8 2.25Z"/><path d="M5.5 8 8 5.5 10.5 8 8 10.5 5.5 8Z"/></svg>`;
  }
  // Signature architectural gabled residence icon
  return `<svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M2 7.5 8 2.5l6 5"/><path d="M3.75 6.5V13.5h8.5V6.5"/><path d="M6.75 13.5V9.75h2.5v3.75"/></svg>`;
}

export function PropertySplitMap({
  properties,
  activeCountry,
  hoveredId,
  selectedId,
  boundsFilterActive,
  onHover,
  onSelect,
  onSearchBounds,
}: PropertySplitMapProps) {
  const { locale, theme } = usePreferences();
  const { isSaved, toggleSaved } = useSavedProperties();
  const t = MESSAGES[locale].catalog;
  const cardT = MESSAGES[locale].propertyCard;
  const countries = getLocalizedCountries(locale);

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const libRef = useRef<typeof maplibregl | null>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<
    Map<string, { marker: maplibregl.Marker; wrap: HTMLDivElement }>
  >(new Map());
  const programmaticMoveRef = useRef(false);
  const [mapReady, setMapReady] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);

  const onHoverRef = useRef(onHover);
  const onSelectRef = useRef(onSelect);
  onHoverRef.current = onHover;
  onSelectRef.current = onSelect;

  const pinnedProperties = useMemo(
    () =>
      properties.map((property) => ({
        property,
        coords: getPropertyCoordinates(property),
      })),
    [properties]
  );

  const selectedEntry = useMemo(
    () => pinnedProperties.find((item) => item.property.id === selectedId) ?? null,
    [pinnedProperties, selectedId]
  );
  const selectedProperty = selectedEntry?.property ?? null;

  // Initialize MapLibre GL map once
  useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let usedFallback = false;

    async function init() {
      if (!containerRef.current || mapRef.current) return;
      const mod = await import("maplibre-gl");
      const lib = (mod.Map ? mod : (mod as unknown as { default: typeof mod }).default);
      if (cancelled || !containerRef.current) return;
      libRef.current = lib;

      const initial = COUNTRY_VIEWPORTS[activeCountry];
      const map = new lib.Map({
        container: containerRef.current,
        style: MAP_STYLES[prevThemeRef.current],
        center: initial.center,
        zoom: initial.zoom,
        attributionControl: { compact: true },
      });

      map.on("load", () => {
        if (!cancelled) {
          map.resize();
          setMapReady(true);
        }
      });

      map.on("error", () => {
        if (!usedFallback && !cancelled) {
          usedFallback = true;
          map.setStyle(FALLBACK_MAP_STYLES[prevThemeRef.current]);
        }
      });

      map.on("moveend", () => {
        if (programmaticMoveRef.current) {
          programmaticMoveRef.current = false;
          return;
        }
        setHasMoved(true);
      });

      map.on("click", (event) => {
        const target = event.originalEvent.target as HTMLElement | null;
        if (!target?.closest(".pe-map-pin-wrap")) {
          onSelectRef.current(null);
        }
      });

      observer = new ResizeObserver(() => {
        map.resize();
      });
      observer.observe(containerRef.current);

      mapRef.current = map;
    }

    void init();
    return () => {
      cancelled = true;
      observer?.disconnect();
      for (const { marker } of markersRef.current.values()) {
        marker.remove();
      }
      markersRef.current.clear();
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // Mount once; theme, markers, and viewports sync cleanly below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switch vector map style live when Light / Dark theme changes
  const prevThemeRef = useRef(theme);
  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    mapRef.current?.setStyle(MAP_STYLES[theme]);
  }, [theme]);

  // Fit viewport when country filter or listing set changes (unless bounds-filtered by user)
  const fitViewport = () => {
    const map = mapRef.current;
    const lib = libRef.current;
    if (!map || !lib) return;
    programmaticMoveRef.current = true;
    setHasMoved(false);

    if (pinnedProperties.length === 0) {
      const target = COUNTRY_VIEWPORTS[activeCountry];
      map.flyTo({ center: target.center, zoom: target.zoom, duration: 650 });
      return;
    }

    if (pinnedProperties.length === 1) {
      const { lng, lat } = pinnedProperties[0].coords;
      map.flyTo({ center: [lng, lat], zoom: 13.5, duration: 650 });
      return;
    }

    const bounds = new lib.LngLatBounds();
    for (const { coords } of pinnedProperties) {
      bounds.extend([coords.lng, coords.lat]);
    }
    map.fitBounds(bounds, {
      padding: { top: 72, bottom: 96, left: 64, right: 64 },
      maxZoom: 14,
      duration: 650,
    });
  };

  const fitKey = `${activeCountry}:${pinnedProperties.map((p) => p.property.id).join(",")}`;
  const prevFitKeyRef = useRef("");
  useEffect(() => {
    if (!mapReady || boundsFilterActive) return;
    if (prevFitKeyRef.current === fitKey) return;
    prevFitKeyRef.current = fitKey;
    fitViewport();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mapReady, fitKey, boundsFilterActive]);

  // Render & sync architectural house + price pins
  useEffect(() => {
    const map = mapRef.current;
    const lib = libRef.current;
    if (!map || !lib || !mapReady) return;

    for (const { marker } of markersRef.current.values()) {
      marker.remove();
    }
    markersRef.current.clear();

    for (const { property, coords } of pinnedProperties) {
      const wrap = document.createElement("div");
      wrap.className = `pe-map-pin-wrap${
        property.status === "exclusive" ? " is-exclusive" : ""
      }`;
      wrap.dataset.propertyId = property.id;

      const priceOptions = {
        country: property.country,
        perUnit: isPerAreaUnitPrice(property),
      };
      const localizedTitle = getLocalizedPropertyCopy(property, locale).title;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "pe-map-pin";
      button.setAttribute(
        "aria-label",
        `${localizedTitle} — ${formatPriceEur(property.priceEur, property.transactionType, locale, priceOptions)}`
      );

      const iconSpan = document.createElement("span");
      iconSpan.className = "pe-map-pin-icon";
      iconSpan.innerHTML = pinIconSvg(property.propertyType);

      const priceSpan = document.createElement("span");
      priceSpan.textContent = formatCompactPriceEur(
        property.priceEur,
        property.transactionType,
        locale,
        priceOptions
      );

      button.append(iconSpan, priceSpan);

      const anchor = document.createElement("span");
      anchor.className = "pe-map-pin-anchor";
      const ping = document.createElement("span");
      ping.className = "pe-map-pin-ping";
      anchor.appendChild(ping);

      wrap.append(button, anchor);

      wrap.addEventListener("mouseenter", () => onHoverRef.current(property.id));
      wrap.addEventListener("mouseleave", () => onHoverRef.current(null));
      button.addEventListener("click", (event) => {
        event.stopPropagation();
        onSelectRef.current(property.id);
      });

      const marker = new lib.Marker({ element: wrap, anchor: "bottom" })
        .setLngLat([coords.lng, coords.lat])
        .addTo(map);

      markersRef.current.set(property.id, { marker, wrap });
    }
  }, [mapReady, pinnedProperties, locale]);

  // Synchronize hovered & selected pin classes without recreating markers (60fps)
  useEffect(() => {
    for (const [id, { wrap }] of markersRef.current.entries()) {
      wrap.classList.toggle("is-hovered", id === hoveredId);
      wrap.classList.toggle("is-selected", id === selectedId);
    }
  }, [hoveredId, selectedId]);

  // Position the hard-edged Airbnb-style popup directly above the clicked pin (60fps on pan/zoom)
  useEffect(() => {
    const map = mapRef.current;
    const container = containerRef.current;
    if (!map || !container || !selectedEntry) return;

    const { lng, lat } = selectedEntry.coords;

    function updatePopupPosition() {
      const popup = popupRef.current;
      if (!popup || !map || !container) return;

      const mapW = container.clientWidth;
      const mapH = container.clientHeight;
      const popW = popup.offsetWidth || 312;
      const popH = popup.offsetHeight || 290;
      const margin = 12;

      // On narrow mobile screens, dock cleanly along the bottom edge
      if (mapW < 460) {
        popup.style.left = `${margin}px`;
        popup.style.right = `${margin}px`;
        popup.style.bottom = `${margin}px`;
        popup.style.top = "auto";
        popup.style.transform = "none";
        popup.style.opacity = "1";
        return;
      }

      const pt = map.project([lng, lat]);

      // Hide gracefully if pin is panned completely off-screen
      if (pt.x < -60 || pt.x > mapW + 60 || pt.y < -60 || pt.y > mapH + 60) {
        popup.style.opacity = "0";
        popup.style.pointerEvents = "none";
        return;
      }

      popup.style.pointerEvents = "auto";
      popup.style.right = "auto";
      popup.style.bottom = "auto";
      popup.style.left = "0px";
      popup.style.top = "0px";

      // Center horizontally over the pin, clamped gently within map edges
      const rawLeft = pt.x - popW / 2;
      const clampedLeft = Math.max(margin, Math.min(mapW - popW - margin, rawLeft));

      // Place cleanly above the active turquoise price pin (~46px tall); flip below if near top edge
      const aboveTop = pt.y - 46 - popH;
      const belowTop = pt.y + 14;
      const finalTop =
        aboveTop >= margin
          ? aboveTop
          : Math.min(mapH - popH - margin, belowTop);

      popup.style.transform = `translate3d(${Math.round(clampedLeft)}px, ${Math.round(Math.max(margin, finalTop))}px, 0)`;
      popup.style.opacity = "1";
    }

    // Gently pan map on click if the popup wouldn't comfortably fit above the pin
    const mapW = container.clientWidth;
    const mapH = container.clientHeight;
    if (mapW >= 460) {
      const pt = map.project([lng, lat]);
      const neededTop = 345;
      const neededSide = 180;
      let offsetX = 0;
      let offsetY = 0;
      if (pt.y < neededTop) offsetY = neededTop - pt.y;
      else if (pt.y > mapH - 60) offsetY = mapH - 60 - pt.y;
      if (pt.x < neededSide) offsetX = neededSide - pt.x;
      else if (pt.x > mapW - neededSide) offsetX = mapW - neededSide - pt.x;

      if (offsetX !== 0 || offsetY !== 0) {
        programmaticMoveRef.current = true;
        map.panBy([-offsetX, -offsetY], { duration: 360 });
      }
    }

    // Position immediately & keep synced on every map frame
    const rafId = requestAnimationFrame(updatePopupPosition);
    map.on("move", updatePopupPosition);
    map.on("resize", updatePopupPosition);
    return () => {
      cancelAnimationFrame(rafId);
      map.off("move", updatePopupPosition);
      map.off("resize", updatePopupPosition);
    };
  }, [selectedEntry]);

  function applyCurrentBounds() {
    const map = mapRef.current;
    if (!map) return;
    const b = map.getBounds();
    setHasMoved(false);
    onSearchBounds({
      north: b.getNorth(),
      south: b.getSouth(),
      east: b.getEast(),
      west: b.getWest(),
    });
  }

  function clearBoundsFilter() {
    setHasMoved(false);
    onSearchBounds(null);
  }

  function jumpToCountry(code: CountryCode) {
    const map = mapRef.current;
    if (!map) return;
    const target = COUNTRY_VIEWPORTS[code];
    programmaticMoveRef.current = true;
    setHasMoved(false);
    map.flyTo({ center: target.center, zoom: target.zoom, duration: 750 });
  }

  const previewBadge = selectedProperty
    ? getPropertyBadgeLabel(selectedProperty, locale, "card")
    : null;

  return (
    <div className="relative h-full w-full overflow-hidden bg-canvas">
      {/* Vector map canvas */}
      <div ref={containerRef} className="h-full w-full" />

      {/* Top-center Airbnb/Imobiliare "Search this area" pill */}
      {(hasMoved || boundsFilterActive) && (
        <div className="pointer-events-none absolute inset-x-0 top-4 z-20 flex justify-center px-4">
          <div className="pointer-events-auto inline-flex items-center gap-1 rounded-[2px] border border-rule-strong bg-overlay/96 p-1 shadow-[0_8px_24px_rgb(var(--shade)_/_calc(0.12*var(--shade-k)))] backdrop-blur-sm">
            {hasMoved && (
              <button
                type="button"
                onClick={applyCurrentBounds}
                className="inline-flex items-center gap-1.5 rounded-[2px] bg-accent px-3 py-1.5 text-xs font-semibold tracking-[0.06em] uppercase text-white transition-colors hover:bg-accent-hover"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                {t.searchThisArea}
              </button>
            )}
            {boundsFilterActive && (
              <button
                type="button"
                onClick={clearBoundsFilter}
                className="inline-flex items-center gap-1.5 rounded-[2px] px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-hover"
              >
                <span>{t.clearMapArea}</span>
                <X className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.75} />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Top-right bespoke architectural map controls */}
      <div className="absolute right-4 top-4 z-20 flex flex-col gap-1.5">
        <div className="flex flex-col overflow-hidden rounded-[2px] border border-rule-strong bg-overlay/96 shadow-[0_6px_18px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))] backdrop-blur-sm">
          <button
            type="button"
            onClick={() => mapRef.current?.zoomIn({ duration: 240 })}
            aria-label={t.zoomIn}
            className="inline-flex h-9 w-9 items-center justify-center border-b border-rule text-ink transition-colors hover:bg-hover hover:text-accent"
          >
            <Plus className="h-4 w-4" strokeWidth={1.6} />
          </button>
          <button
            type="button"
            onClick={() => mapRef.current?.zoomOut({ duration: 240 })}
            aria-label={t.zoomOut}
            className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-hover hover:text-accent"
          >
            <Minus className="h-4 w-4" strokeWidth={1.6} />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (boundsFilterActive) onSearchBounds(null);
            fitViewport();
          }}
          aria-label={t.fitListings}
          title={t.fitListings}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-rule-strong bg-overlay/96 text-ink shadow-[0_6px_18px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))] backdrop-blur-sm transition-colors hover:border-ink hover:text-accent"
        >
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
        </button>
      </div>

      {/* Bottom-left quick market jump pills when viewing all markets */}
      {!selectedProperty && activeCountry === "all" && (
        <div className="absolute bottom-4 left-4 z-20 flex flex-wrap items-center gap-1.5">
          {countries.map((country) => (
            <button
              key={country.code}
              type="button"
              onClick={() => jumpToCountry(country.code)}
              className="rounded-[2px] border border-rule-strong bg-overlay/95 px-2.5 py-1.5 text-[0.6875rem] font-semibold tracking-[0.08em] uppercase text-ink shadow-[0_4px_12px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))] backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
            >
              {country.shortLabel}
            </button>
          ))}
        </div>
      )}

      {/* Hard-edged architectural preview popup anchored directly above the clicked pin */}
      {selectedProperty && (() => {
        const selectedTitle = getLocalizedPropertyCopy(selectedProperty, locale).title;
        return (
        <div
          ref={popupRef}
          onClick={(e) => e.stopPropagation()}
          style={{ opacity: 0 }}
          className="absolute z-30 w-auto transition-opacity duration-150 sm:w-[312px]"
        >
          <article className="overflow-hidden rounded-[2px] border border-rule-strong bg-overlay shadow-[0_14px_36px_rgb(var(--shade)_/_calc(0.18*var(--shade-k)))]">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-subtle">
              <Link
                href={getPropertyHref(selectedProperty.slug)}
                className="block h-full w-full"
              >
                <ContentImage
                  src={selectedProperty.images[0]}
                  alt={selectedTitle}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              </Link>

              {previewBadge && (
                <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-[2px] border border-rule/80 bg-overlay/95 px-2 py-0.5 text-[0.65rem] font-medium tracking-[0.1em] uppercase text-ink">
                  {previewBadge}
                </span>
              )}

              <div className="absolute right-2.5 top-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => toggleSaved(selectedProperty.id)}
                  aria-label={
                    isSaved(selectedProperty.id)
                      ? cardT.removeFromSaved
                      : cardT.saveProperty
                  }
                  aria-pressed={isSaved(selectedProperty.id)}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-rule/80 bg-overlay/95 text-ink-muted transition-colors hover:border-ink hover:text-ink"
                >
                  <Heart
                    className={`h-3.5 w-3.5 ${
                      isSaved(selectedProperty.id)
                        ? "fill-accent text-accent"
                        : "text-ink-muted"
                    }`}
                    strokeWidth={1.6}
                  />
                </button>
                <button
                  type="button"
                  onClick={() => onSelect(null)}
                  aria-label={t.closePreview}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-rule/80 bg-overlay/95 text-ink transition-colors hover:border-ink"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div className="p-4">
              <p className="truncate text-xs text-ink-muted">
                {selectedProperty.neighborhood}, {selectedProperty.city} ·{" "}
                {getLocalizedCountryByCode(selectedProperty.country, locale).shortLabel}
              </p>
              <h3 className="mt-1 line-clamp-1 font-serif text-lg font-normal text-ink">
                <Link
                  href={getPropertyHref(selectedProperty.slug)}
                  className="transition-colors hover:text-accent"
                >
                  {selectedTitle}
                </Link>
              </h3>

              <div className="mt-3 flex items-end justify-between gap-3 border-t border-rule pt-3">
                <div>
                  <p className="tabular-dossier font-serif text-lg font-normal text-ink">
                    {formatPriceEur(
                      selectedProperty.priceEur,
                      selectedProperty.transactionType,
                      locale,
                      {
                        country: selectedProperty.country,
                        perUnit: isPerAreaUnitPrice(selectedProperty),
                      }
                    )}
                  </p>
                  {selectedProperty.secondaryPrice && (
                    <p className="tabular-dossier text-[0.7rem] text-ink-muted">
                      ≈{" "}
                      {formatSecondaryPrice(
                        selectedProperty.secondaryPrice,
                        selectedProperty.transactionType,
                        locale,
                        {
                          country: selectedProperty.country,
                          perUnit: isPerAreaUnitPrice(selectedProperty),
                        }
                      )}
                    </p>
                  )}
                </div>

                <Link
                  href={getPropertyHref(selectedProperty.slug)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.08em] uppercase text-ink transition-colors hover:text-accent"
                >
                  {cardT.viewDetails}
                  <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                </Link>
              </div>
            </div>
          </article>
        </div>
        );
      })()}
    </div>
  );
}
