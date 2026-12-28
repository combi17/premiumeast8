export type CountryCode = "romania" | "uae" | "spain";
export type TransactionType = "sale" | "rent";
export type PropertyType =
  | "apartment"
  | "villa"
  | "penthouse"
  | "land"
  | "commercial"
  | "hotel";
export type PropertyStatus = "available" | "exclusive" | "reserved";
export type AreaUnit = "sqft" | "m²";
export type PriceBasis = "total" | "per_unit";

export const SQFT_PER_SQM = 10.7639104;

export interface CountryInfo {
  code: CountryCode;
  slug: "romania" | "uae" | "spain";
  name: string;
  shortLabel: string;
  regionLabel: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  shortDescription: string;
  fullDescription: string[];
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  popularAreas: string[];
}

export type SecondaryCurrency = "AED" | "RON";

export interface SecondaryPrice {
  currency: SecondaryCurrency;
  amount: number;
}

export interface Property {
  id: string;
  referenceCode: string;
  slug: string;
  title: string;
  titleRo?: string;
  country: CountryCode;
  city: string;
  neighborhood: string;
  transactionType: TransactionType;
  propertyType: PropertyType;
  status: PropertyStatus;
  priceEur: number;
  priceBasis?: PriceBasis;
  secondaryPrice?: SecondaryPrice;
  usableArea: number;
  variableSize?: boolean;
  usableAreaOptions?: number[];
  plotArea?: number;
  rooms: number;
  bathrooms: number;
  floor?: string;
  yearBuilt?: number;
  latitude?: number;
  longitude?: number;
  featured: boolean;
  description: string;
  descriptionRo?: string;
  fullDescription: string[];
  fullDescriptionRo?: string[];
  features: string[];
  featuresRo?: string[];
  images: string[];
  videos?: string[];
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  titleRo?: string;
  excerpt: string;
  excerptRo?: string;
  pullQuote: string;
  pullQuoteRo?: string;
  content: string[];
  contentRo?: string[];
  category: "Romania" | "Dubai & UAE" | "Spain" | "Investment Guides";
  relatedCountry?: CountryCode;
  coverImage: string;
  coverAlt: string;
  readingTimeMinutes: number;
  author: string;
  publishedAt: string;
}

export const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  villa: "Villa",
  penthouse: "Penthouse",
  apartment: "Residence",
  commercial: "Office Space",
  hotel: "Hotel",
  land: "Prime Land",
};

export const STATUS_LABELS: Record<PropertyStatus, string> = {
  exclusive: "Exclusive",
  available: "Available",
  reserved: "Reserved",
};

export const COUNTRIES: CountryInfo[] = [
  {
    code: "romania",
    slug: "romania",
    name: "Romania",
    shortLabel: "Romania",
    regionLabel: "Central & Eastern Europe",
    tagline:
      "Architectural heritage residences, parkland penthouses, and Grade-A corporate offices in Bucharest and Brașov.",
    heroImage: "/images/corridor-romania.jpg",
    heroAlt:
      "Contemporary glass penthouse terrace overlooking Herăstrău Park and residential villas in northern Bucharest",
    shortDescription:
      "Primăverii, Herăstrău, Floreasca, Cotroceni & Brașov — European Union legal certainty with prime CEE residential equity and executive office floors.",
    fullDescription: [
      "Northern Bucharest pairs rare interwar architectural heritage in Primăverii and Cotroceni with low-density contemporary residences bordering Herăstrău Park and the Floreasca business corridor.",
      "For private buyers, capital allocators, and corporate tenants expanding regional headquarters, Romania delivers European Union title clarity, compelling prime entry values, and resilient Grade-A office absorption.",
    ],
    highlights: [
      {
        label: "Prime Rental Yields",
        value: "5.8–7.2%",
        detail: "Northern Bucharest residences & Class-A corporate floors",
      },
      {
        label: "Flagship Enclaves",
        value: "5 Districts",
        detail: "Primăverii, Herăstrău, Floreasca, Cotroceni & Brașov",
      },
      {
        label: "Corporate Leasing",
        value: "LEED Grade-A",
        detail: "Turnkey full-plate offices for regional headquarters",
      },
      {
        label: "Ownership Framework",
        value: "EU Title",
        detail: "Straightforward freehold acquisition for EU & international buyers",
      },
    ],
    popularAreas: [
      "Primăverii",
      "Herăstrău",
      "Floreasca",
      "Cotroceni",
      "Brașov",
    ],
  },
  {
    code: "uae",
    slug: "uae",
    name: "UAE — Dubai",
    shortLabel: "UAE · Dubai",
    regionLabel: "Middle East",
    tagline:
      "Freehold waterfront villas, Downtown sky penthouses, and DIFC executive suites with zero personal income tax.",
    heroImage: "/images/corridor-uae.jpg",
    heroAlt:
      "Contemporary beachfront villa on Palm Jumeirah Dubai overlooking calm water and the Marina skyline",
    shortDescription:
      "Palm Jumeirah, Downtown Dubai, Dubai Hills Estate, Dubai Marina & DIFC — tax-free ownership, Golden Visa eligibility, and vetted net rental yields.",
    fullDescription: [
      "Dubai remains a premier corridor for international capital preservation and net income yield, uniting private-beachfront estates on Palm Jumeirah with boutique sky residences in Downtown and landscaped villas in Dubai Hills Estate.",
      "Our UAE desk filters out high-volume launches to concentrate strictly on low-supply waterfront plots, turnkey branded residences, and institutional-grade DIFC commercial leases.",
    ],
    highlights: [
      {
        label: "Personal Tax Regime",
        value: "0%",
        detail: "No personal income or capital gains tax on residential ownership",
      },
      {
        label: "UAE Golden Visa",
        value: "10-Year",
        detail: "Long-term residency eligibility above AED 2M (~€500,000)",
      },
      {
        label: "Vetted Net Yields",
        value: "6–9%",
        detail: "Selected waterfront, Downtown, and executive rental inventory",
      },
      {
        label: "Currency Transparency",
        value: "EUR & AED",
        detail: "Dual-currency valuation and escrow-protected DLD transfers",
      },
    ],
    popularAreas: [
      "Palm Jumeirah",
      "Downtown Dubai",
      "Dubai Hills Estate",
      "Dubai Marina",
      "DIFC",
    ],
  },
  {
    code: "spain",
    slug: "spain",
    name: "Spain",
    shortLabel: "Spain",
    regionLabel: "Western Europe · Mediterranean",
    tagline:
      "Sunlit Mediterranean villas in Marbella and Mallorca alongside grand neoclassical residences in Madrid Salamanca.",
    heroImage: "/images/corridor-spain.jpg",
    heroAlt:
      "White limestone contemporary villa in Marbella Golden Mile with infinity pool and Mediterranean sea view",
    shortDescription:
      "Marbella Golden Mile, Benahavís, Madrid Salamanca & Mallorca — year-round Mediterranean living, deep international resale liquidity, and full NIE concierge.",
    fullDescription: [
      "From gated limestone estates overlooking Marbella's Golden Mile and Benahavís to sun-filled corner residences along Madrid's Calle Serrano and quiet coastal retreats in Mallorca, Spain blends enduring lifestyle quality with deep international liquidity.",
      "Every acquisition is coordinated end-to-end with local legal counsel, NIE registration, banking setup, and private in-person architectural viewings.",
    ],
    highlights: [
      {
        label: "Flagship Enclaves",
        value: "4 Corridors",
        detail: "Marbella Golden Mile, Benahavís, Madrid Salamanca & Mallorca",
      },
      {
        label: "Acquisition Concierge",
        value: "Full NIE",
        detail: "Coordinated tax number, legal title review & notary support",
      },
      {
        label: "Resale Liquidity",
        value: "Deep Demand",
        detail: "Sustained European and international private buyer depth",
      },
      {
        label: "Climate & Lifestyle",
        value: "320+ Days",
        detail: "Year-round coastal living with direct European air connectivity",
      },
    ],
    popularAreas: [
      "Marbella Golden Mile",
      "Benahavís",
      "Madrid Salamanca",
      "Mallorca",
    ],
  },
];

export interface AdvisorProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  whatsapp: string;
  office: string;
  photo: string;
  bio: string;
  linkedin: string;
  facebook: string;
}

export const DEFAULT_ADVISOR: AdvisorProfile = {
  name: "Elena Miu",
  role: "Real Estate Advisor",
  email: "",
  phone: "",
  whatsapp: "",
  office: "",
  photo: "",
  bio: "",
  linkedin: "",
  facebook: "",
};

export type AdminProperty = Property & { published: boolean };
export type AdminArticle = BlogPost & { published: boolean };
export const INQUIRY_STATUSES = ["new", "contacted", "archived"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export function getPropertyHref(slug: string) {
  return `/properties/${slug}`;
}

export function getArticleHref(slug: string) {
  return `/news/${slug}`;
}

export function getCountryBySlug(slug: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

function normalizeAreaName(value: string): string {
  return value
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .trim();
}

/** Offices, hotels and homes are only compared with their own kind. */
function getPropertyGroup({ propertyType }: Pick<Property, "propertyType">) {
  return propertyType === "commercial" || propertyType === "hotel" ? propertyType : "residential";
}

export function getSimilarProperties(
  properties: Property[],
  property: Property,
  limit = 3
): Property[] {
  const targetNeighborhood = normalizeAreaName(property.neighborhood);
  const targetCity = normalizeAreaName(property.city);
  const targetPrice = getTotalPrices(property)[0];

  const matches = properties.filter((candidate) => {
    if (candidate.id === property.id) return false;
    if (candidate.country !== property.country) return false;
    if (candidate.transactionType !== property.transactionType) return false;
    if (getPropertyGroup(candidate) !== getPropertyGroup(property)) return false;

    const candNeighborhood = normalizeAreaName(candidate.neighborhood);
    const candCity = normalizeAreaName(candidate.city);
    const sameNeighborhood = Boolean(targetNeighborhood && candNeighborhood === targetNeighborhood);
    const sameCity = Boolean(targetCity && candCity === targetCity);
    return sameNeighborhood || sameCity;
  });

  return matches
    .toSorted((a, b) => {
      const aSameArea = normalizeAreaName(a.neighborhood) === targetNeighborhood ? 1 : 0;
      const bSameArea = normalizeAreaName(b.neighborhood) === targetNeighborhood ? 1 : 0;
      if (aSameArea !== bSameArea) return bSameArea - aSameArea;
      return (
        Math.abs(getTotalPrices(a)[0] - targetPrice) -
        Math.abs(getTotalPrices(b)[0] - targetPrice)
      );
    })
    .slice(0, limit);
}

export function getRelatedBlogPosts(
  articles: BlogPost[],
  post: BlogPost,
  limit = 2,
): BlogPost[] {
  const sameCategory = articles.filter(
    (p) => p.id !== post.id && p.category === post.category
  );
  const others = articles.filter(
    (p) => p.id !== post.id && p.category !== post.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getEnclaveCounts(
  properties: Property[]
): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const prop of properties) {
    counts.set(prop.neighborhood, (counts.get(prop.neighborhood) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** Spain offers homes and hotels for sale: no rentals and no offices. */
export function isSaleOnlyCountry(country: CountryCode | "all"): boolean {
  return country === "spain";
}

export function getAreaUnit(country: CountryCode): AreaUnit {
  return country === "uae" ? "sqft" : "m²";
}

export function toSquareMeters(area: number, country: CountryCode): number {
  return country === "uae" ? area / SQFT_PER_SQM : area;
}

export function isOfficeSpace(
  property: Pick<Property, "propertyType">
): boolean {
  return property.propertyType === "commercial";
}

export function isPerSqmMonthlyRate(
  property: Pick<Property, "propertyType" | "transactionType">
): boolean {
  return property.propertyType === "commercial" && property.transactionType === "rent";
}

export function isPerAreaUnitPrice(
  property: Pick<Property, "propertyType" | "transactionType" | "priceBasis">
): boolean {
  if (isPerSqmMonthlyRate(property)) return true;
  return property.priceBasis === "per_unit";
}

export function getUsableAreaOptions(
  property: Pick<Property, "propertyType" | "variableSize" | "usableAreaOptions">
): number[] {
  if (
    property.propertyType !== "commercial" ||
    !property.variableSize ||
    !Array.isArray(property.usableAreaOptions)
  ) {
    return [];
  }
  return property.usableAreaOptions
    .filter((size) => typeof size === "number" && Number.isFinite(size) && size > 0)
    .toSorted((a, b) => b - a);
}

export function getMaxUsableArea(
  property: Pick<Property, "propertyType" | "variableSize" | "usableAreaOptions" | "usableArea">
): number {
  const options = getUsableAreaOptions(property);
  return options.length > 0 ? Math.max(...options) : property.usableArea;
}

/**
 * Total EUR prices of a listing, lowest first, for filtering and sorting.
 * Per-area prices are multiplied by the usable area, giving one total per area
 * option for variable-size offices. Rent totals are monthly.
 */
export function getTotalPrices(
  property: Pick<
    Property,
    | "propertyType"
    | "transactionType"
    | "priceEur"
    | "priceBasis"
    | "usableArea"
    | "variableSize"
    | "usableAreaOptions"
  >
): number[] {
  if (!isPerAreaUnitPrice(property)) return [property.priceEur];
  const options = getUsableAreaOptions(property);
  const areas = options.length > 0 ? options : [property.usableArea];
  return areas
    .map((area) => property.priceEur * area)
    .toSorted((a, b) => a - b);
}

export function formatAreaOptions(
  options: number[],
  country: CountryCode = "romania"
): string {
  const unit = getAreaUnit(country);
  return options
    .toSorted((a, b) => b - a)
    .map((size) => `${size} ${unit}`)
    .join(" · ");
}

/** Blank Romanian fields fall back to English. */
export function getLocalizedArticle(post: BlogPost, locale: "en" | "ro"): BlogPost {
  if (locale !== "ro") return post;
  const translated = Boolean(post.contentRo?.length);
  return {
    ...post,
    title: post.titleRo || post.title,
    excerpt: post.excerptRo || post.excerpt,
    content: translated ? post.contentRo! : post.content,
    // An English quote does not belong inside a Romanian body.
    pullQuote: post.pullQuoteRo || (translated ? "" : post.pullQuote),
  };
}

export function getLocalizedPropertyCopy(
  property: Pick<
    Property,
    | "title"
    | "titleRo"
    | "description"
    | "descriptionRo"
    | "fullDescription"
    | "fullDescriptionRo"
    | "features"
    | "featuresRo"
  >,
  locale: "en" | "ro"
) {
  if (locale !== "ro") {
    return {
      title: property.title,
      description: property.description,
      fullDescription: property.fullDescription.length
        ? property.fullDescription
        : [property.description],
      features: property.features,
    };
  }

  const roDescription = property.descriptionRo?.trim() || "";
  const roFullDescription =
    property.fullDescriptionRo?.map((p) => p.trim()).filter(Boolean) ?? [];
  const roFeatures =
    property.featuresRo?.map((f) => f.trim()).filter(Boolean) ?? [];

  return {
    title: property.titleRo?.trim() || property.title,
    description: roDescription || property.description,
    fullDescription: roFullDescription.length
      ? roFullDescription
      : roDescription
        ? [roDescription]
        : property.fullDescription.length
          ? property.fullDescription
          : [property.description],
    features: roFeatures.length ? roFeatures : property.features,
  };
}

export interface PriceFormatOptions {
  country?: CountryCode;
  perUnit?: boolean;
}

export function formatPriceEur(
  amount: number,
  transactionType: TransactionType,
  locale: "en" | "ro" = "en",
  options: boolean | PriceFormatOptions = {}
): string {
  const perUnit = typeof options === "boolean" ? options : (options.perUnit ?? false);
  const country = typeof options === "boolean" ? "romania" : (options.country ?? "romania");
  const unit = getAreaUnit(country);

  if (perUnit && transactionType === "rent") {
    const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    }).format(amount);
    const suffix = locale === "ro" ? `/ ${unit} / lună` : `/ ${unit} / mo`;
    return `${formatted} ${suffix}`;
  }

  if (perUnit) {
    const hasDecimals = Math.abs(amount - Math.round(amount)) > 1e-6;
    const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-IE", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: hasDecimals ? 1 : 0,
      maximumFractionDigits: hasDecimals ? 2 : 0,
    }).format(amount);
    return `${formatted} / ${unit}`;
  }

  const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
  const perMonth = locale === "ro" ? "/ lună" : "/ mo";
  return transactionType === "rent" ? `${formatted} ${perMonth}` : formatted;
}

export function formatSecondaryPrice(
  secondary: SecondaryPrice,
  transactionType?: TransactionType,
  locale: "en" | "ro" = "en",
  options: boolean | PriceFormatOptions = {}
): string {
  const perUnit = typeof options === "boolean" ? options : (options.perUnit ?? false);
  const defaultCountry: CountryCode = secondary.currency === "AED" ? "uae" : "romania";
  const country = typeof options === "boolean" ? defaultCountry : (options.country ?? defaultCountry);
  const unit = getAreaUnit(country);
  const isPerUnitRent = perUnit && transactionType === "rent";

  const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-US", {
    minimumFractionDigits: isPerUnitRent ? 1 : 0,
    maximumFractionDigits: isPerUnitRent ? 1 : 0,
  }).format(secondary.amount);
  const base =
    secondary.currency === "RON" && locale === "ro"
      ? `${formatted} RON`
      : `${secondary.currency} ${formatted}`;

  if (isPerUnitRent) {
    const suffix = locale === "ro" ? `/ ${unit} / lună` : `/ ${unit} / mo`;
    return `${base} ${suffix}`;
  }
  if (perUnit) {
    return `${base} / ${unit}`;
  }
  const perMonth = locale === "ro" ? "/ lună" : "/ mo";
  return transactionType === "rent" ? `${base} ${perMonth}` : base;
}

export function formatPricePerSqm(
  priceEur: number,
  usableArea: number,
  transactionType: TransactionType,
  locale: "en" | "ro" = "en",
  country: CountryCode = "romania"
): string {
  if (!usableArea) return "";
  const unit = getAreaUnit(country);
  const perUnit = Math.round(priceEur / usableArea);
  const formatted = new Intl.NumberFormat(locale === "ro" ? "ro-RO" : "en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(perUnit);
  if (locale === "ro") {
    return transactionType === "rent"
      ? `${formatted} / ${unit} / lună`
      : `${formatted} / ${unit}`;
  }
  return transactionType === "rent"
    ? `${formatted} / ${unit} / mo`
    : `${formatted} / ${unit}`;
}

export function formatDate(isoDate: string, locale: "en" | "ro" = "en"): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate;
  return new Intl.DateTimeFormat(locale === "ro" ? "ro-RO" : "en-GB", {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}
