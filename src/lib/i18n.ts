import {
  COUNTRIES,
  PROPERTY_TYPE_LABELS,
  STATUS_LABELS,
  type AreaUnit,
  type BlogPost,
  type CountryCode,
  type CountryInfo,
  type Property,
  type PropertyStatus,
  type PropertyType,
} from "@/data/content";
import type { Locale } from "@/components/PreferencesProvider";

export const LOCALIZED_PROPERTY_TYPES: Record<Locale, Record<PropertyType, string>> = {
  en: PROPERTY_TYPE_LABELS,
  ro: {
    villa: "Vilă",
    penthouse: "Penthouse",
    apartment: "Reședință",
    commercial: "Spațiu de birouri",
    hotel: "Hotel",
    land: "Teren premium",
  },
};

export const LOCALIZED_STATUS_LABELS: Record<Locale, Record<PropertyStatus, string>> = {
  en: STATUS_LABELS,
  ro: {
    exclusive: "Exclusiv",
    available: "Disponibil",
    reserved: "Rezervat",
  },
};

export const LOCALIZED_ARTICLE_CATEGORIES: Record<
  Locale,
  Record<"All" | BlogPost["category"], string>
> = {
  en: {
    All: "All",
    Romania: "Romania",
    "Dubai & UAE": "Dubai & UAE",
    Spain: "Spain",
    "Investment Guides": "Investment Guides",
  },
  ro: {
    All: "Toate",
    Romania: "România",
    "Dubai & UAE": "Dubai & EAU",
    Spain: "Spania",
    "Investment Guides": "Ghiduri de investiții",
  },
};

const RO_COUNTRIES: Record<
  CountryCode,
  Pick<
    CountryInfo,
    | "name"
    | "shortLabel"
    | "regionLabel"
    | "tagline"
    | "shortDescription"
    | "fullDescription"
    | "highlights"
  >
> = {
  romania: {
    name: "România",
    shortLabel: "România",
    regionLabel: "Europa Centrală și de Est",
    tagline:
      "Reședințe cu patrimoniu arhitectural, penthouse-uri lângă parc și birouri corporate Clasa A în București și Brașov.",
    shortDescription:
      "Primăverii, Herăstrău, Floreasca, Cotroceni și Brașov — siguranță juridică în Uniunea Europeană, capital rezidențial prime și etaje de birouri executive.",
    fullDescription: [
      "Nordul Bucureștiului îmbină raritatea patrimoniului arhitectural interbelic din Primăverii și Cotroceni cu reședințe contemporane cu densitate redusă la marginea Parcului Herăstrău și a zonei de business Floreasca.",
      "Pentru cumpărători privați, investitori și chiriași corporate care își extind sediile regionale, România oferă claritate juridică europeană, prețuri de intrare competitive în segmentul prime și o piață rezilientă de birouri Clasa A.",
    ],
    highlights: [
      {
        label: "Randamente chirii prime",
        value: "5,8–7,2%",
        detail: "Reședințe în nordul Bucureștiului și etaje corporate Clasa A",
      },
      {
        label: "Zone de referință",
        value: "5 cartiere",
        detail: "Primăverii, Herăstrău, Floreasca, Cotroceni și Brașov",
      },
      {
        label: "Închirieri corporate",
        value: "LEED Clasa A",
        detail: "Etaje de birouri la cheie pentru sedii regionale",
      },
      {
        label: "Cadrul de proprietate",
        value: "Titlu UE",
        detail: "Achiziție directă și clară pentru cumpărători europeni și internaționali",
      },
    ],
  },
  uae: {
    name: "EAU — Dubai",
    shortLabel: "EAU · Dubai",
    regionLabel: "Orientul Mijlociu",
    tagline:
      "Vile freehold pe malul apei, penthouse-uri în Downtown și birouri executive în DIFC, fără impozit pe venitul personal.",
    shortDescription:
      "Palm Jumeirah, Downtown Dubai, Dubai Hills Estate, Dubai Marina și DIFC — proprietate fără taxe pe venit, eligibilitate Golden Visa și randamente nete verificate.",
    fullDescription: [
      "Dubai rămâne un coridor de prim rang pentru conservarea capitalului internațional și venituri nete din chirii, reunind proprietăți cu plajă privată pe Palm Jumeirah, reședințe boutique la înălțime în Downtown și vile cu grădini în Dubai Hills Estate.",
      "Biroul nostru pentru EAU filtrează lansările de volum mare pentru a se concentra strict pe terenuri rare pe malul apei, reședințe de brand la cheie și spații comerciale instituționale în DIFC.",
    ],
    highlights: [
      {
        label: "Regim fiscal personal",
        value: "0%",
        detail: "Fără impozit pe venitul personal sau câștig de capital rezidențial",
      },
      {
        label: "Golden Visa EAU",
        value: "10 ani",
        detail: "Eligibilitate pentru rezidență pe termen lung peste 2 mil. AED (~500.000 €)",
      },
      {
        label: "Randamente nete verificate",
        value: "6–9%",
        detail: "Proprietăți selectate pe malul apei, în Downtown și închiriere executive",
      },
      {
        label: "Transparență valutară",
        value: "EUR & AED",
        detail: "Evaluare în două monede și transferuri protejate prin cont escrow DLD",
      },
    ],
  },
  spain: {
    name: "Spania",
    shortLabel: "Spania",
    regionLabel: "Europa de Vest · Mediterana",
    tagline:
      "Vile mediteraneene însorite în Marbella și Mallorca, alături de reședințe neoclasice în Madrid Salamanca.",
    shortDescription:
      "Marbella Golden Mile, Benahavís, Madrid Salamanca și Mallorca — stil de viață mediteranean tot anul, lichiditate internațională ridicată și asistență completă NIE.",
    fullDescription: [
      "De la vile din piatră naturală în ansambluri securizate cu vedere spre Marbella Golden Mile și Benahavís, până la reședințe luminoase pe Calle Serrano din Madrid și refugii de coastă în Mallorca, Spania îmbină calitatea durabilă a vieții cu o lichiditate internațională solidă.",
      "Fiecare achiziție este coordonată integral alături de consilieri juridici locali, înregistrare NIE, deschidere bancară și vizionări private la fața locului.",
    ],
    highlights: [
      {
        label: "Zone de referință",
        value: "4 coridoare",
        detail: "Marbella Golden Mile, Benahavís, Madrid Salamanca și Mallorca",
      },
      {
        label: "Asistență la achiziție",
        value: "NIE complet",
        detail: "Coordonare număr fiscal, verificare juridică și suport notarial",
      },
      {
        label: "Lichiditate la revânzare",
        value: "Cerere ridicată",
        detail: "Cerere constantă din partea cumpărătorilor privați europeni și internaționali",
      },
      {
        label: "Climă și stil de viață",
        value: "320+ zile",
        detail: "Viață pe coastă tot anul, cu conexiuni aeriene directe în Europa",
      },
    ],
  },
};

export function getLocalizedCountry(country: CountryInfo, locale: Locale): CountryInfo {
  if (locale === "en") return country;
  return { ...country, ...RO_COUNTRIES[country.code] };
}

export function getLocalizedCountries(locale: Locale): CountryInfo[] {
  return COUNTRIES.map((country) => getLocalizedCountry(country, locale));
}

export function getLocalizedCountryByCode(code: CountryCode, locale: Locale): CountryInfo {
  const country = COUNTRIES.find((item) => item.code === code) ?? COUNTRIES[0];
  return getLocalizedCountry(country, locale);
}

export function formatListingCount(count: number, locale: Locale): string {
  if (locale === "ro") {
    if (count === 1) return "1 proprietate";
    return `${count} proprietăți`;
  }
  return count === 1 ? "1 listing" : `${count} listings`;
}

export function formatResultCount(count: number, locale: Locale): string {
  if (locale === "ro") {
    return count === 1 ? "1 rezultat" : `${count} rezultate`;
  }
  return count === 1 ? "1 result" : `${count} results`;
}

export const MESSAGES = {
  en: {
    nav: {
      primaryNav: "Primary navigation",
      mobileNav: "Mobile navigation",
      countries: "Countries",
      properties: "Properties",
      officeSpace: "Office Space",
      insights: "Insights",
      about: "About",
      contact: "Contact",
      admin: "Admin",
      adminDashboard: "Admin dashboard",
      savedLabel: (count: number) => `Saved properties (${count})`,
      openMenu: "Open menu",
      closeMenu: "Close menu",
      selectCountry: "Select a Country",
      allProperties: "All Properties",
      corporateOfficeSpace: "Corporate Office Space",
      savedProperties: "Saved Properties",
      privateConsultation: "Private Consultation",
      preferences: "Preferences",
      language: "Language",
      theme: "Appearance",
      lightMode: "Light",
      darkMode: "Dark",
      switchToDark: "Switch to dark theme for accessibility",
      switchToLight: "Switch to light theme",
      switchLanguage: "Select language",
    },
    footer: {
      tagline:
        "Curated international real estate and market intelligence exclusively for buyers and investors across Romania, UAE (Dubai), and Spain, and corporate office tenants in Romania and Dubai.",
      countries: "Countries",
      portfolio: "Portfolio",
      allProperties: "All Properties",
      residencesForSale: "Residences for Sale",
      primeRentals: "Prime Rentals",
      corporateOfficeSpace: "Corporate Office Space",
      advisory: "Advisory",
      insightsResearch: "Insights & Research",
      aboutBrand: "About Premium East8",
      privateConsultation: "Private Consultation",
      legal: "Legal",
      gdpr: "GDPR",
      cookiePolicy: "Cookie Policy",
      anpc: "ANPC",
      copyright:
        "© 2026 Premium East8 — Real Estate Since 2004. Buyer & corporate tenant advisory.",
    },
    home: {
      heading: "Choose a country to explore curated residences and offices.",
      subtitle:
        "Private residential acquisitions across Romania, UAE (Dubai), and Spain, with prime rentals and Grade-A corporate office leases in Romania and Dubai—advised exclusively for buyers, investors, and tenants.",
      browseAll: (count: number) => `Browse All Properties (${count})`,
      officeLeasing: "Office Leasing",
      explore: (shortLabel: string) => `Explore ${shortLabel}`,
    },
    countryPage: {
      breadcrumbCountries: "Countries",
      buyIn: (shortLabel: string) => `Buy in ${shortLabel}`,
      buySubtitle: "Villas, penthouses & residences",
      primeRentals: "Prime Rentals",
      rentSubtitle: "Turnkey residential leases",
      corporateOfficeSpace: "Corporate Office Space",
      officeSubtitle: "Grade-A executive floors for rent",
      hotelInvestments: "Hotels – Hospitality Investments",
      hotelSubtitle: "Hotels & hospitality assets for sale",
      marketOverviewHeading: "Market overview & prime enclaves",
      exploreByEnclave: "Explore by Enclave",
      keyFundamentals: "Key Market Fundamentals",
      curatedPortfolio: (shortLabel: string) => `Curated portfolio in ${shortLabel}`,
      showingCount: (shown: number, total: number, saleOnly: boolean) =>
        `Showing ${shown} of ${total} vetted ${saleOnly ? "listings for sale" : "residential and corporate listings"}.`,
      viewAllCount: (total: number) => `View all ${total} properties`,
      emptyListings: (shortLabel: string) =>
        `No active listings are currently published in ${shortLabel}.`,
      regionalInsightsHeading: (shortLabel: string) =>
        `${shortLabel} & Cross-Border Insights`,
      regionalInsightsDescription:
        "Market research, acquisition frameworks, and corporate leasing notes relevant to this corridor.",
      regionalInsightsSaleOnly: "Market research and acquisition frameworks relevant to this corridor.",
      speakWith: (name: string) => `Speak with ${name}`,
      advisorNote: (shortLabel: string) =>
        `Arrange a confidential consultation, request unadvertised inventory, or schedule a private viewing with your advisor for ${shortLabel}.`,
      scheduleConsultation: "Schedule Consultation",
      exploreOtherMarkets: "Explore our other markets:",
    },
    searchBar: {
      mandateType: "Mandate type",
      buy: "Buy",
      rent: "Rent",
      officeSpace: "Office Space",
      hotels: "Hotels",
      areaLabel: "Enclave or district",
      allBusinessDistricts: "All business districts",
      allEnclaves: "All enclaves & districts",
      propertyTypeLabel: "Property type",
      allPropertyTypes: "All property types",
      searchProperties: "Search properties",
      search: "Search",
    },
    catalog: {
      searchPlaceholder: "City, enclave, or reference ID",
      searchAria: "Search by city, enclave, or reference",
      filterByCountry: "Filter by country",
      allCountries: "All Countries",
      filterByMandate: "Filter by mandate",
      buyAndRent: "Buy & Rent",
      buy: "Buy",
      rent: "Rent",
      filterByType: "Filter by property type",
      allTypesSelect: "All property types",
      filters: "Filters",
      saved: "Saved",
      savedHeading: "Saved properties",
      officeHeading: (countryName: string | null) =>
        `Corporate office space${countryName ? ` in ${countryName}` : ""}`,
      hotelHeading: (countryName: string | null) =>
        `Hotels – Hospitality Investments${countryName ? ` in ${countryName}` : ""}`,
      rentHeading: (countryName: string | null) =>
        `Properties for rent${countryName ? ` in ${countryName}` : ""}`,
      saleHeading: (countryName: string | null) =>
        `Properties for sale${countryName ? ` in ${countryName}` : ""}`,
      countryHeading: (countryName: string) => `Properties in ${countryName}`,
      defaultHeading: "International portfolio",
      resetAllFilters: "Reset all filters",
      enclaveChip: (area: string) => `Enclave: ${area}`,
      filterByEnclave: "Filter by enclave",
      sortBy: "Sort by",
      sortNewest: "Newest first",
      sortPriceAsc: "Price ascending",
      sortPriceDesc: "Price descending",
      sortAreaDesc: "Living area descending",
      layoutView: "Layout view",
      grid: "Grid",
      list: "List",
      split: "Split",
      mapOnly: "Map",
      showMap: "Show map",
      showList: "Show list",
      searchThisArea: "Search this area",
      mapAreaActive: "Map area active",
      clearMapArea: "Clear area",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      fitListings: "Fit all listings",
      closePreview: "Close property preview",
      emptyMapArea: "No listings in this map area",
      emptyMapAreaBody: "Zoom out, pan the map, or clear the map filter to view more properties.",
      emptySavedTitle: "No saved properties yet",
      emptyFilteredTitle: "No public listings match these exact criteria",
      emptySavedBody:
        "Select the heart icon on any residence or corporate office suite to shortlist it for comparison.",
      emptyFilteredBody:
        "Adjust your filters or speak directly with Elena Miu—additional off-market residences and office floors are available on private request.",
      showAllProperties: "Show All Properties",
      requestPrivateSourcing: "Request Private Sourcing",
      closeFilters: "Close filters",
      mandate: "Mandate",
      all: "All",
      propertyType: "Property Type",
      allTypes: "All Types",
      priceRangeEur: "Price Range (EUR)",
      minEur: "Minimum €",
      maxEur: "Maximum €",
      noMin: "No min",
      noMax: "No max",
      minLivingArea: (unit: AreaUnit) => `Minimum Living Area (${unit})`,
      areaPlaceholder: (unit: AreaUnit) => (unit === "sqft" ? "e.g. 1500" : "e.g. 300"),
      roomsSuites: "Rooms / Suites",
      bathrooms: "Bathrooms",
      any: "Any",
      exclusiveOnly: "Show Exclusive off-market listings only",
      reset: "Reset",
      showCount: (count: number) =>
        `Show ${count} ${count === 1 ? "property" : "properties"}`,
    },
    propertyCard: {
      officeLease: "Office Lease",
      officeSale: "Office Sale",
      removeFromSaved: "Remove from saved",
      saveProperty: "Save property",
      monthlyLease: "Monthly Lease",
      price: "Price",
      suites: "Suites",
      rooms: "Rooms",
      baths: "Baths",
      usableArea: "usable area",
      usableAreaOptions: "usable area options",
      plot: "Plot",
      viewDetails: "View Details",
    },
    propertyDetail: {
      backToPortfolio: (shortLabel: string) => `Back to ${shortLabel} Portfolio`,
      corporateOfficeLease: "Corporate Office Lease",
      corporateOfficeSale: "Corporate Office Sale",
      propertyLocation: "Property location",
      suites: "Suites",
      rooms: "Rooms",
      bathrooms: "Bathrooms",
      livingArea: "Living area",
      usableAreaSpec: "Usable area",
      usableAreaOptions: "Usable area options",
      plot: "Plot",
      built: "Built",
      description: "Description",
      featuresAmenities: "Features & Amenities",
      propertyDetails: "Property Details",
      referenceId: "Reference ID",
      mandate: "Mandate",
      forSale: "For Sale",
      forRent: "For Rent / Lease",
      assetClass: "Asset Class",
      status: "Status",
      country: "Country",
      district: "District",
      usableArea: "Usable Area",
      plotArea: "Plot Area",
      floor: "Floor",
      yearBuilt: "Year Built",
      locationHeading: "Location",
      openInMaps: "Open in Google Maps",
      recenterMap: "Center on property",
      approximateLocationNote:
        "Approximate neighborhood location shown. Exact address is shared upon private inquiry.",
      similarHeading: "Similar Properties",
      similarOfficeHeading: "Similar Office Spaces",
      similarSubtitle: (
        isOffice: boolean,
        transaction: "sale" | "rent",
        location: string
      ) => {
        const subject = isOffice ? "Office spaces" : "Properties";
        const purpose = transaction === "rent" ? "for rent" : "for sale";
        return `${subject} ${purpose} in ${location}`;
      },
      viewAllSimilar: "Explore All Similar",
      morePropertiesIn: (shortLabel: string) => `More properties in ${shortLabel}`,
      viewAllCountry: (shortLabel: string) => `View all ${shortLabel} listings`,
      share: "Share",
      save: "Save",
      saved: "Saved",
      linkCopied: "Link copied",
      linkCopyFailed: "Couldn’t copy the link. Copy it from your address bar.",
      allPhotos: (count: number) => `All photos (${count})`,
      allMedia: (count: number) => `Photos & videos (${count})`,
      videoLabel: "Video",
      viewVideo: (idx: number) => `View video ${idx}`,
      photoGalleryAria: (title: string) => `${title} photo gallery`,
      closeGallery: "Close photo gallery",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      resetZoom: "Reset zoom",
      prevPhoto: "Previous photo",
      nextPhoto: "Next photo",
      viewPhoto: (idx: number) => `View photo ${idx}`,
      inquiryReceived: "Inquiry received",
      inquiryThanks: (name: string, refCode: string) =>
        `Thank you, ${name}. We received your private viewing request for `,
      inquiryThanksSuffix: (refCode: string) => `${refCode}.`,
      sendAnotherNote: "Send another note",
      fullName: "Full name",
      yourNamePlaceholder: "Your name",
      emailAddress: "Email address",
      emailPlaceholder: "name@company.com",
      messageOptional: "Message (optional)",
      messagePlaceholder: "Preferred dates, floor plans, or yield breakdown...",
      sending: "Sending…",
      requestDetails: "Request Details",
      propertyReference: "Property Reference:",
    },
    insights: {
      defaultHeading: "Insights & Market Intelligence",
      defaultDescription:
        "Research notes on rental yields and cross-border residency and tax frameworks across Romania, Dubai, and Spain, and prime office leasing in Romania and Dubai.",
      hubDescription:
        "Research briefings on rental yields and residency and tax frameworks across Romania, UAE (Dubai), and Spain, and Grade-A corporate leasing in Romania and Dubai.",
      allInsights: "All Insights",
      filterByMarket: "Filter Insights by market",
      emptyCategory: "No Insights briefings are currently published in this category.",
      minRead: (min: number) => `${min} min read`,
      minShort: (min: number) => `${min} min`,
      readBriefing: "Read briefing",
      readFullBriefing: "Read full briefing",
      read: "Read",
      moreBriefings: "More Briefings",
      backToInsights: "Back to Insights",
      onThisPage: "On This Page",
      requestBriefingTitle: "Request tailored market briefing",
      requestBriefingBody:
        "Discuss yield models, residency or NIE structuring, or current off-market availability directly with Elena Miu.",
      speakWithAdvisor: "Speak with an Advisor",
      explorePortfolio: (category: string) => `Explore ${category} Portfolio`,
      relatedInsights: "Related Insights",
    },
    about: {
      heading:
        "Cross-border advisory structured exclusively for buyers and tenants.",
      p1: "Active in real estate since 2004, Premium East8 operates across three complementary markets—Romania, the United Arab Emirates (Dubai), and Spain—connecting discerning buyers, international investors, and corporate tenants with vetted residences in all three and Grade-A office floors in Romania and Dubai.",
      p2: "Elena Miu builds each shortlist around your requirements and explains local market conditions, EUR/AED pricing, and the steps involved in a cross-border purchase or lease.",
      whoWeAdvise: "Who we advise",
      mandates: [
        {
          title: "Luxury Real Estate Investors",
          description:
            "Comparative yield evaluation, service-charge auditing, residency and tax context (UAE Golden Visa, Spanish NIE, EU ownership), and discreet access to low-supply residences and income assets.",
          href: "/properties?transaction=sale",
          linkLabel: "Explore acquisitions",
        },
        {
          title: "Private Residential Buyers & Tenants",
          description:
            "Tailored residential sourcing across heritage villas in Primăverii, waterfront estates on Palm Jumeirah, Mediterranean retreats in Marbella and Mallorca, and turnkey urban apartments.",
          href: "/properties",
          linkLabel: "Browse residences",
        },
        {
          title: "Companies Leasing Office Space",
          description:
            "Dedicated tenant representation for regional headquarters, investment firms, and multinational teams securing turnkey Grade-A office floors in Bucharest and DIFC Dubai.",
          href: "/properties?type=commercial&transaction=rent",
          linkLabel: "View office spaces",
        },
      ],
      oneAdvisorHeading: "One advisor across three markets",
      oneAdvisorSubtitle:
        "Elena Miu advises buyers and investors across Romania, the UAE, and Spain, and corporate tenants in Romania and the UAE.",
      scheduleConsultation: "Schedule a Consultation",
      enterCountry: (shortLabel: string) => `Enter ${shortLabel}`,
    },
    contact: {
      heading: "Private Consultation",
      subtitle:
        "Contact Elena Miu for a private viewing or property acquisition inquiry in Romania, the UAE, or Spain, or a corporate office search in Romania or the UAE.",
      yourAdvisor: "Your Advisor",
      directContact: "Direct Contact",
      socials: "Socials",
      submittedHeading: "Consultation request logged",
      submittedBody: (name: string, countryName: string) =>
        `Thank you, ${name}. We received your consultation request for ${countryName}.`,
      submitAnother: "Submit another inquiry",
      formHeading: "Schedule a Private Briefing",
      formSubtitle:
        "Exclusively for residential buyers, real estate investors, and corporate office tenants.",
      yourRequirement: "Your Requirement",
      mandateInvestor: "Investment Portfolio",
      mandateIndividual: "Private Residence",
      mandateCorporate: "Office Space (Rent)",
      targetCountry: "Target Country",
      fullName: "Full Name",
      namePlaceholder: "Alexandru Popescu",
      directEmail: "Direct Email",
      emailPlaceholder: "name@company.com",
      mandateBrief: "Mandate Brief (Optional)",
      notesPlaceholder: (unit: AreaUnit) =>
        `Preferred enclaves, target EUR/AED budget, size in ${unit}, or timeline...`,
      footerNote: "Elena Miu will respond using the email you provide.",
      sending: "Sending…",
      requestBriefing: "Request Briefing",
    },
    notFound: {
      heading: "Page not found",
      description:
        "The destination, property dossier, or briefing you requested is no longer available at this address.",
      selectCountry: "Select a Country",
      browseProperties: "Browse Properties",
    },
  },
  ro: {
    nav: {
      primaryNav: "Navigare principală",
      mobileNav: "Navigare mobilă",
      countries: "Țări",
      properties: "Proprietăți",
      officeSpace: "Birouri",
      insights: "Analize",
      about: "Despre",
      contact: "Contact",
      admin: "Admin",
      adminDashboard: "Panou administrare",
      savedLabel: (count: number) => `Proprietăți salvate (${count})`,
      openMenu: "Deschide meniul",
      closeMenu: "Închide meniul",
      selectCountry: "Alege o țară",
      allProperties: "Toate proprietățile",
      corporateOfficeSpace: "Spații de birouri",
      savedProperties: "Proprietăți salvate",
      privateConsultation: "Consultație privată",
      preferences: "Preferințe",
      language: "Limbă",
      theme: "Aspect",
      lightMode: "Luminos",
      darkMode: "Întunecat",
      switchToDark: "Comută la tema întunecată pentru accesibilitate",
      switchToLight: "Comută la tema luminoasă",
      switchLanguage: "Selectează limba",
    },
    footer: {
      tagline:
        "Proprietăți internaționale selectate și analize de piață, dedicate exclusiv cumpărătorilor și investitorilor din România, EAU (Dubai) și Spania, precum și chiriașilor corporate din România și Dubai.",
      countries: "Țări",
      portfolio: "Portofoliu",
      allProperties: "Toate proprietățile",
      residencesForSale: "Reședințe de vânzare",
      primeRentals: "Închirieri premium",
      corporateOfficeSpace: "Spații de birouri",
      advisory: "Consultanță",
      insightsResearch: "Analize & Cercetare",
      aboutBrand: "Despre Premium East8",
      privateConsultation: "Consultație privată",
      legal: "Legal",
      gdpr: "GDPR",
      cookiePolicy: "Politica de cookie-uri",
      anpc: "ANPC",
      copyright:
        "© 2026 Premium East8 — Imobiliare din 2004. Consultanță pentru cumpărători și chiriași corporate.",
    },
    home: {
      heading:
        "Alege o țară pentru a explora reședințe și spații de birouri selectate.",
      subtitle:
        "Achiziții rezidențiale private în România, EAU (Dubai) și Spania, închirieri premium și birouri corporate Clasa A în România și Dubai — consultanță exclusiv pentru cumpărători, investitori și chiriași.",
      browseAll: (count: number) => `Vezi toate proprietățile (${count})`,
      officeLeasing: "Închiriere birouri",
      explore: (shortLabel: string) => `Explorează ${shortLabel}`,
    },
    countryPage: {
      breadcrumbCountries: "Țări",
      buyIn: (shortLabel: string) => `Cumpără în ${shortLabel}`,
      buySubtitle: "Vile, penthouse-uri și reședințe",
      primeRentals: "Închirieri premium",
      rentSubtitle: "Proprietăți rezidențiale la cheie",
      corporateOfficeSpace: "Spații de birouri",
      officeSubtitle: "Etaje executive Clasa A de închiriat",
      hotelInvestments: "Hoteluri – Investiții în ospitalitate",
      hotelSubtitle: "Hoteluri și active de ospitalitate de vânzare",
      marketOverviewHeading: "Prezentarea pieței și zone de referință",
      exploreByEnclave: "Explorează după zonă",
      keyFundamentals: "Indicatori cheie ai pieței",
      curatedPortfolio: (shortLabel: string) => `Portofoliu selectat în ${shortLabel}`,
      showingCount: (shown: number, total: number, saleOnly: boolean) =>
        `Se afișează ${shown} din ${total} proprietăți ${saleOnly ? "de vânzare" : "rezidențiale și corporate"} verificate.`,
      viewAllCount: (total: number) => `Vezi toate cele ${total} proprietăți`,
      emptyListings: (shortLabel: string) =>
        `Momentan nu sunt publicate proprietăți active în ${shortLabel}.`,
      regionalInsightsHeading: (shortLabel: string) =>
        `Analize ${shortLabel} și piețe internaționale`,
      regionalInsightsDescription:
        "Cercetare de piață, cadre de achiziție și note despre închirieri corporate relevante pentru această piață.",
      regionalInsightsSaleOnly: "Cercetare de piață și cadre de achiziție relevante pentru această piață.",
      speakWith: (name: string) => `Discută cu ${name}`,
      advisorNote: (shortLabel: string) =>
        `Programează o consultație confidențială, solicită oferte off-market sau stabilește o vizionare privată pentru ${shortLabel}.`,
      scheduleConsultation: "Programează consultație",
      exploreOtherMarkets: "Explorează celelalte piețe:",
    },
    searchBar: {
      mandateType: "Tip solicitare",
      buy: "Cumpărare",
      rent: "Închiriere",
      officeSpace: "Birouri",
      hotels: "Hoteluri",
      areaLabel: "Zonă sau cartier",
      allBusinessDistricts: "Toate zonele de business",
      allEnclaves: "Toate zonele și cartierele",
      propertyTypeLabel: "Tip proprietate",
      allPropertyTypes: "Toate tipurile",
      searchProperties: "Caută proprietăți",
      search: "Caută",
    },
    catalog: {
      searchPlaceholder: "Oraș, zonă sau cod referință",
      searchAria: "Caută după oraș, zonă sau cod referință",
      filterByCountry: "Filtrează după țară",
      allCountries: "Toate țările",
      filterByMandate: "Filtrează după tranzacție",
      buyAndRent: "Vânzare & Chirie",
      buy: "Cumpărare",
      rent: "Închiriere",
      filterByType: "Filtrează după tip proprietate",
      allTypesSelect: "Toate tipurile",
      filters: "Filtre",
      saved: "Salvate",
      savedHeading: "Proprietăți salvate",
      officeHeading: (countryName: string | null) =>
        `Spații de birouri${countryName ? ` în ${countryName}` : ""}`,
      hotelHeading: (countryName: string | null) =>
        `Hoteluri – Investiții în ospitalitate${countryName ? ` în ${countryName}` : ""}`,
      rentHeading: (countryName: string | null) =>
        `Proprietăți de închiriat${countryName ? ` în ${countryName}` : ""}`,
      saleHeading: (countryName: string | null) =>
        `Proprietăți de vânzare${countryName ? ` în ${countryName}` : ""}`,
      countryHeading: (countryName: string) => `Proprietăți în ${countryName}`,
      defaultHeading: "Portofoliu internațional",
      resetAllFilters: "Resetează filtrele",
      enclaveChip: (area: string) => `Zonă: ${area}`,
      filterByEnclave: "Filtrează după zonă",
      sortBy: "Sortează după",
      sortNewest: "Cele mai noi",
      sortPriceAsc: "Preț crescător",
      sortPriceDesc: "Preț descrescător",
      sortAreaDesc: "Suprafață descrescătoare",
      layoutView: "Mod afișare",
      grid: "Grilă",
      list: "Listă",
      split: "Hartă",
      mapOnly: "Hartă",
      showMap: "Arată harta",
      showList: "Arată lista",
      searchThisArea: "Caută în această zonă",
      mapAreaActive: "Filtru hartă activ",
      clearMapArea: "Resetează zona",
      zoomIn: "Apropie",
      zoomOut: "Depărtează",
      fitListings: "Încadrează proprietățile",
      closePreview: "Închide previzualizarea",
      emptyMapArea: "Nicio proprietate în această zonă a hărții",
      emptyMapAreaBody: "Depărtează, mută harta sau resetează filtrul hărții pentru a vedea mai multe proprietăți.",
      emptySavedTitle: "Nu ai încă proprietăți salvate",
      emptyFilteredTitle: "Nicio proprietate publică nu corespunde acestor criterii",
      emptySavedBody:
        "Apasă pictograma inimă pe orice reședință sau spațiu de birouri pentru a o adăuga în lista scurtă.",
      emptyFilteredBody:
        "Ajustează filtrele sau discută direct cu Elena Miu — proprietăți suplimentare off-market sunt disponibile la cerere privată.",
      showAllProperties: "Arată toate proprietățile",
      requestPrivateSourcing: "Solicită căutare privată",
      closeFilters: "Închide filtrele",
      mandate: "Tranzacție",
      all: "Toate",
      propertyType: "Tip proprietate",
      allTypes: "Toate tipurile",
      priceRangeEur: "Interval de preț (EUR)",
      minEur: "Minim €",
      maxEur: "Maxim €",
      noMin: "Fără minim",
      noMax: "Fără maxim",
      minLivingArea: (unit: AreaUnit) => `Suprafață utilă minimă (${unit})`,
      areaPlaceholder: (unit: AreaUnit) => (unit === "sqft" ? "ex. 1500" : "ex. 300"),
      roomsSuites: "Camere / Birouri",
      bathrooms: "Băi",
      any: "Toate",
      exclusiveOnly: "Afișează doar proprietăți Exclusive",
      reset: "Resetează",
      showCount: (count: number) =>
        `Afișează ${count} ${count === 1 ? "proprietate" : "proprietăți"}`,
    },
    propertyCard: {
      officeLease: "Închiriere birou",
      officeSale: "Vânzare birou",
      removeFromSaved: "Elimină din salvate",
      saveProperty: "Salvează proprietatea",
      monthlyLease: "Chirie lunară",
      price: "Preț",
      suites: "Birouri",
      rooms: "Camere",
      baths: "Băi",
      usableArea: "suprafață utilă",
      usableAreaOptions: "opțiuni suprafață utilă",
      plot: "Teren",
      viewDetails: "Vezi detalii",
    },
    propertyDetail: {
      backToPortfolio: (shortLabel: string) => `Înapoi la portofoliul ${shortLabel}`,
      corporateOfficeLease: "Închiriere birou corporate",
      corporateOfficeSale: "Vânzare birou corporate",
      propertyLocation: "Localizare proprietate",
      suites: "Birouri",
      rooms: "Camere",
      bathrooms: "Băi",
      livingArea: "Suprafață utilă",
      usableAreaSpec: "Suprafață utilă",
      usableAreaOptions: "Opțiuni suprafață utilă",
      plot: "Teren",
      built: "An construcție",
      description: "Descriere",
      featuresAmenities: "Dotări și facilități",
      propertyDetails: "Detalii proprietate",
      referenceId: "Cod referință",
      mandate: "Tranzacție",
      forSale: "De vânzare",
      forRent: "De închiriat",
      assetClass: "Tip proprietate",
      status: "Status",
      country: "Țară",
      district: "Zonă",
      usableArea: "Suprafață utilă",
      plotArea: "Suprafață teren",
      floor: "Etaj",
      yearBuilt: "An construcție",
      locationHeading: "Localizare",
      openInMaps: "Deschide în Google Maps",
      recenterMap: "Centrează pe proprietate",
      approximateLocationNote:
        "Locație orientativă în zonă. Adresa exactă este comunicată la solicitarea unei vizionări.",
      similarHeading: "Proprietăți similare",
      similarOfficeHeading: "Spații de birouri similare",
      similarSubtitle: (
        isOffice: boolean,
        transaction: "sale" | "rent",
        location: string
      ) => {
        const subject = isOffice ? "Spații de birouri" : "Proprietăți";
        const purpose = transaction === "rent" ? "de închiriat" : "de vânzare";
        return `${subject} ${purpose} în ${location}`;
      },
      viewAllSimilar: "Vezi toate similare",
      morePropertiesIn: (shortLabel: string) => `Mai multe proprietăți în ${shortLabel}`,
      viewAllCountry: (shortLabel: string) => `Vezi toate proprietățile din ${shortLabel}`,
      share: "Distribuie",
      save: "Salvează",
      saved: "Salvat",
      linkCopied: "Link copiat",
      linkCopyFailed: "Nu s-a putut copia linkul. Copiază-l din bara de adrese.",
      allPhotos: (count: number) => `Toate fotografiile (${count})`,
      allMedia: (count: number) => `Foto & video (${count})`,
      videoLabel: "Video",
      viewVideo: (idx: number) => `Vezi videoclipul ${idx}`,
      photoGalleryAria: (title: string) => `Galerie foto ${title}`,
      closeGallery: "Închide galeria foto",
      zoomIn: "Mărește",
      zoomOut: "Micșorează",
      resetZoom: "Resetează zoom-ul",
      prevPhoto: "Fotografia anterioară",
      nextPhoto: "Fotografia următoare",
      viewPhoto: (idx: number) => `Vezi fotografia ${idx}`,
      inquiryReceived: "Solicitare înregistrată",
      inquiryThanks: (name: string) =>
        `Mulțumim, ${name}. Am primit solicitarea ta de vizionare privată pentru `,
      inquiryThanksSuffix: (refCode: string) => `${refCode}.`,
      sendAnotherNote: "Trimite un alt mesaj",
      fullName: "Nume complet",
      yourNamePlaceholder: "Numele tău",
      emailAddress: "Adresă de email",
      emailPlaceholder: "nume@companie.ro",
      messageOptional: "Mesaj (opțional)",
      messagePlaceholder: "Date preferate, planuri de etaj sau detalii de randament...",
      sending: "Se trimite…",
      requestDetails: "Solicită detalii",
      propertyReference: "Cod proprietate:",
    },
    insights: {
      defaultHeading: "Analize & Informații de Piață",
      defaultDescription:
        "Note de cercetare privind randamentele din chirii, rezidența și fiscalitatea transfrontalieră în România, Dubai și Spania, precum și piața de birouri prime din România și Dubai.",
      hubDescription:
        "Analize privind randamentele chiriilor, rezidența și cadrul fiscal în România, EAU (Dubai) și Spania, precum și închirierea birourilor Clasa A în România și Dubai.",
      allInsights: "Toate analizele",
      filterByMarket: "Filtrează analizele după piață",
      emptyCategory: "Momentan nu există analize publicate în această categorie.",
      minRead: (min: number) => `${min} min citire`,
      minShort: (min: number) => `${min} min`,
      readBriefing: "Citește analiza",
      readFullBriefing: "Citește analiza completă",
      read: "Citește",
      moreBriefings: "Mai multe analize",
      backToInsights: "Înapoi la Analize",
      onThisPage: "Pe această pagină",
      requestBriefingTitle: "Solicită o analiză personalizată",
      requestBriefingBody:
        "Discută modele de randament, rezidență sau NIE, ori disponibilități off-market direct cu Elena Miu.",
      speakWithAdvisor: "Discută cu consultantul",
      explorePortfolio: (category: string) => `Explorează portofoliul ${category}`,
      relatedInsights: "Analize similare",
    },
    about: {
      heading:
        "Consultanță imobiliară internațională dedicată exclusiv cumpărătorilor și chiriașilor.",
      p1: "Activă în domeniul imobiliar din 2004, Premium East8 operează pe trei piețe complementare — România, Emiratele Arabe Unite (Dubai) și Spania — conectând cumpărători exigenți, investitori internaționali și chiriași corporate cu reședințe verificate pe toate cele trei piețe și cu spații de birouri Clasa A în România și Dubai.",
      p2: "Elena Miu construiește fiecare selecție în jurul cerințelor tale și clarifică condițiile locale de piață, prețurile în EUR/AED și pașii necesari unei achiziții sau închirieri internaționale.",
      whoWeAdvise: "Pe cine consiliem",
      mandates: [
        {
          title: "Investitori în imobiliare de lux",
          description:
            "Evaluare comparativă a randamentelor, verificarea costurilor de mentenanță, context fiscal și de rezidență (UAE Golden Visa, NIE Spania, proprietate UE) și acces discret la proprietăți cu ofertă limitată.",
          href: "/properties?transaction=sale",
          linkLabel: "Explorează achiziții",
        },
        {
          title: "Cumpărători și chiriași rezidențiali",
          description:
            "Căutare rezidențială personalizată pentru vile de patrimoniu în Primăverii, proprietăți pe malul apei în Palm Jumeirah, reședințe mediteraneene în Marbella și Mallorca și apartamente urbane la cheie.",
          href: "/properties",
          linkLabel: "Vezi reședințele",
        },
        {
          title: "Companii în căutare de birouri",
          description:
            "Reprezentare dedicată chiriașilor pentru sedii regionale, fonduri de investiții și echipe internaționale care caută etaje de birouri Clasa A în București și DIFC Dubai.",
          href: "/properties?type=commercial&transaction=rent",
          linkLabel: "Vezi spațiile de birouri",
        },
      ],
      oneAdvisorHeading: "Un singur consultant pe trei piețe",
      oneAdvisorSubtitle:
        "Elena Miu consiliază cumpărători și investitori în România, EAU și Spania, precum și chiriași corporate în România și EAU.",
      scheduleConsultation: "Programează o consultație",
      enterCountry: (shortLabel: string) => `Intră în ${shortLabel}`,
    },
    contact: {
      heading: "Consultație privată",
      subtitle:
        "Contactează-o pe Elena Miu pentru o vizionare privată sau o achiziție imobiliară în România, EAU sau Spania ori pentru căutarea de spații de birouri în România sau EAU.",
      yourAdvisor: "Consultantul tău",
      directContact: "Contact direct",
      socials: "Rețele sociale",
      submittedHeading: "Solicitare de consultație înregistrată",
      submittedBody: (name: string, countryName: string) =>
        `Mulțumim, ${name}. Am primit solicitarea ta de consultație pentru ${countryName}.`,
      submitAnother: "Trimite o altă solicitare",
      formHeading: "Programează o discuție privată",
      formSubtitle:
        "Exclusiv pentru cumpărători rezidențiali, investitori imobiliari și chiriași de birouri corporate.",
      yourRequirement: "Cerința ta",
      mandateInvestor: "Portofoliu investiții",
      mandateIndividual: "Reședință privată",
      mandateCorporate: "Birouri (Închiriere)",
      targetCountry: "Țara de interes",
      fullName: "Nume complet",
      namePlaceholder: "Alexandru Popescu",
      directEmail: "Email direct",
      emailPlaceholder: "nume@companie.ro",
      mandateBrief: "Detalii solicitare (Opțional)",
      notesPlaceholder: (unit: AreaUnit) =>
        `Zone preferate, buget estimat în EUR/AED, suprafață în ${unit} sau termen...`,
      footerNote: "Elena Miu îți va răspunde la adresa de email introdusă.",
      sending: "Se trimite…",
      requestBriefing: "Solicită consultație",
    },
    notFound: {
      heading: "Pagina nu a fost găsită",
      description:
        "Destinația, proprietatea sau analiza solicitată nu mai este disponibilă la această adresă.",
      selectCountry: "Alege o țară",
      browseProperties: "Vezi proprietățile",
    },
  },
} as const;

export function getPropertyBadgeLabel(
  property: Pick<Property, "propertyType" | "transactionType" | "status">,
  locale: Locale,
  variant: "card" | "detail" = "card"
): string | null {
  if (property.propertyType === "commercial") {
    if (variant === "detail") {
      const t = MESSAGES[locale].propertyDetail;
      return property.transactionType === "sale"
        ? t.corporateOfficeSale
        : t.corporateOfficeLease;
    }
    const t = MESSAGES[locale].propertyCard;
    return property.transactionType === "sale" ? t.officeSale : t.officeLease;
  }
  const statusLabels = LOCALIZED_STATUS_LABELS[locale];
  if (property.status === "exclusive") return statusLabels.exclusive;
  if (variant === "card" && property.status === "reserved") {
    return statusLabels.reserved;
  }
  return null;
}
