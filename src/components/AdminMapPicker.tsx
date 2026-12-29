"use client";

import { useEffect, useRef, useState } from "react";
import { LocateFixed, MapPin, X } from "lucide-react";
import type { CountryCode } from "@/data/content";
import { lookupPlaceCoordinates } from "@/lib/geo";
import { usePreferences } from "./PreferencesProvider";
import type * as maplibregl from "maplibre-gl";

const STYLE_URLS = {
  light: "https://tiles.openfreemap.org/styles/positron",
  dark: "https://tiles.openfreemap.org/styles/dark",
} as const;

const FALLBACK_STYLE_URLS = {
  light: "https://basemaps.cartocdn.com/gl/positron-gl-style/style.json",
  dark: "https://basemaps.cartocdn.com/gl/dark-matter-gl-style/style.json",
} as const;

interface AdminMapPickerProps {
  country: CountryCode;
  city: string;
  neighborhood: string;
  latitude?: number;
  longitude?: number;
  onChange: (coords: { latitude?: number; longitude?: number }) => void;
}

export function AdminMapPicker({
  country,
  city,
  neighborhood,
  latitude,
  longitude,
  onChange,
}: AdminMapPickerProps) {
  const { theme } = usePreferences();
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const markerRef = useRef<maplibregl.Marker | null>(null);
  const libRef = useRef<typeof maplibregl | null>(null);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  const [latInput, setLatInput] = useState(latitude !== undefined ? String(latitude) : "");
  const [lngInput, setLngInput] = useState(longitude !== undefined ? String(longitude) : "");

  useEffect(() => {
    setLatInput(latitude !== undefined ? String(latitude) : "");
    setLngInput(longitude !== undefined ? String(longitude) : "");
  }, [latitude, longitude]);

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

      const fallback = lookupPlaceCoordinates(country, city, neighborhood);
      const initialCenter: [number, number] =
        typeof longitude === "number" && typeof latitude === "number"
          ? [longitude, latitude]
          : [fallback.lng, fallback.lat];

      const map = new lib.Map({
        container: containerRef.current,
        style: STYLE_URLS[prevTheme.current],
        center: initialCenter,
        zoom: typeof latitude === "number" ? 14 : 12,
        attributionControl: { compact: true },
      });

      map.on("load", () => {
        if (!cancelled) map.resize();
      });

      map.on("error", () => {
        if (!usedFallback && !cancelled) {
          usedFallback = true;
          map.setStyle(FALLBACK_STYLE_URLS[prevTheme.current]);
        }
      });

      map.on("click", (event) => {
        const nextLat = Number(event.lngLat.lat.toFixed(6));
        const nextLng = Number(event.lngLat.lng.toFixed(6));
        onChangeRef.current({ latitude: nextLat, longitude: nextLng });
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
      markerRef.current?.remove();
      markerRef.current = null;
      mapRef.current?.remove();
      mapRef.current = null;
    };
    // Mount once; theme & marker updates are synced in dedicated effects
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync map style with theme
  const prevTheme = useRef(theme);
  useEffect(() => {
    if (prevTheme.current === theme) return;
    prevTheme.current = theme;
    mapRef.current?.setStyle(STYLE_URLS[theme]);
  }, [theme]);

  // Sync draggable marker with coordinates
  useEffect(() => {
    const map = mapRef.current;
    const lib = libRef.current;
    if (!map || !lib) return;

    if (typeof latitude === "number" && typeof longitude === "number") {
      if (!markerRef.current) {
        const el = document.createElement("div");
        el.className = "pe-admin-pin";
        el.innerHTML = `<span class="pe-admin-pin-dot"></span>`;
        const marker = new lib.Marker({ element: el, draggable: true, anchor: "bottom" })
          .setLngLat([longitude, latitude])
          .addTo(map);
        marker.on("dragend", () => {
          const pos = marker.getLngLat();
          onChangeRef.current({
            latitude: Number(pos.lat.toFixed(6)),
            longitude: Number(pos.lng.toFixed(6)),
          });
        });
        markerRef.current = marker;
      } else {
        markerRef.current.setLngLat([longitude, latitude]);
      }
    } else if (markerRef.current) {
      markerRef.current.remove();
      markerRef.current = null;
    }
  }, [latitude, longitude]);

  function centerOnArea() {
    const target = lookupPlaceCoordinates(country, city, neighborhood);
    mapRef.current?.flyTo({
      center: [target.lng, target.lat],
      zoom: neighborhood.trim() ? 13.5 : 11.5,
      duration: 600,
    });
  }

  function handleCoordInput(nextLatStr: string, nextLngStr: string) {
    setLatInput(nextLatStr);
    setLngInput(nextLngStr);
    if (!nextLatStr.trim() && !nextLngStr.trim()) {
      onChange({ latitude: undefined, longitude: undefined });
      return;
    }
    const parsedLat = Number(nextLatStr);
    const parsedLng = Number(nextLngStr);
    if (
      Number.isFinite(parsedLat) &&
      Number.isFinite(parsedLng) &&
      parsedLat >= -90 &&
      parsedLat <= 90 &&
      parsedLng >= -180 &&
      parsedLng <= 180
    ) {
      onChange({ latitude: parsedLat, longitude: parsedLng });
      mapRef.current?.flyTo({ center: [parsedLng, parsedLat], zoom: 14, duration: 450 });
    }
  }

  const hasPin = typeof latitude === "number" && typeof longitude === "number";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-ink">Map pin location (optional)</p>
          <p className="text-xs text-ink-muted">
            Click anywhere on the map to place an exact pin, or leave empty to place automatically by neighborhood.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={centerOnArea}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-rule-strong bg-control px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-ink"
          >
            <LocateFixed className="h-3.5 w-3.5 text-accent" strokeWidth={1.6} />
            Center on area
          </button>
          {hasPin && (
            <button
              type="button"
              onClick={() => onChange({ latitude: undefined, longitude: undefined })}
              className="inline-flex items-center gap-1 rounded-[2px] border border-rule-strong bg-control px-2.5 py-1.5 text-xs font-medium text-ink-secondary transition-colors hover:border-ink hover:text-ink"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.6} />
              Clear pin
            </button>
          )}
        </div>
      </div>

      <div className="relative h-60 w-full overflow-hidden rounded-[2px] border border-rule bg-canvas">
        <div ref={containerRef} className="h-full w-full" />
        {!hasPin && (
          <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-[2px] border border-rule bg-overlay/95 px-2.5 py-1 text-[0.7rem] font-medium text-ink-secondary shadow-sm">
            <MapPin className="h-3 w-3 text-accent" strokeWidth={1.75} />
            Click map to drop exact pin
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <label className="grid gap-1 text-xs font-medium text-ink-muted">
          Latitude (optional)
          <input
            type="number"
            step="any"
            min={-90}
            max={90}
            value={latInput}
            onChange={(e) => handleCoordInput(e.target.value, lngInput)}
            placeholder="e.g. 44.4682"
            className="tabular-dossier w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2 text-base text-ink focus:border-accent sm:text-sm"
          />
        </label>
        <label className="grid gap-1 text-xs font-medium text-ink-muted">
          Longitude (optional)
          <input
            type="number"
            step="any"
            min={-180}
            max={180}
            value={lngInput}
            onChange={(e) => handleCoordInput(latInput, e.target.value)}
            placeholder="e.g. 26.0918"
            className="tabular-dossier w-full rounded-[2px] border border-rule-strong bg-control px-3 py-2 text-base text-ink focus:border-accent sm:text-sm"
          />
        </label>
      </div>
    </div>
  );
}
