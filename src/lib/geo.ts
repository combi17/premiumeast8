import {
  getAreaUnit,
  type CountryCode,
  type PriceFormatOptions,
  type Property,
  type TransactionType,
} from "@/data/content";
import type { Locale } from "@/components/PreferencesProvider";

export interface MapCoordinate {
  lng: number;
  lat: number;
}

export interface MapViewport {
  center: [number, number]; // [lng, lat]
  zoom: number;
}

export const COUNTRY_VIEWPORTS: Record<CountryCode | "all", MapViewport> = {
  all: { center: [24.0, 37.5], zoom: 3.15 },
  romania: { center: [26.096, 44.462], zoom: 11.4 },
  uae: { center: [55.225, 25.145], zoom: 10.6 },
  spain: { center: [-3.9, 38.4], zoom: 5.5 },
};

function normalizePlace(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const KNOWN_PLACES: Record<string, MapCoordinate> = {
  // Romania
  primaverii: { lng: 26.0918, lat: 44.4682 },
  herastrau: { lng: 26.0825, lat: 44.4776 },
  floreasca: { lng: 26.1032, lat: 44.4648 },
  cotroceni: { lng: 26.0668, lat: 44.4328 },
  dorobanti: { lng: 26.0958, lat: 44.4581 },
  aviatorilor: { lng: 26.0869, lat: 44.4609 },
  kiseleff: { lng: 26.0772, lat: 44.4638 },
  pipera: { lng: 26.1268, lat: 44.4961 },
  nordului: { lng: 26.0885, lat: 44.4823 },
  baneasa: { lng: 26.0785, lat: 44.5024 },
  victoriei: { lng: 26.0865, lat: 44.4521 },
  unirii: { lng: 26.1037, lat: 44.4267 },
  bucharest: { lng: 26.0963, lat: 44.4535 },
  bucuresti: { lng: 26.0963, lat: 44.4535 },
  brasov: { lng: 25.5887, lat: 45.6427 },
  "poiana brasov": { lng: 25.5535, lat: 45.5955 },
  "cluj napoca": { lng: 23.5914, lat: 46.7712 },
  cluj: { lng: 23.5914, lat: 46.7712 },
  constanta: { lng: 28.6348, lat: 44.1733 },
  mamaia: { lng: 28.6226, lat: 44.2437 },
  sinaia: { lng: 25.5515, lat: 45.3502 },
  sibiu: { lng: 24.1519, lat: 45.7983 },
  timisoara: { lng: 21.2272, lat: 45.7489 },

  // UAE — Dubai & Emirates
  "palm jumeirah": { lng: 55.1389, lat: 25.1124 },
  "downtown dubai": { lng: 55.2744, lat: 25.1972 },
  downtown: { lng: 55.2744, lat: 25.1972 },
  "dubai hills estate": { lng: 55.2454, lat: 25.1072 },
  "dubai hills": { lng: 55.2454, lat: 25.1072 },
  "dubai marina": { lng: 55.1403, lat: 25.0805 },
  difc: { lng: 55.2797, lat: 25.2119 },
  "business bay": { lng: 55.2665, lat: 25.1852 },
  jumeirah: { lng: 55.2356, lat: 25.2048 },
  "jumeirah bay": { lng: 55.2215, lat: 25.2144 },
  "bluewaters island": { lng: 55.1225, lat: 25.0796 },
  "emirates hills": { lng: 55.1667, lat: 25.0695 },
  "creek harbour": { lng: 55.3446, lat: 25.2046 },
  "dubai creek harbour": { lng: 55.3446, lat: 25.2046 },
  dubai: { lng: 55.2708, lat: 25.2048 },
  "abu dhabi": { lng: 54.3773, lat: 24.4539 },

  // Spain
  "marbella golden mile": { lng: -4.9228, lat: 36.5065 },
  "golden mile": { lng: -4.9228, lat: 36.5065 },
  marbella: { lng: -4.8858, lat: 36.5099 },
  "puerto banus": { lng: -4.9532, lat: 36.4879 },
  "nueva andalucia": { lng: -4.9622, lat: 36.5023 },
  "sierra blanca": { lng: -4.9062, lat: 36.5267 },
  benahavis: { lng: -5.0439, lat: 36.5226 },
  "la zagaleta": { lng: -5.0256, lat: 36.5356 },
  "aloha gardens": { lng: -4.9642, lat: 36.5109 },
  "altos de salamanca": { lng: -4.9248, lat: 36.5107 },
  "altos reales": { lng: -4.9107, lat: 36.5199 },
  artola: { lng: -4.7482, lat: 36.4948 },
  "bahia de casares": { lng: -5.2146, lat: 36.3825 },
  costabella: { lng: -4.807, lat: 36.499 },
  "el herrojo": { lng: -4.995, lat: 36.5135 }, // estimate: not mapped in OpenStreetMap
  "el higueron": { lng: -4.5965, lat: 36.5774 },
  "el olivar": { lng: -4.4894, lat: 36.6534 },
  "el paraiso alto": { lng: -5.0428, lat: 36.4778 },
  "guadalmina alta": { lng: -5.0062, lat: 36.4789 },
  "la cala de mijas": { lng: -4.6807, lat: 36.5044 },
  "la montua": { lng: -4.8876, lat: 36.5287 },
  "la quinta": { lng: -5.002, lat: 36.5185 },
  "las brisas": { lng: -4.968, lat: 36.5054 },
  "los naranjos golf": { lng: -4.9782, lat: 36.5121 },
  "marbella club golf resort": { lng: -5.0532, lat: 36.4949 },
  marbesa: { lng: -4.757, lat: 36.4899 },
  "palo alto": { lng: -4.8611, lat: 36.5403 },
  "paraiso barronal": { lng: -5.0326, lat: 36.4644 },
  selwo: { lng: -5.0764, lat: 36.4748 },
  "valle romano": { lng: -5.194, lat: 36.4235 },
  casares: { lng: -5.273, lat: 36.4445 },
  fuengirola: { lng: -4.6249, lat: 36.5397 },
  mijas: { lng: -4.6373, lat: 36.5959 },
  ojen: { lng: -4.8553, lat: 36.5647 },
  ronda: { lng: -5.1666, lat: 36.7421 },
  estepona: { lng: -5.1462, lat: 36.4276 },
  "madrid salamanca": { lng: -3.6838, lat: 40.4297 },
  salamanca: { lng: -3.6838, lat: 40.4297 },
  chamberi: { lng: -3.7036, lat: 40.4342 },
  "la moraleja": { lng: -3.6435, lat: 40.5117 },
  madrid: { lng: -3.7038, lat: 40.4168 },
  mallorca: { lng: 2.6502, lat: 39.5696 },
  palma: { lng: 2.6502, lat: 39.5696 },
  "son vida": { lng: 2.6004, lat: 39.5919 },
  andratx: { lng: 2.4198, lat: 39.5758 },
  barcelona: { lng: 2.1734, lat: 41.3874 },
  ibiza: { lng: 1.4329, lat: 38.9067 },
  valencia: { lng: -0.3763, lat: 39.4699 },
  malaga: { lng: -4.4214, lat: 36.7213 },
};

function hashSeed(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash);
}

export function lookupPlaceCoordinates(
  country: CountryCode,
  city?: string,
  neighborhood?: string
): MapCoordinate {
  // The most specific name wins: the exact neighborhood, then the longest known
  // place named inside it, and only then the city.
  for (const key of [neighborhood, city].map((name) => normalizePlace(name ?? ""))) {
    if (!key) continue;
    if (KNOWN_PLACES[key]) return KNOWN_PLACES[key];
    const match = Object.keys(KNOWN_PLACES)
      .filter((known) => ` ${key} `.includes(` ${known} `) || ` ${known} `.includes(` ${key} `))
      .sort((a, b) => b.length - a.length)[0];
    if (match) return KNOWN_PLACES[match];
  }

  const [lng, lat] = COUNTRY_VIEWPORTS[country].center;
  return { lng, lat };
}

export function getPropertyCoordinates(
  property: Property
): MapCoordinate & { exact: boolean } {
  if (
    typeof property.latitude === "number" &&
    typeof property.longitude === "number" &&
    Number.isFinite(property.latitude) &&
    Number.isFinite(property.longitude)
  ) {
    return { lat: property.latitude, lng: property.longitude, exact: true };
  }

  const base = lookupPlaceCoordinates(
    property.country,
    property.city,
    property.neighborhood
  );
  // Subtle deterministic spread (~140–240m) so same-enclave listings never overlap
  const seed = hashSeed(property.id || property.slug);
  const angle = ((seed % 360) * Math.PI) / 180;
  const radius = 0.0012 + ((seed >> 8) % 14) * 0.0001;
  return {
    lat: Number((base.lat + Math.sin(angle) * radius).toFixed(5)),
    lng: Number((base.lng + Math.cos(angle) * radius * 1.35).toFixed(5)),
    exact: false,
  };
}

export function formatCompactPriceEur(
  amount: number,
  transactionType: TransactionType,
  locale: Locale = "en",
  options: boolean | PriceFormatOptions = {}
): string {
  const perUnit = typeof options === "boolean" ? options : (options.perUnit ?? false);
  const country = typeof options === "boolean" ? "romania" : (options.country ?? "romania");
  const unit = getAreaUnit(country);

  if (perUnit && transactionType === "rent") {
    const formatted =
      locale === "ro"
        ? amount.toFixed(1).replace(".", ",")
        : amount.toFixed(1);
    return locale === "ro" ? `€${formatted}/${unit}/l` : `€${formatted}/${unit}/mo`;
  }

  let core: string;
  if (amount >= 1_000_000) {
    const millions = amount / 1_000_000;
    const rounded = millions >= 10 ? millions.toFixed(1) : millions.toFixed(2);
    core = `€${rounded.replace(/\.?0+$/, "")}M`;
  } else if (amount >= 10_000) {
    core = `€${Math.round(amount / 1_000)}k`;
  } else if (perUnit && amount >= 1_000) {
    const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", {
      maximumFractionDigits: 0,
    }).format(Math.round(amount));
    core = `€${formatted}`;
  } else if (amount >= 1_000) {
    const thousands = (amount / 1_000).toFixed(1).replace(/\.0$/, "");
    core = `€${thousands}k`;
  } else {
    core = `€${Math.round(amount)}`;
  }

  if (perUnit) {
    return `${core}/${unit}`;
  }

  if (transactionType === "rent") {
    return locale === "ro" ? `${core}/l` : `${core}/mo`;
  }
  return core;
}
