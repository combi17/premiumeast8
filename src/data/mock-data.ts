export type CountryCode = "romania" | "uae" | "spain";
export type TransactionType = "sale" | "rent";
export type PropertyType =
  | "apartment"
  | "villa"
  | "penthouse"
  | "land"
  | "commercial";
export type PropertyStatus = "available" | "exclusive" | "reserved";

export interface CountryInfo {
  code: CountryCode;
  slug: "romania" | "uae" | "spain";
  name: string;
  shortLabel: string;
  tagline: string;
  heroImage: string;
  heroAlt: string;
  shortDescription: string;
  fullDescription: string[];
  headlineMetric: {
    value: string;
    label: string;
  };
  highlights: {
    label: string;
    value: string;
    detail: string;
  }[];
  popularAreas: string[];
  officeLocation: string;
  leadAdvisor: {
    name: string;
    role: string;
    phone: string;
    email: string;
    avatar: string;
  };
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  country: CountryCode;
  city: string;
  neighborhood: string;
  transactionType: TransactionType;
  propertyType: PropertyType;
  status: PropertyStatus;
  priceEur: number;
  priceAed?: number;
  usableArea: number;
  plotArea?: number;
  rooms: number;
  bathrooms: number;
  floor?: string;
  yearBuilt?: number;
  featured: boolean;
  description: string;
  features: string[];
  images: string[];
  agent: {
    name: string;
    role: string;
    phone: string;
    email: string;
    avatar: string;
  };
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: "Romania" | "Dubai & UAE" | "Spain" | "Investment Guides";
  coverImage: string;
  coverAlt: string;
  readingTimeMinutes: number;
  author: string;
  publishedAt: string;
}

export interface TrustCheckMetric {
  id: string;
  value: string;
  label: string;
  detail: string;
}

export interface ClientTestimonial {
  id: string;
  quote: string;
  attribution: string;
  mandate: string;
  corridor: CountryCode;
  relatedArticleSlug: string;
}

export interface TrustCheckData {
  isDemoPlaceholder: boolean;
  demoNotice: string;
  metrics: TrustCheckMetric[];
  featuredTestimonials: ClientTestimonial[];
}

export const COUNTRIES: CountryInfo[] = [
  {
    code: "romania",
    slug: "romania",
    name: "Romania",
    shortLabel: "Romania",
    tagline: "Architectural heritage residences, parkland penthouses, and Grade-A corporate offices",
    heroImage: "/images/corridor-romania.jpg",
    heroAlt:
      "Contemporary glass penthouse terrace and restored heritage villa rooftops overlooking Herăstrău Park in Bucharest at golden hour",
    shortDescription:
      "Bucharest Primăverii, Herăstrău, Floreasca & Brașov — boutique residential equity and institutional office leases in Central & Eastern Europe.",
    fullDescription: [
      "Northern Bucharest pairs rare interwar architectural heritage in Primăverii and Cotroceni with modern low-density residences edging Herăstrău Park and Floreasca's corporate skyline.",
      "For private buyers and corporate tenants alike, Romania combines European Union legal clarity with compelling prime entry pricing, resilient Class-A office demand, and long-term capital appreciation.",
    ],
    headlineMetric: {
      value: "Est. 5.8–7.2%",
      label: "Indicative prime gross yield",
    },
    highlights: [
      {
        label: "Prime Rental Yields",
        value: "5.8–7.2%",
        detail: "Northern Bucharest residences & Class-A office leases",
      },
      {
        label: "Flagship Districts",
        value: "4 Enclaves",
        detail: "Primăverii, Herăstrău, Floreasca, Cotroceni",
      },
      {
        label: "Corporate Leasing",
        value: "Grade-A",
        detail: "Turnkey executive floors for regional headquarters",
      },
    ],
    popularAreas: ["Primăverii", "Herăstrău", "Floreasca", "Cotroceni", "Brașov"],
    officeLocation: "Bulevardul Aviatorilor, Sector 1, Bucharest",
    leadAdvisor: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania (Demo)",
      phone: "+40 21 555 0140",
      email: "romania@premiumeast.example",
      avatar: "/images/prop-ro-primaverii.jpg",
    },
  },
  {
    code: "uae",
    slug: "uae",
    name: "UAE — Dubai",
    shortLabel: "UAE · Dubai",
    tagline: "Iconic waterfront estates, high-yield off-market inventory, and tax-free ownership",
    heroImage: "/images/corridor-uae.jpg",
    heroAlt:
      "Modern waterfront villa on Palm Jumeirah Dubai at blue hour twilight overlooking calm turquoise water and Marina skyline",
    shortDescription:
      "Palm Jumeirah, Downtown Dubai, Dubai Hills Estate & Dubai Marina — zero personal tax, Golden Visa eligibility, and vetted net rental yields.",
    fullDescription: [
      "Dubai remains the benchmark corridor for global capital preservation and net income yield, uniting freehold beachfront architecture on Palm Jumeirah with trophy sky residences in Downtown.",
      "Our UAE desk filters out mass-market launches to focus strictly on low-supply waterfront plots, turnkey branded penthouses, and vetted high-yield commercial and residential assets.",
    ],
    headlineMetric: {
      value: "0% Tax · 6–9% Net",
      label: "Income tax & prime yield",
    },
    highlights: [
      {
        label: "Personal Tax Regime",
        value: "0%",
        detail: "No personal income or capital gains tax on real estate",
      },
      {
        label: "UAE Golden Visa",
        value: "10-Year",
        detail: "Residency pathway above AED 2M (~€500,000)",
      },
      {
        label: "Net Rental Yields",
        value: "6–9%",
        detail: "Vetted prime waterfront & Downtown inventory",
      },
    ],
    popularAreas: [
      "Palm Jumeirah",
      "Downtown Dubai",
      "Dubai Hills Estate",
      "Dubai Marina",
    ],
    officeLocation: "Gate Village, DIFC, Dubai",
    leadAdvisor: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE (Demo)",
      phone: "+971 4 555 0192",
      email: "dubai@premiumeast.example",
      avatar: "/images/corridor-uae.jpg",
    },
  },
  {
    code: "spain",
    slug: "spain",
    name: "Spain",
    shortLabel: "Spain",
    tagline: "Mediterranean coastal estates, Madrid diplomatic flats, and year-round European liquidity",
    heroImage: "/images/corridor-spain.jpg",
    heroAlt:
      "Contemporary white Mediterranean limestone villa on Marbella Golden Mile with infinity pool overlooking the sea",
    shortDescription:
      "Marbella Golden Mile, Benahavís, Madrid Salamanca & Mallorca — sunlit architectural villas and liquid prime residences with full NIE concierge.",
    fullDescription: [
      "From the secluded hillside estates of Marbella's Golden Mile and Benahavís to the neoclassical boulevards of Madrid's Salamanca district, Spain pairs year-round lifestyle depth with deep international resale liquidity.",
      "Every acquisition or long-term lease is coordinated end-to-end with local legal counsel, NIE registration, and private inspection logistics—in person or via live architectural walkthrough.",
    ],
    headlineMetric: {
      value: "320+ Sun Days",
      label: "Year-round Mediterranean living",
    },
    highlights: [
      {
        label: "Prime Enclaves",
        value: "4 Corridors",
        detail: "Marbella Golden Mile, Benahavís, Salamanca, Mallorca",
      },
      {
        label: "Acquisition Concierge",
        value: "Full NIE",
        detail: "End-to-end legal, banking & residency coordination",
      },
      {
        label: "Market Liquidity",
        value: "High Depth",
        detail: "Consistent Northern European & international buyer demand",
      },
    ],
    popularAreas: [
      "Marbella Golden Mile",
      "Benahavís",
      "Madrid Salamanca",
      "Mallorca",
    ],
    officeLocation: "Milla de Oro, Marbella & Calle Serrano, Madrid",
    leadAdvisor: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain (Demo)",
      phone: "+34 952 555 018",
      email: "spain@premiumeast.example",
      avatar: "/images/corridor-spain.jpg",
    },
  },
];

export const PROPERTIES: Property[] = [
  {
    id: "prop-ro-01",
    slug: "primaverii-restored-heritage-villa",
    title: "Primăverii Restored Heritage Villa",
    country: "romania",
    city: "Bucharest",
    neighborhood: "Primăverii",
    transactionType: "sale",
    propertyType: "villa",
    status: "exclusive",
    priceEur: 3450000,
    usableArea: 620,
    plotArea: 980,
    rooms: 7,
    bathrooms: 6,
    yearBuilt: 1938,
    featured: true,
    description:
      "Privately gated interwar villa on a quiet diplomatic street in Primăverii, restored with honed limestone, geothermal heating, and a mature walled garden.",
    features: [
      "Private walled garden",
      "Restored sandstone facade",
      "Geothermal climate system",
      "Underground 4-car garage",
      "Wine vault & library",
    ],
    images: ["/images/prop-ro-primaverii.jpg", "/images/corridor-romania.jpg"],
    agent: {
      name: "Andrei Ionescu",
      role: "Senior Private Advisor (Demo)",
      phone: "+40 21 555 0140",
      email: "romania@premiumeast.example",
      avatar: "/images/prop-ro-primaverii.jpg",
    },
    createdAt: "2026-11-12",
  },
  {
    id: "prop-ro-02",
    slug: "floreasca-park-executive-office-floor",
    title: "Floreasca Park Executive Office Floor",
    country: "romania",
    city: "Bucharest",
    neighborhood: "Floreasca",
    transactionType: "rent",
    propertyType: "commercial",
    status: "available",
    priceEur: 14800,
    usableArea: 540,
    rooms: 9,
    bathrooms: 4,
    floor: "11th Floor (Full Plate)",
    yearBuilt: 2024,
    featured: true,
    description:
      "Turnkey Grade-A corporate headquarters floor overlooking Floreasca Lake, featuring acoustic oak boardrooms, travertine reception, and LEED Platinum systems for corporate lease.",
    features: [
      "Full-floor private lift access",
      "LEED Platinum certified",
      "2 acoustic boardrooms",
      "12 dedicated EV parking bays",
      "Immediate corporate handover",
    ],
    images: ["/images/prop-ro-office.jpg", "/images/corridor-romania.jpg"],
    agent: {
      name: "Andrei Ionescu",
      role: "Corporate Leasing Desk (Demo)",
      phone: "+40 21 555 0140",
      email: "romania@premiumeast.example",
      avatar: "/images/prop-ro-office.jpg",
    },
    createdAt: "2026-11-20",
  },
  {
    id: "prop-uae-01",
    slug: "palm-jumeirah-frond-signature-villa",
    title: "Palm Jumeirah Frond Signature Villa",
    country: "uae",
    city: "Dubai",
    neighborhood: "Palm Jumeirah",
    transactionType: "sale",
    propertyType: "villa",
    status: "exclusive",
    priceEur: 11200000,
    priceAed: 44800000,
    usableArea: 980,
    plotArea: 1240,
    rooms: 6,
    bathrooms: 8,
    yearBuilt: 2025,
    featured: true,
    description:
      "Off-market double-height beachfront pavilion on a high-number Palm Jumeirah frond with 30 meters of private shoreline, travertine deck, and direct Atlantis horizon views.",
    features: [
      "Private 30m beachfront",
      "Temperature-controlled infinity pool",
      "Golden Visa eligible",
      "Private cinema & wellness spa",
      "Turnkey Italian stone interiors",
    ],
    images: ["/images/corridor-uae.jpg", "/images/prop-uae-downtown.jpg"],
    agent: {
      name: "Elena Marcu",
      role: "Senior Private Advisor (Demo)",
      phone: "+971 4 555 0192",
      email: "dubai@premiumeast.example",
      avatar: "/images/corridor-uae.jpg",
    },
    createdAt: "2026-11-18",
  },
  {
    id: "prop-uae-02",
    slug: "downtown-dubai-sky-penthouse",
    title: "Downtown Dubai Sky Penthouse",
    country: "uae",
    city: "Dubai",
    neighborhood: "Downtown Dubai",
    transactionType: "sale",
    propertyType: "penthouse",
    status: "available",
    priceEur: 5850000,
    priceAed: 23400000,
    usableArea: 510,
    rooms: 4,
    bathrooms: 5,
    floor: "58th Floor",
    yearBuilt: 2024,
    featured: true,
    description:
      "Half-floor sky residence framing unobstructed Downtown skyline views through 6-meter glazing, offering projected 7.4% net annual yield in a boutique serviced tower.",
    features: [
      "Private elevator foyer",
      "6m double-height salon",
      "Dedicated concierge & valet",
      "Projected 7.4% net yield",
      "Wraparound twilight terrace",
    ],
    images: ["/images/prop-uae-downtown.jpg", "/images/corridor-uae.jpg"],
    agent: {
      name: "Elena Marcu",
      role: "Senior Private Advisor (Demo)",
      phone: "+971 4 555 0192",
      email: "dubai@premiumeast.example",
      avatar: "/images/prop-uae-downtown.jpg",
    },
    createdAt: "2026-11-22",
  },
  {
    id: "prop-es-01",
    slug: "sierra-blanca-limestone-estate",
    title: "Sierra Blanca Limestone Estate",
    country: "spain",
    city: "Marbella",
    neighborhood: "Marbella Golden Mile",
    transactionType: "sale",
    propertyType: "villa",
    status: "exclusive",
    priceEur: 6900000,
    usableArea: 840,
    plotArea: 2150,
    rooms: 6,
    bathrooms: 7,
    yearBuilt: 2025,
    featured: true,
    description:
      "South-facing contemporary estate tucked within Sierra Blanca's gated enclave, uniting honed Andalusian travertine terraces, a 22-meter lap pool, and uninterrupted Mediterranean views.",
    features: [
      "24/7 gated Sierra Blanca enclave",
      "22m heated saltwater lap pool",
      "Panoramic Mediterranean views",
      "Private guest house",
      "Full NIE & legal concierge",
    ],
    images: ["/images/corridor-spain.jpg", "/images/news-spain-coast.jpg"],
    agent: {
      name: "Carlos Mendoza",
      role: "Senior Private Advisor (Demo)",
      phone: "+34 952 555 018",
      email: "spain@premiumeast.example",
      avatar: "/images/corridor-spain.jpg",
    },
    createdAt: "2026-11-15",
  },
  {
    id: "prop-es-02",
    slug: "salamanca-classic-corner-residence",
    title: "Salamanca Classic Corner Residence",
    country: "spain",
    city: "Madrid",
    neighborhood: "Madrid Salamanca",
    transactionType: "rent",
    propertyType: "apartment",
    status: "reserved",
    priceEur: 12500,
    usableArea: 340,
    rooms: 4,
    bathrooms: 4,
    floor: "4th Floor",
    yearBuilt: 1918,
    featured: true,
    description:
      "Reimagined grand residence on Calle Serrano with five sunlit French balconies, restored 3.8-meter coffered ceilings, and chevron oak floors for discerning long-term tenants.",
    features: [
      "5 south-facing French balconies",
      "3.8m restored coffered ceilings",
      "24-hour diplomatic doorman",
      "Turnkey architectural fit-out",
      "Private cellar & 2 garage spaces",
    ],
    images: ["/images/prop-es-madrid.jpg", "/images/corridor-spain.jpg"],
    agent: {
      name: "Carlos Mendoza",
      role: "Senior Private Advisor (Demo)",
      phone: "+34 952 555 018",
      email: "spain@premiumeast.example",
      avatar: "/images/prop-es-madrid.jpg",
    },
    createdAt: "2026-11-26",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-01",
    slug: "dubai-waterfront-net-yields-2026-briefing",
    title: "Dubai Waterfront Net Yields vs. European Prime Capitals",
    excerpt:
      "A comparative breakdown of net rental income, service-charge discipline, and 10-year Golden Visa structuring across Palm Jumeirah and Downtown Dubai.",
    content: [
      "Evaluating Dubai purely on headline price per square meter misses the structural spread that draws European family offices: 0% personal income and capital gains tax combined with deep, year-round executive tenant demand.",
      "Across vetted Palm Jumeirah beachfront villas and boutique Downtown penthouses, disciplined service-charge selection preserves 6–9% net annual rental yields while qualifying buyers above AED 2M (~€500,000) for the 10-year UAE Golden Visa.",
      "Our UAE desk benchmarks every off-market dossier against audited historical occupancy, developer build provenance, and exit liquidity before scheduling an in-person or live virtual inspection.",
    ],
    category: "Dubai & UAE",
    coverImage: "/images/prop-uae-downtown.jpg",
    coverAlt:
      "Double-height sky penthouse salon overlooking Downtown Dubai skyline at twilight",
    readingTimeMinutes: 6,
    author: "Premium East Research Desk",
    publishedAt: "2026-11-24",
  },
  {
    id: "post-02",
    slug: "spain-golden-mile-nie-residency-blueprint",
    title: "Acquiring in Marbella & Madrid: NIE, Liquidity & Tax Structuring",
    excerpt:
      "How cross-border buyers navigate non-resident financing, NIE administration, and resale depth between Costa del Sol villas and Madrid Salamanca apartments.",
    content: [
      "Spanish prime real estate rewards structured preparation before the first private viewing. Securing NIE registration, Spanish banking rails, and municipal license verification early trims closing friction by weeks.",
      "Marbella's Golden Mile and Benahavís continue to attract Northern European buyers seeking turnkey contemporary villas, while Madrid's Salamanca district anchors long-term diplomatic and executive lease demand.",
      "Every Premium East acquisition or prime lease in Spain is coordinated with vetted local legal counsel so remote buyers enjoy European Union title clarity from reservation to handover.",
    ],
    category: "Spain",
    coverImage: "/images/news-spain-coast.jpg",
    coverAlt:
      "Sunlit whitewashed stone and travertine coastal terrace overlooking the Balearic Sea in Spain",
    readingTimeMinutes: 5,
    author: "Premium East Legal & Market Desk",
    publishedAt: "2026-11-18",
  },
  {
    id: "post-03",
    slug: "bucharest-primaverii-floreasca-prime-outlook",
    title: "Northern Bucharest Prime Outlook: Heritage Villas & Grade-A Offices",
    excerpt:
      "Why limited heritage supply in Primăverii and rising multinational lease commitments in Floreasca keep Bucharest at the top of CEE yield tables.",
    content: [
      "Residential heritage supply inside Primăverii and Cotroceni is structurally fixed, creating scarcity value for restored interwar villas with private gardens and modern geothermal infrastructure.",
      "In parallel, multinational technology and financial groups expanding regional hubs in Floreasca and Northern Bucharest are absorbing turnkey Grade-A office floors ahead of public marketing.",
      "For both private capital allocators and corporate tenants, Bucharest offers EU legal certainty alongside indicative prime gross yields of 5.8–7.2%—well above Western European gateway averages.",
    ],
    category: "Romania",
    coverImage: "/images/news-bucharest-prime.jpg",
    coverAlt:
      "Restored Belle Époque limestone residence beside a contemporary glass building on a tree-lined northern Bucharest avenue",
    readingTimeMinutes: 4,
    author: "Premium East Research Desk",
    publishedAt: "2026-11-10",
  },
];

/**
 * Demo placeholder Trust-Check data.
 * Replace metrics and testimonials here once real historical figures and
 * approved client endorsements are supplied.
 */
export const TRUST_CHECK_DATA: TrustCheckData = {
  isDemoPlaceholder: true,
  demoNotice:
    "Illustrative demo figures & sample client endorsements — pending final audited records and detailed case write-ups.",
  metrics: [
    {
      id: "tc-volume",
      value: "€148M+",
      label: "Advised cross-border volume",
      detail: "Residential acquisitions & Grade-A leases (Demo)",
    },
    {
      id: "tc-offmarket",
      value: "64%",
      label: "Off-market mandate share",
      detail: "Sourced directly prior to public listing (Demo)",
    },
    {
      id: "tc-closing",
      value: "29 Days",
      label: "Median cross-border closing",
      detail: "Supported by regional legal & NIE/Visa desks (Demo)",
    },
  ],
  featuredTestimonials: [
    {
      id: "test-01",
      quote:
        "Premium East presented three vetted off-market Palm Jumeirah options with audited net-yield models before our first flight—closing cleanly within four weeks.",
      attribution: "Managing Partner, Family Office (Bucharest & Zurich)",
      mandate: "€6.4M Waterfront Acquisition · UAE Desk (Demo)",
      corridor: "uae",
      relatedArticleSlug: "dubai-waterfront-net-yields-2026-briefing",
    },
    {
      id: "test-02",
      quote:
        "When we consolidated our regional headquarters in Floreasca, their corporate desk secured an entire unadvertised floor with turnkey fit-out ahead of schedule.",
      attribution: "VP Operations, European FinTech Group",
      mandate: "540 sqm Grade-A Office Lease · Romania Desk (Demo)",
      corridor: "romania",
      relatedArticleSlug: "bucharest-primaverii-floreasca-prime-outlook",
    },
  ],
};

export function formatPriceEur(
  amount: number,
  transactionType: TransactionType
): string {
  const formatted = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(amount);
  return transactionType === "rent" ? `${formatted} / mo` : formatted;
}

export function formatPriceAed(amount: number): string {
  return `AED ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}
