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
  officeLocation: string;
  officeHours: string;
  leadAdvisor: {
    name: string;
    role: string;
    languages: string[];
    phone: string;
    whatsapp: string;
    email: string;
  };
}

export interface Property {
  id: string;
  referenceCode: string;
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
  fullDescription: string[];
  features: string[];
  images: string[];
  agent: {
    name: string;
    role: string;
    languages: string[];
    phone: string;
    whatsapp: string;
    email: string;
    office: string;
  };
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  pullQuote: string;
  content: string[];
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
    officeLocation: "Bulevardul Aviatorilor, Sector 1, Bucharest",
    officeHours: "Monday – Friday, 09:00 – 18:30 EET",
    leadAdvisor: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
    },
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
    officeLocation: "Gate Village, DIFC, Dubai",
    officeHours: "Monday – Saturday, 09:30 – 19:00 GST",
    leadAdvisor: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
    },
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
      "Every acquisition or prime long-term lease is coordinated end-to-end with local legal counsel, NIE registration, banking setup, and private in-person or live virtual architectural viewings.",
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
    officeLocation: "Milla de Oro, Marbella & Calle Serrano, Madrid",
    officeHours: "Monday – Friday, 09:30 – 18:30 CET",
    leadAdvisor: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
    },
  },
];

export const PROPERTIES: Property[] = [
  // ======================== ROMANIA (5) ========================
  {
    id: "prop-ro-01",
    referenceCode: "PE-RO-101",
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
      "Privately gated interwar villa on a quiet diplomatic street in Primăverii, restored with honed limestone, geothermal climate control, and a mature walled garden.",
    fullDescription: [
      "Originally completed in 1938 and meticulously restored over twenty-four months, this diplomatic-quarter residence preserves original sandstone detailing while introducing museum-grade glazing, acoustic insulation, and geothermal underfloor heating.",
      "The ground floor unfolds across a formal reception gallery, oak-paneled library, and sunlit dining salon opening directly onto a private 980 m² walled garden. Five en-suite bedrooms occupy the upper levels alongside a private wine vault and subterranean four-car garage.",
    ],
    features: [
      "Private walled garden",
      "Restored sandstone facade",
      "Geothermal climate system",
      "Underground 4-car garage",
      "Temperature-controlled wine vault",
      "Smart security & perimeter privacy",
    ],
    images: [
      "/images/prop-ro-primaverii.jpg",
      "/images/prop-ro-herastrau.jpg",
      "/images/news-bucharest-prime.jpg",
    ],
    agent: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
      office: "Bucharest — Bulevardul Aviatorilor",
    },
    createdAt: "2026-11-28",
  },
  {
    id: "prop-ro-02",
    referenceCode: "PE-RO-102",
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
      "Turnkey Grade-A corporate headquarters floor overlooking Floreasca Lake, featuring acoustic oak boardrooms, travertine reception, and LEED Platinum systems.",
    fullDescription: [
      "Occupying the entire eleventh floor of a newly delivered boutique business tower in Floreasca, this 540 m² plate is configured for a regional headquarters, investment fund, or advisory practice seeking immediate handover without fit-out delay.",
      "Private elevator access opens onto a pale travertine reception flanked by two acoustic oak boardrooms, open collaborative zones with lake views, executive offices, and twelve dedicated EV underground parking bays.",
    ],
    features: [
      "Full-floor private lift access",
      "LEED Platinum certified building",
      "2 acoustic oak boardrooms",
      "12 dedicated EV parking bays",
      "Turnkey architectural fit-out",
      "24/7 corporate concierge & access",
    ],
    images: [
      "/images/prop-ro-office.jpg",
      "/images/corridor-romania.jpg",
      "/images/news-bucharest-prime.jpg",
    ],
    agent: {
      name: "Andrei Ionescu",
      role: "Corporate Leasing Desk — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
      office: "Bucharest — Bulevardul Aviatorilor",
    },
    createdAt: "2026-11-24",
  },
  {
    id: "prop-ro-03",
    referenceCode: "PE-RO-103",
    slug: "herastrau-park-front-penthouse",
    title: "Herăstrău Park-Front Sky Penthouse",
    country: "romania",
    city: "Bucharest",
    neighborhood: "Herăstrău",
    transactionType: "sale",
    propertyType: "penthouse",
    status: "available",
    priceEur: 1950000,
    usableArea: 310,
    rooms: 4,
    bathrooms: 4,
    floor: "6th & 7th Floor (Duplex)",
    yearBuilt: 2025,
    featured: true,
    description:
      "Sunlit duplex penthouse directly facing Herăstrău Park with 120 m² wraparound timber terrace, pale herringbone oak floors, and private elevator access.",
    fullDescription: [
      "Set along the quiet northern edge of Herăstrău Park inside a boutique twelve-residence building, this duplex penthouse commands uninterrupted treetop views through three-meter frameless glass elevations.",
      "Interiors are finished in pale European oak, brushed brass hardware, and honed travertine, with a bespoke Gaggenau kitchen and private rooftop lounge designed for year-round entertaining.",
    ],
    features: [
      "Unobstructed Herăstrău Park views",
      "120 m² landscaped wraparound terrace",
      "Private key-coded elevator entry",
      "Gaggenau architectural kitchen",
      "3 underground garage spaces",
      "Underfloor heating & concealed cooling",
    ],
    images: [
      "/images/prop-ro-herastrau.jpg",
      "/images/corridor-romania.jpg",
      "/images/prop-ro-primaverii.jpg",
    ],
    agent: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
      office: "Bucharest — Bulevardul Aviatorilor",
    },
    createdAt: "2026-11-19",
  },
  {
    id: "prop-ro-04",
    referenceCode: "PE-RO-104",
    slug: "cotroceni-diplomatic-garden-residence",
    title: "Cotroceni Diplomatic Garden Residence",
    country: "romania",
    city: "Bucharest",
    neighborhood: "Cotroceni",
    transactionType: "rent",
    propertyType: "apartment",
    status: "available",
    priceEur: 5400,
    usableArea: 225,
    rooms: 4,
    bathrooms: 3,
    floor: "1st Floor (Full Level)",
    yearBuilt: 1934,
    featured: false,
    description:
      "Full-floor neoclassical apartment on a tree-lined Cotroceni avenue with 3.6-meter ceilings, restored parquet, and south-facing loggia for long-term diplomatic lease.",
    fullDescription: [
      "Located minutes from the Botanical Garden in Bucharest's most tranquil historic neighborhood, this full-floor apartment combines early twentieth-century proportions with quiet modern mechanical systems.",
      "Offered exclusively for long-term residential or diplomatic tenancy, complete with private garden access, formal dining room, study, and dedicated courtyard parking.",
    ],
    features: [
      "3.6m high original ceilings",
      "South-facing sunlit loggia",
      "Restored herringbone oak parquet",
      "Private study / home office",
      "Quiet tree-lined avenue",
      "2 private courtyard parking spots",
    ],
    images: [
      "/images/news-bucharest-prime.jpg",
      "/images/prop-ro-herastrau.jpg",
      "/images/prop-ro-primaverii.jpg",
    ],
    agent: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
      office: "Bucharest — Bulevardul Aviatorilor",
    },
    createdAt: "2026-11-14",
  },
  {
    id: "prop-ro-05",
    referenceCode: "PE-RO-105",
    slug: "brasov-carpathian-limestone-retreat",
    title: "Brașov Carpathian Limestone Retreat",
    country: "romania",
    city: "Brașov",
    neighborhood: "Brașov",
    transactionType: "sale",
    propertyType: "villa",
    status: "exclusive",
    priceEur: 1420000,
    usableArea: 410,
    plotArea: 1650,
    rooms: 5,
    bathrooms: 5,
    yearBuilt: 2025,
    featured: false,
    description:
      "Contemporary alpine residence crafted from local limestone, glass, and larch timber overlooking forested Carpathian slopes fifteen minutes from Poiana Brașov.",
    fullDescription: [
      "Designed as a four-season private retreat or executive mountain residence, this newly completed architectural villa pairs clean modern lines with warm natural materials anchored into a 1,650 m² landscaped hillside plot.",
      "Double-height glazing frames the surrounding pine ridgeline from the main fireplace salon, while a private cedar sauna, heated ski room, and separate guest wing ensure effortless hosting throughout the year.",
    ],
    features: [
      "Panoramic Carpathian mountain views",
      "1,650 m² landscaped private plot",
      "Private cedar sauna & wellness room",
      "Architectural fireplace salon",
      "Independent guest suite",
      "Heated driveway & 3-car garage",
    ],
    images: [
      "/images/corridor-romania.jpg",
      "/images/prop-ro-herastrau.jpg",
      "/images/prop-ro-primaverii.jpg",
    ],
    agent: {
      name: "Andrei Ionescu",
      role: "Regional Desk Lead — Romania",
      languages: ["English", "Romanian", "French"],
      phone: "+40 21 555 0140",
      whatsapp: "40215550140",
      email: "romania@premiumeast8.example",
      office: "Bucharest — Bulevardul Aviatorilor",
    },
    createdAt: "2026-11-10",
  },

  // ======================== UAE — DUBAI (5) ========================
  {
    id: "prop-uae-01",
    referenceCode: "PE-AE-201",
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
      "Off-market double-height beachfront pavilion on a high-number Palm Jumeirah frond with 30 meters of private shoreline, travertine deck, and open horizon views.",
    fullDescription: [
      "Positioned on a privileged high-number frond for maximum privacy and sunset orientation, this turnkey waterfront estate spans 980 m² of internal living space across three sculptural levels connected by a private glass elevator.",
      "Floor-to-ceiling sliding doors open the formal living and dining salons seamlessly onto a travertine pool terrace and 30 meters of private white sand beach. Full UAE Golden Visa eligibility and escrow-backed Dubai Land Department transfer included.",
    ],
    features: [
      "30m private beachfront shoreline",
      "Temperature-controlled infinity pool",
      "10-year UAE Golden Visa eligible",
      "Private cinema & wellness spa",
      "Turnkey Italian travertine interiors",
      "Private elevator & staff quarters",
    ],
    images: [
      "/images/corridor-uae.jpg",
      "/images/prop-uae-hills.jpg",
      "/images/prop-uae-downtown.jpg",
    ],
    agent: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
      office: "Dubai — Gate Village, DIFC",
    },
    createdAt: "2026-11-27",
  },
  {
    id: "prop-uae-02",
    referenceCode: "PE-AE-202",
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
      "Half-floor sky residence framing unobstructed Downtown skyline views through 6-meter glazing inside a low-density serviced tower.",
    fullDescription: [
      "Occupying half of the fifty-eighth floor in one of Downtown Dubai's most discreet boutique residential towers, this turnkey sky penthouse pairs dramatic vertical volume with quiet travertine and walnut detailing.",
      "Engineered for both principal occupation and executive yield generation, the residence offers private elevator foyer entry, wraparound corner terrace, dedicated valet, and full five-star concierge services.",
    ],
    features: [
      "Private elevator foyer",
      "6m double-height main salon",
      "Dedicated 24/7 concierge & valet",
      "Wraparound corner skyline terrace",
      "10-year UAE Golden Visa eligible",
      "3 covered resident parking bays",
    ],
    images: [
      "/images/prop-uae-downtown.jpg",
      "/images/corridor-uae.jpg",
      "/images/prop-ro-office.jpg",
    ],
    agent: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
      office: "Dubai — Gate Village, DIFC",
    },
    createdAt: "2026-11-23",
  },
  {
    id: "prop-uae-03",
    referenceCode: "PE-AE-203",
    slug: "dubai-hills-estate-parkway-villa",
    title: "Dubai Hills Estate Parkway Villa",
    country: "uae",
    city: "Dubai",
    neighborhood: "Dubai Hills Estate",
    transactionType: "sale",
    propertyType: "villa",
    status: "available",
    priceEur: 4650000,
    priceAed: 18600000,
    usableArea: 690,
    plotArea: 1120,
    rooms: 5,
    bathrooms: 6,
    yearBuilt: 2025,
    featured: true,
    description:
      "Sun-drenched contemporary limestone villa overlooking the championship golf fairway in Dubai Hills Estate with courtyard lap pool and shaded outdoor dining pavilion.",
    fullDescription: [
      "Set along an elevated single-row plot within Dubai Hills Estate, this custom-built five-bedroom residence balances crisp architectural geometry with lush, private courtyard landscaping.",
      "Designed around indoor-outdoor family living, the villa includes a show kitchen plus back-of-house service kitchen, double-height dining atrium, home office suite, and a 16-meter temperature-controlled lap pool.",
    ],
    features: [
      "Single-row golf fairway frontage",
      "16m temperature-controlled lap pool",
      "Show kitchen & separate service kitchen",
      "Private study & family lounge",
      "10-year UAE Golden Visa eligible",
      "Covered 4-car private garage",
    ],
    images: [
      "/images/prop-uae-hills.jpg",
      "/images/corridor-uae.jpg",
      "/images/prop-uae-downtown.jpg",
    ],
    agent: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
      office: "Dubai — Gate Village, DIFC",
    },
    createdAt: "2026-11-17",
  },
  {
    id: "prop-uae-04",
    referenceCode: "PE-AE-204",
    slug: "difc-gate-village-executive-office-suite",
    title: "DIFC Gate Village Executive Office Suite",
    country: "uae",
    city: "Dubai",
    neighborhood: "DIFC",
    transactionType: "rent",
    propertyType: "commercial",
    status: "available",
    priceEur: 22500,
    priceAed: 90000,
    usableArea: 420,
    rooms: 7,
    bathrooms: 3,
    floor: "14th Floor",
    yearBuilt: 2024,
    featured: false,
    description:
      "Fitted institutional-grade office suite in the heart of Dubai International Financial Centre, ready for family offices, private wealth desks, or regional corporate HQs.",
    fullDescription: [
      "Rarely available turnkey fitted office space inside DIFC's premier financial district, tailored to regulated financial institutions, family offices, and international corporate tenants seeking immediate operational readiness.",
      "Comprises a travertine client reception, twelve-seat glass boardroom, five private partner offices, open analyst gallery, private pantry, and direct covered walkway access to Gate Village dining and amenities.",
    ],
    features: [
      "DIFC free-zone institutional address",
      "Turnkey travertine & oak executive fit-out",
      "12-seat acoustic glass boardroom",
      "Floor-to-ceiling skyline daylight",
      "8 reserved podium parking bays",
      "Immediate corporate lease handover",
    ],
    images: [
      "/images/prop-ro-office.jpg",
      "/images/prop-uae-downtown.jpg",
      "/images/prop-uae-hills.jpg",
    ],
    agent: {
      name: "Elena Marcu",
      role: "Corporate Leasing Desk — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
      office: "Dubai — Gate Village, DIFC",
    },
    createdAt: "2026-11-12",
  },
  {
    id: "prop-uae-05",
    referenceCode: "PE-AE-205",
    slug: "dubai-marina-waterfront-duplex-lease",
    title: "Dubai Marina Waterfront Duplex Residence",
    country: "uae",
    city: "Dubai",
    neighborhood: "Dubai Marina",
    transactionType: "rent",
    propertyType: "apartment",
    status: "available",
    priceEur: 11800,
    priceAed: 47200,
    usableArea: 285,
    rooms: 3,
    bathrooms: 4,
    floor: "28th & 29th Floor",
    yearBuilt: 2023,
    featured: false,
    description:
      "Bright corner waterfront duplex for annual corporate or private lease, featuring marina berth views, private terrace, and direct promenade access.",
    fullDescription: [
      "Positioned directly along the quiet yacht-club stretch of Dubai Marina, this turnkey three-bedroom duplex offers effortless coastal living for relocating executives and long-term international residents.",
      "Double-aspect glazing fills the open living area with natural sea light throughout the day, complemented by private pool deck amenities, concierge reception, and two covered parking bays.",
    ],
    features: [
      "Direct Dubai Marina yacht views",
      "Private sunlit waterfront terrace",
      "Turnkey contemporary furnishings",
      "Residents' lap pool & wellness studio",
      "24-hour concierge & security",
      "Annual corporate lease available",
    ],
    images: [
      "/images/prop-uae-downtown.jpg",
      "/images/corridor-uae.jpg",
      "/images/prop-uae-hills.jpg",
    ],
    agent: {
      name: "Elena Marcu",
      role: "Regional Desk Lead — UAE",
      languages: ["English", "Romanian", "Arabic"],
      phone: "+971 4 555 0192",
      whatsapp: "97145550192",
      email: "dubai@premiumeast8.example",
      office: "Dubai — Gate Village, DIFC",
    },
    createdAt: "2026-11-08",
  },

  // ======================== SPAIN (5) ========================
  {
    id: "prop-es-01",
    referenceCode: "PE-ES-301",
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
      "South-facing contemporary estate within Sierra Blanca's gated enclave, uniting honed Andalusian travertine terraces, a 22-meter lap pool, and sweeping sea views.",
    fullDescription: [
      "Set on an elevated 2,150 m² south-facing plot in Sierra Blanca above Marbella's Golden Mile, this newly completed architectural villa frames unbroken Mediterranean vistas toward Gibraltar and North Africa.",
      "Honed limestone flooring runs seamlessly from the main living salon onto deep shaded loggias and a 22-meter heated saltwater pool. Includes an independent guest pavilion, bodega, wellness floor, and full NIE legal closing coordination.",
    ],
    features: [
      "24/7 gated Sierra Blanca enclave",
      "22m heated saltwater lap pool",
      "Panoramic Mediterranean sea views",
      "Independent guest pavilion",
      "Private spa, sauna & wine bodega",
      "Full NIE & legal closing concierge",
    ],
    images: [
      "/images/corridor-spain.jpg",
      "/images/news-spain-coast.jpg",
      "/images/prop-es-madrid.jpg",
    ],
    agent: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
      office: "Marbella — Milla de Oro",
    },
    createdAt: "2026-11-26",
  },
  {
    id: "prop-es-02",
    referenceCode: "PE-ES-302",
    slug: "salamanca-classic-corner-residence",
    title: "Salamanca Classic Corner Residence",
    country: "spain",
    city: "Madrid",
    neighborhood: "Madrid Salamanca",
    transactionType: "rent",
    propertyType: "apartment",
    status: "available",
    priceEur: 12500,
    usableArea: 340,
    rooms: 4,
    bathrooms: 4,
    floor: "4th Floor",
    yearBuilt: 1918,
    featured: true,
    description:
      "Reimagined grand residence on Calle Serrano with five sunlit French balconies, restored 3.8-meter coffered ceilings, and chevron oak floors for long-term lease.",
    fullDescription: [
      "Occupying a luminous fourth-floor corner inside a landmark 1918 stone facade building in Madrid's Salamanca district, this architectural residence balances classical proportion with quiet contemporary comfort.",
      "Five south-facing French balconies illuminate the formal salon and dining suite, while four serene bedroom suites, a bespoke stone kitchen, diplomatic doorman service, and two garage spaces complete the offering.",
    ],
    features: [
      "5 south-facing French balconies",
      "3.8m restored coffered ceilings",
      "24-hour diplomatic doorman",
      "Bespoke architectural interior fit-out",
      "Private cellar & 2 garage spaces",
      "Prime Calle Serrano location",
    ],
    images: [
      "/images/prop-es-madrid.jpg",
      "/images/news-spain-coast.jpg",
      "/images/corridor-spain.jpg",
    ],
    agent: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
      office: "Madrid — Calle Serrano",
    },
    createdAt: "2026-11-21",
  },
  {
    id: "prop-es-03",
    referenceCode: "PE-ES-303",
    slug: "mallorca-tramuntana-sea-terrace-villa",
    title: "Mallorca Tramuntana Sea-Terrace Villa",
    country: "spain",
    city: "Palma de Mallorca",
    neighborhood: "Mallorca",
    transactionType: "sale",
    propertyType: "villa",
    status: "exclusive",
    priceEur: 5400000,
    usableArea: 560,
    plotArea: 1850,
    rooms: 5,
    bathrooms: 6,
    yearBuilt: 2024,
    featured: true,
    description:
      "Minimalist whitewashed stone villa on Mallorca's southwest coast featuring olive-grove terraces, recessed infinity pool, and uninterrupted Balearic Sea horizons.",
    fullDescription: [
      "Crafted in traditional dry-stacked Mares stone and smooth lime plaster, this serene coastal residence captures the quiet architectural ethos of the Balearic Islands while delivering effortless modern liveability.",
      "Wide pocket glazing opens the entire ground floor onto sunlit travertine terraces bordered by century-old olive trees and a cantilevered sea-view pool just twenty minutes from Palma.",
    ],
    features: [
      "Uninterrupted Balearic Sea horizons",
      "Traditional Mares stone & lime architecture",
      "Recessed saltwater infinity pool",
      "Mature olive-grove terraced gardens",
      "Geothermal radiant floors & cooling",
      "20 minutes to Palma & private aviation",
    ],
    images: [
      "/images/news-spain-coast.jpg",
      "/images/corridor-spain.jpg",
      "/images/prop-es-madrid.jpg",
    ],
    agent: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
      office: "Marbella — Milla de Oro",
    },
    createdAt: "2026-11-16",
  },
  {
    id: "prop-es-04",
    referenceCode: "PE-ES-304",
    slug: "benahavis-la-zagaleta-hillside-pavilion",
    title: "Benahavís Hillside Architectural Pavilion",
    country: "spain",
    city: "Benahavís",
    neighborhood: "Benahavís",
    transactionType: "sale",
    propertyType: "villa",
    status: "available",
    priceEur: 4850000,
    usableArea: 710,
    plotArea: 3200,
    rooms: 5,
    bathrooms: 6,
    yearBuilt: 2025,
    featured: false,
    description:
      "Secluded contemporary hillside pavilion set on 3,200 m² of private Mediterranean woodland in Benahavís with retractable glass salons and panoramic valley views.",
    fullDescription: [
      "Tucked inside a guarded hillside country club in Benahavís, this low-slung pavilion was oriented for complete acoustic serenity and sweeping views over green valleys down to the Costa del Sol coastline.",
      "Honed cream limestone flows across five spacious bedroom suites, an open culinary gallery, private cinema, and landscaped botanical gardens designed for low-maintenance year-round privacy.",
    ],
    features: [
      "3,200 m² private wooded hillside plot",
      "24/7 private estate security gate",
      "Retractable pocket glass salon walls",
      "Heated outdoor pool & summer kitchen",
      "Private gym & architectural wine room",
      "15 minutes to Marbella & Puerto Banús",
    ],
    images: [
      "/images/corridor-spain.jpg",
      "/images/prop-es-madrid.jpg",
      "/images/news-spain-coast.jpg",
    ],
    agent: {
      name: "Carlos Mendoza",
      role: "Regional Desk Lead — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
      office: "Marbella — Milla de Oro",
    },
    createdAt: "2026-11-11",
  },
  {
    id: "prop-es-05",
    referenceCode: "PE-ES-305",
    slug: "madrid-salamanca-executive-office-suite",
    title: "Salamanca Boutique Executive Office Floor",
    country: "spain",
    city: "Madrid",
    neighborhood: "Madrid Salamanca",
    transactionType: "rent",
    propertyType: "commercial",
    status: "available",
    priceEur: 13900,
    usableArea: 390,
    rooms: 6,
    bathrooms: 3,
    floor: "2nd Floor",
    yearBuilt: 2023,
    featured: false,
    description:
      "Quiet representative office floor on Calle Velázquez inside a restored Madrid limestone building, designed for private equity firms, legal practices, and family offices.",
    fullDescription: [
      "Positioned along Salamanca's prime corporate axis on Calle Velázquez, this light-filled 390 m² suite delivers a discreet, hospitality-caliber working environment for international firms establishing a Madrid presence.",
      "Includes a private reception gallery, sunlit street-facing boardroom, four partner offices, open collaborative studio, fiber redundancy, and concierge building management.",
    ],
    features: [
      "Representative Calle Velázquez address",
      "Restored stone facade & modern MEP",
      "Sunlit executive boardroom",
      "Acoustic glass partner offices",
      "Concierge lobby & private access",
      "Flexible 3-to-5-year corporate lease",
    ],
    images: [
      "/images/prop-ro-office.jpg",
      "/images/prop-es-madrid.jpg",
      "/images/corridor-spain.jpg",
    ],
    agent: {
      name: "Carlos Mendoza",
      role: "Corporate Leasing Desk — Spain",
      languages: ["English", "Spanish", "German"],
      phone: "+34 952 555 018",
      whatsapp: "34952555018",
      email: "spain@premiumeast8.example",
      office: "Madrid — Calle Serrano",
    },
    createdAt: "2026-11-05",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "post-01",
    slug: "dubai-waterfront-net-yields-2026-briefing",
    title: "Dubai Waterfront Net Yields vs. European Prime Capitals",
    excerpt:
      "A comparative breakdown of net rental income, service-charge discipline, and 10-year Golden Visa structuring across Palm Jumeirah and Downtown Dubai.",
    pullQuote:
      "Evaluating Dubai purely on headline price per square meter misses the structural spread that draws European family offices: zero personal tax paired with year-round executive tenant depth.",
    content: [
      "Evaluating Dubai purely on headline price per square meter misses the structural spread that draws European family offices: 0% personal income and capital gains tax combined with deep, year-round executive tenant demand.",
      "Across vetted Palm Jumeirah beachfront villas and boutique Downtown penthouses, disciplined service-charge selection preserves 6–9% net annual rental yields while qualifying acquisitions above AED 2M (~€500,000) for the 10-year UAE Golden Visa.",
      "Unlike high-volume off-plan launches where handover supply can compress early rents, low-density waterfront fronds and established prime towers benefit from finite land supply and immediate secondary-market liquidity.",
      "Our UAE desk benchmarks every residential and commercial dossier against historical occupancy, developer build provenance, and net operating expenses before scheduling an in-person or live virtual architectural inspection.",
    ],
    category: "Dubai & UAE",
    relatedCountry: "uae",
    coverImage: "/images/prop-uae-downtown.jpg",
    coverAlt:
      "Double-height sky penthouse salon overlooking the Downtown Dubai skyline",
    readingTimeMinutes: 6,
    author: "Premium East8 Research Desk",
    publishedAt: "2026-11-24",
  },
  {
    id: "post-02",
    slug: "spain-golden-mile-nie-residency-blueprint",
    title: "Acquiring in Marbella & Madrid: NIE, Liquidity & Tax Structuring",
    excerpt:
      "How cross-border buyers navigate non-resident legal preparation, NIE administration, and resale depth between Costa del Sol villas and Madrid Salamanca residences.",
    pullQuote:
      "Securing NIE registration, Spanish banking rails, and municipal license verification before the first private viewing trims cross-border closing timelines by weeks.",
    content: [
      "Spanish prime real estate rewards structured preparation ahead of the first private viewing. Securing NIE registration, Spanish banking rails, and urban-planning license verification early removes avoidable closing friction.",
      "Marbella's Golden Mile, Benahavís, and southwest Mallorca continue to attract Northern and Central European buyers seeking turnkey contemporary architecture, while Madrid's Salamanca district anchors year-round diplomatic and executive lease demand.",
      "When comparing coastal estates with prime urban apartments, buyers should weigh regional transfer taxes (ITP vs. VAT on new builds), annual wealth-tax thresholds by autonomous community, and long-term resale liquidity across buyer nationalities.",
      "Every Premium East8 acquisition or prime lease in Spain is coordinated alongside vetted local legal counsel so remote international buyers move smoothly from private reservation to public deed.",
    ],
    category: "Spain",
    relatedCountry: "spain",
    coverImage: "/images/news-spain-coast.jpg",
    coverAlt:
      "Sunlit Mediterranean stone terrace overlooking calm azure sea along the Spanish coast",
    readingTimeMinutes: 5,
    author: "Premium East8 Legal & Market Desk",
    publishedAt: "2026-11-18",
  },
  {
    id: "post-03",
    slug: "bucharest-primaverii-floreasca-prime-outlook",
    title: "Northern Bucharest Prime Outlook: Heritage Villas & Grade-A Offices",
    excerpt:
      "Why fixed heritage supply in Primăverii and rising corporate lease commitments in Floreasca keep Bucharest at the forefront of Central & Eastern European prime markets.",
    pullQuote:
      "Heritage residential inventory inside Primăverii and Cotroceni is structurally finite, creating durable scarcity value alongside Bucharest's expanding Grade-A corporate corridor.",
    content: [
      "Residential heritage supply inside Primăverii and Cotroceni is structurally fixed, creating enduring scarcity value for restored interwar villas with private gardens, seismic upgrades, and modern geothermal infrastructure.",
      "In parallel, multinational technology, engineering, and financial groups consolidating regional hubs in Floreasca and Northern Bucharest are absorbing turnkey LEED-certified office floors ahead of broad public marketing.",
      "For private capital allocators and corporate tenants alike, Romania pairs European Union legal certainty with prime entry pricing and indicative gross yields of 5.8–7.2%—well above Western European gateway averages.",
      "Our Bucharest desk advises both private buyers evaluating restored diplomatic residences and corporate operations teams securing confidential full-plate office leases.",
    ],
    category: "Romania",
    relatedCountry: "romania",
    coverImage: "/images/news-bucharest-prime.jpg",
    coverAlt:
      "Restored Belle Époque limestone villa beside contemporary glass architecture on a tree-lined northern Bucharest avenue",
    readingTimeMinutes: 4,
    author: "Premium East8 Research Desk",
    publishedAt: "2026-11-10",
  },
  {
    id: "post-04",
    slug: "cross-border-corporate-office-leasing-checklist",
    title: "Leasing Grade-A Executive Offices Across Bucharest, DIFC & Madrid",
    excerpt:
      "A practical tenant-side guide to lease structures, turnkey fit-out negotiations, and LEED sustainability benchmarks across our three corporate corridors.",
    pullQuote:
      "Companies entering a new regional corridor lose months to fit-out delays when they evaluate shell-and-core space rather than turnkey institutional floors.",
    content: [
      "Corporate real estate decisions in Bucharest, Dubai's DIFC, and Madrid's Salamanca district differ sharply in lease term conventions, service-charge pass-throughs, and landlord fit-out contributions.",
      "In Floreasca and Northern Bucharest, modern LEED Platinum towers increasingly offer full-plate turnkey floors ready for immediate handover, minimizing capital expenditure for expanding European technology and finance groups.",
      "Inside DIFC, free-zone regulatory alignment and fitted executive suites allow wealth managers and regional headquarters to pass licensing inspections smoothly while presenting an institutional address to international clients.",
      "Working strictly on the tenant side, our corporate desks benchmark effective net rent per square meter, parking ratios, and expansion options across off-market and newly delivered floors.",
    ],
    category: "Investment Guides",
    coverImage: "/images/prop-ro-office.jpg",
    coverAlt:
      "Sunlit minimalist Grade-A corporate office suite with floor-to-ceiling glass and pale travertine reception",
    readingTimeMinutes: 5,
    author: "Premium East8 Corporate Advisory",
    publishedAt: "2026-11-04",
  },
  {
    id: "post-05",
    slug: "mallorca-vs-marbella-coastal-estate-comparison",
    title: "Mallorca vs. Marbella: Comparing Spain's Two Flagship Coastal Enclaves",
    excerpt:
      "Architectural zoning, year-round aviation access, and plot-scarcity fundamentals separating southwest Mallorca from Marbella's Golden Mile and Benahavís.",
    pullQuote:
      "Both enclaves command international liquidity, yet Mallorca trades on island zoning scarcity while Marbella offers larger contemporary plots and seamless four-season infrastructure.",
    content: [
      "Discerning buyers narrowing their Spanish search to coastal estates almost invariably weigh southwest Mallorca against the Marbella–Benahavís triangle on the Costa del Sol.",
      "Mallorca's strict coastal and Tramuntana zoning protects architectural serenity and restricts new villa inventory, underpinning resilient long-term value across Palma, Son Vida, and coastal hillside enclaves.",
      "Marbella's Golden Mile and gated estates such as Sierra Blanca and Benahavís counter with larger contemporary plots, 320+ sunny days, international schooling, and effortless year-round community infrastructure.",
      "Selecting the right enclave starts with intended usage—seasonal island retreat versus primary Mediterranean residence—and our Spanish desk structures side-by-side private tours across both regions.",
    ],
    category: "Spain",
    relatedCountry: "spain",
    coverImage: "/images/corridor-spain.jpg",
    coverAlt:
      "Minimalist Mediterranean limestone terrace overlooking the Balearic Sea in Mallorca",
    readingTimeMinutes: 5,
    author: "Premium East8 Research Desk",
    publishedAt: "2026-10-28",
  },
  {
    id: "post-06",
    slug: "virtual-architectural-walkthroughs-remote-acquisitions",
    title: "How Remote Buyers Evaluate Off-Market Estates Before Flying",
    excerpt:
      "Inside our structured pre-flight due-diligence workflow: live unedited video walkthroughs, daylight orientation checks, and local legal pre-clearance.",
    pullQuote:
      "A disciplined remote evaluation narrows twelve possibilities down to two high-conviction viewings before a buyer ever boards a flight.",
    content: [
      "Cross-border acquisitions across Romania, Dubai, and Spain rarely begin with a week of unfocused property tours. Busy principals and family offices expect clarity before committing travel time.",
      "Our regional advisors conduct live, unedited architectural video walkthroughs—examining street noise, afternoon sun orientation, mechanical rooms, finishes, and neighboring plots in real time.",
      "Paired with transparent EUR/AED yield models, service-charge schedules, and local legal title checks, remote buyers arrive on-site only to confirm conviction on shortlisted assets.",
    ],
    category: "Investment Guides",
    coverImage: "/images/prop-ro-herastrau.jpg",
    coverAlt:
      "Daylight contemporary penthouse interior with floor-to-ceiling windows overlooking green parkland",
    readingTimeMinutes: 4,
    author: "Premium East8 Private Office",
    publishedAt: "2026-10-19",
  },
];

// ======================== QUERY HELPERS ========================

export function getCountryBySlug(slug: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.slug === slug);
}

export function getPropertiesByCountry(country: CountryCode): Property[] {
  return PROPERTIES.filter((p) => p.country === country);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((p) => p.slug === slug);
}

export function getSimilarProperties(
  property: Property,
  limit = 3
): Property[] {
  return PROPERTIES.filter(
    (p) => p.country === property.country && p.id !== property.id
  ).slice(0, limit);
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

export function getRelatedBlogPosts(post: BlogPost, limit = 2): BlogPost[] {
  const sameCategory = BLOG_POSTS.filter(
    (p) => p.id !== post.id && p.category === post.category
  );
  const others = BLOG_POSTS.filter(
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

export function formatPriceAed(
  amount: number,
  transactionType?: TransactionType
): string {
  const base = `AED ${new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(amount)}`;
  return transactionType === "rent" ? `${base} / mo` : base;
}

export function formatPricePerSqm(
  priceEur: number,
  usableArea: number,
  transactionType: TransactionType
): string {
  if (!usableArea) return "";
  const perSqm = Math.round(priceEur / usableArea);
  const formatted = new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(perSqm);
  return transactionType === "rent"
    ? `${formatted} / m² / mo`
    : `${formatted} / m²`;
}

export function formatDate(isoDate: string): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(isoDate));
}
