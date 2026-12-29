"use client";

import { useEffect, useMemo, useRef } from "react";
import { ArrowUpRight, LocateFixed, Minus, Plus } from "lucide-react";
import type * as maplibregl from "maplibre-gl";
import type { Property, PropertyType } from "@/data/content";
import { getPropertyCoordinates } from "@/lib/geo";
import { getLocalizedCountryByCode, MESSAGES } from "@/lib/i18n";
import { usePreferences } from "./PreferencesProvider";

const MAP_STYLES = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
} as const;

const FALLBACK_MAP_STYLES = {
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
} as const;

function locationIconSvg(propertyType: PropertyType): string {
  if (propertyType === "commercial" || propertyType === "hotel") {
    return `<svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M3 14V2.5h6V14M9 6.5h4V14M1.5 14h13"/><path d="M5.25 5h1.5M5.25 7.5h1.5M5.25 10h1.5M10.75 9h1M10.75 11.25h1"/></svg>`;
  }
  if (propertyType === "land") {
    return `<svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M8 2.25 13.75 8 8 13.75 2.25 8 8 2.25Z"/><path d="M5.5 8 8 5.5 10.5 8 8 10.5 5.5 8Z"/></svg>`;
  }
  return `<svg width="17" height="17" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true"><path d="M2 7.5 8 2.5l6 5"/><path d="M3.75 6.5V13.5h8.5V6.5"/><path d="M6.75 13.5V9.75h2.5v3.75"/></svg>`;
}

export function PropertyLocationMap({ property }: { property: Property }) {
  const { locale, theme } = usePreferences();
  const t = MESSAGES[locale].propertyDetail;
  const catalogT = MESSAGES[locale].catalog;
  const country = getLocalizedCountryByCode(property.country, locale);

  const coords = useMemo(() => getPropertyCoordinates(property), [property]);
  const initialZoom = coords.exact ? 14.5 : 13.2;

  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const prevThemeRef = useRef(theme);

  useEffect(() => {
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let usedFallback = false;

    async function init() {
      if (!containerRef.current || mapRef.current) return;
      const mod = await import("maplibre-gl");
      const lib = mod.Map
        ? mod
        : (mod as unknown as { default: typeof mod }).default;
      if (cancelled || !containerRef.current) return;

      const map = new lib.Map({
        container: containerRef.current,
        style: MAP_STYLES[prevThemeRef.current],
        center: [coords.lng, coords.lat],
        zoom: initialZoom,
        scrollZoom: false,
        attributionControl: { compact: true },
      });

      map.on("load", () => {
        if (!cancelled) map.resize();
      });

      map.on("error", () => {
        if (!usedFallback && !cancelled) {
          usedFallback = true;
          map.setStyle(FALLBACK_MAP_STYLES[prevThemeRef.current]);
        }
      });

      const el = document.createElement("div");
      el.className = "pe-location-marker";
      el.innerHTML = `${
        coords.exact ? "" : '<span class="pe-location-halo"></span>'
      }<span class="pe-location-badge">${locationIconSvg(
        property.propertyType
      )}</span>`;

      const marker = new lib.Marker({ element: el, anchor: "center" })
        .setLngLat([coords.lng, coords.lat])
        .addTo(map);

      observer = new ResizeObserver(() => {
        map.resize();
      });
      observer.observe(containerRef.current);

      mapRef.current = map;
      markerRef.current = marker;
    }

    void init();
    return () => {
      cancelled = true;
      observer?.disconnect();
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [coords.lat, coords.lng, coords.exact, property.propertyType, initialZoom]);

  useEffect(() => {
    if (prevThemeRef.current === theme) return;
    prevThemeRef.current = theme;
    mapRef.current?.setStyle(MAP_STYLES[theme]);
  }, [theme]);

  const googleMapsHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    coords.exact
      ? `${coords.lat},${coords.lng}`
      : `${property.neighborhood}, ${property.city}, ${country.name}`
  )}`;

  return (
    <section
      aria-labelledby="property-location-heading"
      className="mt-12 border-t border-rule pt-10"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="property-location-heading"
            className="font-serif text-2xl font-normal text-ink"
          >
            {t.locationHeading}
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {property.neighborhood}, {property.city} · {country.name}
          </p>
        </div>

        <a
          href={googleMapsHref}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule-strong bg-control px-3.5 py-2 text-xs font-medium text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
        >
          <span>{t.openInMaps}</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.65} />
        </a>
      </div>

      <div className="relative mt-5 h-[340px] w-full overflow-hidden rounded-[2px] border border-rule bg-canvas sm:h-[400px]">
        <div ref={containerRef} className="h-full w-full" />

        {/* Architectural map controls */}
        <div className="absolute right-3.5 top-3.5 z-10 flex flex-col gap-1.5">
          <div className="flex flex-col overflow-hidden rounded-[2px] border border-rule-strong bg-overlay/96 shadow-[0_6px_18px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))] backdrop-blur-sm">
            <button
              type="button"
              onClick={() => mapRef.current?.zoomIn({ duration: 240 })}
              aria-label={catalogT.zoomIn}
              className="inline-flex h-9 w-9 items-center justify-center border-b border-rule text-ink transition-colors hover:bg-hover hover:text-accent"
            >
              <Plus className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => mapRef.current?.zoomOut({ duration: 240 })}
              aria-label={catalogT.zoomOut}
              className="inline-flex h-9 w-9 items-center justify-center text-ink transition-colors hover:bg-hover hover:text-accent"
            >
              <Minus className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              mapRef.current?.flyTo({
                center: [coords.lng, coords.lat],
                zoom: initialZoom,
                duration: 500,
              })
            }
            aria-label={t.recenterMap}
            title={t.recenterMap}
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-rule-strong bg-overlay/96 text-ink shadow-[0_6px_18px_rgb(var(--shade)_/_calc(0.08*var(--shade-k)))] backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
          >
            <LocateFixed className="h-3.5 w-3.5" strokeWidth={1.6} />
          </button>
        </div>
      </div>

      {!coords.exact && (
        <p className="mt-3 text-xs text-ink-muted">
          {t.approximateLocationNote}
        </p>
      )}
    </section>
  );
}
