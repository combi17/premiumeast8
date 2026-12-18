import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { CountryCode, SecondaryPrice, TransactionType } from "@/data/content";

export const EXCHANGE_RATES_TAG = "exchange-rates";

/**
 * Conservative +2.5% retail/wire-transfer buffer above interbank spot rates
 * so indicative local-currency equivalents never under-quote buyers.
 */
export const FX_BUFFER_MULTIPLIER = 1.025;

/** Revalidate live FX rates every 12 hours. */
export const FX_REVALIDATE_SECONDS = 12 * 60 * 60;

/** Official Central Bank of the UAE fixed peg (3.6725 AED per 1 USD, unchanged since 1997). */
const USD_TO_AED_PEG = 3.6725;

export interface ExchangeRates {
  /** Buffered EUR -> AED rate (spot * FX_BUFFER_MULTIPLIER). */
  aed: number;
  /** Buffered EUR -> RON rate (spot * FX_BUFFER_MULTIPLIER). */
  ron: number;
}

interface SpotRates {
  aed: number;
  ron: number;
}

const FALLBACK_SPOT_RATES: SpotRates = {
  aed: 3.9613,
  ron: 5.3415,
};

let lastKnownSpotRates: SpotRates | null = null;

function isPlausibleRate(value: unknown, min: number, max: number): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
}

async function fetchJson(url: string): Promise<unknown | null> {
  try {
    const response = await fetch(url, {
      signal: AbortSignal.timeout(5000),
      headers: { Accept: "application/json" },
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}

async function fetchFawazRates(url: string): Promise<SpotRates | null> {
  const data = await fetchJson(url);
  if (!data || typeof data !== "object" || !("eur" in data)) return null;
  const eur = (data as { eur?: Record<string, unknown> }).eur;
  if (!eur || typeof eur !== "object") return null;
  const aed = eur.aed;
  const ron = eur.ron;
  if (!isPlausibleRate(aed, 2, 10) || !isPlausibleRate(ron, 2, 15)) return null;
  return { aed, ron };
}

async function fetchFrankfurterRates(): Promise<SpotRates | null> {
  const data = await fetchJson("https://api.frankfurter.dev/v1/latest?base=EUR&symbols=RON,USD");
  if (!data || typeof data !== "object" || !("rates" in data)) return null;
  const rates = (data as { rates?: Record<string, unknown> }).rates;
  if (!rates || typeof rates !== "object") return null;
  const ron = rates.RON;
  const usd = rates.USD;
  if (!isPlausibleRate(ron, 2, 15) || !isPlausibleRate(usd, 0.5, 3)) return null;
  const aed = usd * USD_TO_AED_PEG;
  if (!isPlausibleRate(aed, 2, 10)) return null;
  return { aed, ron };
}

/**
 * Fetches EUR -> AED and EUR -> RON spot rates from commercial-free public APIs:
 * 1. fawazahmed0/exchange-api via jsDelivr (CC0 1.0 Public Domain, no key, no attribution required)
 * 2. fawazahmed0/exchange-api via Cloudflare Pages mirror (CC0 1.0 Public Domain)
 * 3. Frankfurter / ECB reference rates (MIT open source) + official UAE USD/AED peg
 */
async function fetchLiveSpotRates(): Promise<SpotRates | null> {
  const sources = [
    () => fetchFawazRates("https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/eur.json"),
    () => fetchFawazRates("https://latest.currency-api.pages.dev/v1/currencies/eur.json"),
    () => fetchFrankfurterRates(),
  ];

  for (const load of sources) {
    const spot = await load();
    if (spot) {
      lastKnownSpotRates = spot;
      return spot;
    }
  }
  return null;
}

async function cachedExchangeRates(): Promise<ExchangeRates> {
  "use cache";
  cacheTag(EXCHANGE_RATES_TAG);

  const live = await fetchLiveSpotRates();
  if (live) {
    cacheLife({
      stale: 300,
      revalidate: FX_REVALIDATE_SECONDS,
      expire: FX_REVALIDATE_SECONDS * 2,
    });
    return {
      aed: live.aed * FX_BUFFER_MULTIPLIER,
      ron: live.ron * FX_BUFFER_MULTIPLIER,
    };
  }

  // Upstream temporarily unavailable: retry in 15 minutes instead of caching fallback for 12 hours.
  cacheLife({
    stale: 300,
    revalidate: 15 * 60,
    expire: 60 * 60,
  });
  const fallback = lastKnownSpotRates ?? FALLBACK_SPOT_RATES;
  return {
    aed: fallback.aed * FX_BUFFER_MULTIPLIER,
    ron: fallback.ron * FX_BUFFER_MULTIPLIER,
  };
}

export async function getExchangeRates(): Promise<ExchangeRates> {
  return cachedExchangeRates();
}

function roundIndicativeAmount(
  raw: number,
  options: { perUnit?: boolean; isRent?: boolean } = {}
): number {
  const { perUnit = false, isRent = false } = options;
  if (perUnit && isRent) return Math.round(raw * 10) / 10;
  if (perUnit) {
    if (raw >= 500) return Math.round(raw / 10) * 10;
    if (raw >= 50) return Math.round(raw / 5) * 5;
    return Math.round(raw);
  }
  if (raw >= 100_000) return Math.round(raw / 1000) * 1000;
  if (raw >= 10_000) return Math.round(raw / 100) * 100;
  if (raw >= 500) return Math.round(raw / 50) * 50;
  return Math.round(raw / 10) * 10;
}

export function computeSecondaryPrice(
  priceEur: number,
  country: CountryCode,
  rates: ExchangeRates,
  options: boolean | { perUnit?: boolean; transactionType?: TransactionType } = {}
): SecondaryPrice | undefined {
  if (!Number.isFinite(priceEur) || priceEur <= 0) return undefined;
  const roundOptions =
    typeof options === "boolean"
      ? { perUnit: options, isRent: options }
      : {
          perUnit: options.perUnit ?? false,
          isRent: options.transactionType === "rent",
        };
  if (country === "uae") {
    return {
      currency: "AED",
      amount: roundIndicativeAmount(priceEur * rates.aed, roundOptions),
    };
  }
  if (country === "romania") {
    return {
      currency: "RON",
      amount: roundIndicativeAmount(priceEur * rates.ron, roundOptions),
    };
  }
  return undefined;
}
