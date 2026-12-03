"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  Search,
  SlidersHorizontal,
  Video,
  Clock,
  BookOpen,
} from "lucide-react";
import {
  BLOG_POSTS,
  COUNTRIES,
  PROPERTIES,
  TRUST_CHECK_DATA,
  formatPriceAed,
  formatPriceEur,
  type CountryCode,
  type Property,
  type PropertyType,
  type TransactionType,
} from "@/data/mock-data";
import { SITE_CONFIG } from "@/lib/site-config";

const PROPERTY_TYPE_LABELS: Record<PropertyType, string> = {
  villa: "Villa",
  penthouse: "Penthouse",
  apartment: "Residence",
  commercial: "Office Space",
  land: "Prime Land",
};

const STATUS_LABELS: Record<Property["status"], string> = {
  exclusive: "Exclusive Off-Market",
  available: "Available",
  reserved: "Reserved",
};

export function HomeExperience() {
  // Active corridor for the signature hero plate crossfade switcher
  const [activeCorridor, setActiveCorridor] = useState<CountryCode>("uae");

  // Quick-search & portfolio filter state
  const [countryFilter, setCountryFilter] = useState<CountryCode | "all">("all");
  const [transactionFilter, setTransactionFilter] = useState<
    TransactionType | "all"
  >("all");
  const [typeFilter, setTypeFilter] = useState<PropertyType | "all">("all");

  // Interactive active editorial briefing in the Insights reader spread
  const [activePostId, setActivePostId] = useState<string>(BLOG_POSTS[0].id);

  // Private office advisory form state
  const [clientProfile, setClientProfile] = useState<
    "investor" | "individual" | "corporate"
  >("investor");
  const [consultCorridor, setConsultCorridor] = useState<CountryCode>("uae");
  const [consultFormat, setConsultFormat] = useState<"in-person" | "virtual">(
    "virtual"
  );
  const [referencedAsset, setReferencedAsset] = useState<string>("");
  const [visitorName, setVisitorName] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [visitorNotes, setVisitorNotes] = useState("");
  const [formSubmitted, setFormSubmitted] = useState(false);

  const portfolioRef = useRef<HTMLElement>(null);
  const advisoryRef = useRef<HTMLElement>(null);
  const insightsRef = useRef<HTMLElement>(null);

  // Listen for header & footer "Office Leasing" jumps so they genuinely filter Office Space
  useEffect(() => {
    function handleOfficeJump() {
      setCountryFilter("all");
      setTypeFilter("commercial");
      setTransactionFilter("rent");
      portfolioRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    window.addEventListener("pe:filter-office", handleOfficeJump);
    return () => {
      window.removeEventListener("pe:filter-office", handleOfficeJump);
    };
  }, []);

  const activeCountryObj =
    COUNTRIES.find((c) => c.code === activeCorridor) ?? COUNTRIES[1];

  const activeArticle =
    BLOG_POSTS.find((p) => p.id === activePostId) ?? BLOG_POSTS[0];
  const companionArticles = BLOG_POSTS.filter((p) => p.id !== activeArticle.id);

  const filteredProperties = PROPERTIES.filter((item) => {
    if (countryFilter !== "all" && item.country !== countryFilter) return false;
    if (
      transactionFilter !== "all" &&
      item.transactionType !== transactionFilter
    ) {
      return false;
    }
    if (typeFilter !== "all" && item.propertyType !== typeFilter) return false;
    return true;
  });

  function handlePropertyTypeChange(nextType: PropertyType | "all") {
    setTypeFilter(nextType);
    if (nextType === "commercial") {
      setTransactionFilter("rent");
    } else if (typeFilter === "commercial" && transactionFilter === "rent") {
      setTransactionFilter("all");
    }
  }

  function handleExploreSubmit(e: React.FormEvent) {
    e.preventDefault();
    portfolioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function jumpToCountryPortfolio(code: CountryCode) {
    setCountryFilter(code);
    setTransactionFilter("all");
    setTypeFilter("all");
    portfolioRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openInsightBySlug(slug: string) {
    const found = BLOG_POSTS.find((p) => p.slug === slug);
    if (found) setActivePostId(found.id);
    insightsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function requestAssetDossier(property: Property) {
    setReferencedAsset(`${property.title} (${property.city})`);
    setConsultCorridor(property.country);
    setClientProfile(
      property.propertyType === "commercial" ? "corporate" : "investor"
    );
    setFormSubmitted(false);
    advisoryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function requestArticleDossier(title: string, category: string) {
    setReferencedAsset(`Research Briefing: ${title}`);
    setConsultCorridor(
      category === "Romania"
        ? "romania"
        : category === "Spain"
          ? "spain"
          : "uae"
    );
    setFormSubmitted(false);
    advisoryRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function resetFilters() {
    setCountryFilter("all");
    setTransactionFilter("all");
    setTypeFilter("all");
  }

  function handleConsultationSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!visitorName.trim() || !visitorEmail.trim()) return;
    setFormSubmitted(true);
  }

  return (
    <main className="flex-1">
      {/* =================================================================
          1. HERO — FULL-BLEED CORRIDOR PLATE + INTERACTIVE 3-MARKET TABS
      ================================================================== */}
      <section
        aria-label="Corridor selection hero"
        className="relative isolate flex flex-col justify-between bg-obsidian text-obsidian-ink lg:min-h-[714px]"
      >
        {/* Crossfading architectural corridor plates */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {COUNTRIES.map((country) => {
            const isActive = country.code === activeCorridor;
            return (
              <div
                key={country.code}
                className={`absolute inset-0 transition-opacity duration-700 dossier-ease ${
                  isActive ? "opacity-100" : "opacity-0"
                }`}
              >
                <Image
                  src={country.heroImage}
                  alt={country.heroAlt}
                  fill
                  priority={country.code === "uae"}
                  sizes="100vw"
                  className={`object-cover object-center transition-transform duration-1000 dossier-ease ${
                    isActive ? "scale-100" : "scale-[1.03]"
                  }`}
                />
              </div>
            );
          })}
          {/* Refined directional scrim: keeps villa & water luminous while guaranteeing ≥7:1 text contrast */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-obsidian/78 via-obsidian/42 to-obsidian/15"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-transparent to-obsidian/35"
          />
        </div>

        {/* Hero thesis copy */}
        <div className="mx-auto flex w-full max-w-[1400px] flex-1 flex-col justify-end px-5 pb-6 pt-8 sm:px-8 sm:pb-10 sm:pt-12 lg:px-12 lg:pb-12 lg:pt-16">
          <div className="max-w-3xl">
            <h1 className="font-serif text-[2.05rem] font-normal leading-[1.06] tracking-[-0.02em] text-white sm:text-5xl lg:text-[3.65rem] xl:text-[4.15rem]">
              Private residences, vetted yields, and Grade-A offices across three
              corridors.
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-obsidian-ink/90 sm:mt-5 sm:text-lg">
              Curated off-market estates and prime corporate leases in Romania,
              UAE (Dubai), and Spain—advised exclusively for buyers, investors,
              and corporate tenants.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-1.5 text-xs font-medium tracking-[0.12em] uppercase text-obsidian-ink/90 sm:mt-6">
              <span className="inline-flex items-center gap-2 text-accent-luminous">
                <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} />
                Active Plate: {activeCountryObj.name}
              </span>
              <span className="tabular-dossier text-white">
                {activeCountryObj.headlineMetric.value} —{" "}
                {activeCountryObj.headlineMetric.label}
              </span>
            </div>
          </div>
        </div>

        {/* Immediate 3-Market Corridor Dossier Tabs (click, tap, keyboard, hover) */}
        <div className="border-t border-obsidian-rule bg-obsidian/88 backdrop-blur-sm">
          <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
            <div
              role="region"
              aria-label="Select a core real estate corridor"
              className="grid grid-cols-1 divide-y divide-obsidian-rule md:grid-cols-3 md:divide-x md:divide-y-0"
            >
              {COUNTRIES.map((country) => {
                const isActive = country.code === activeCorridor;
                return (
                  <div
                    key={country.code}
                    className={`group relative flex flex-col justify-between px-1 py-4 transition-colors duration-300 dossier-ease md:px-7 md:py-5 first:md:pl-0 last:md:pr-0 ${
                      isActive ? "bg-obsidian-elevated/55 md:bg-transparent" : ""
                    }`}
                  >
                    {/* Crisp bottom rule progression for active corridor */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 bottom-0 h-[2px] transition-all duration-300 dossier-ease ${
                        isActive
                          ? "bg-accent-luminous opacity-100"
                          : "bg-transparent opacity-0 group-hover:bg-accent-luminous/45 group-hover:opacity-100"
                      }`}
                    />

                    {/* Clickable, keyboard-focusable corridor plate trigger */}
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setActiveCorridor(country.code)}
                      onMouseEnter={() => setActiveCorridor(country.code)}
                      onFocus={() => setActiveCorridor(country.code)}
                      className="w-full text-left focus-visible:outline-accent-luminous"
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <span className="font-serif text-xl font-medium tracking-[-0.01em] text-white sm:text-2xl">
                          {country.shortLabel}
                        </span>
                        <span className="tabular-dossier text-[0.7rem] font-semibold tracking-[0.08em] uppercase text-accent-luminous sm:text-xs">
                          {country.headlineMetric.value}
                        </span>
                      </div>

                      <p className="mt-1.5 hidden text-sm leading-relaxed text-obsidian-muted md:block">
                        {country.tagline}
                      </p>
                    </button>

                    <div className="mt-2.5 flex items-center justify-between gap-4 pt-1 md:mt-4 md:border-t md:border-obsidian-rule/70 md:pt-3.5">
                      <span className="truncate text-xs text-obsidian-muted/90">
                        {country.popularAreas.slice(0, 3).join(" · ")}
                      </span>
                      <a
                        href={`#market-${country.code}`}
                        onClick={() => setActiveCorridor(country.code)}
                        className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:text-accent-luminous"
                      >
                        Enter Desk
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          2. SECONDARY QUICK-SEARCH BAR (INCLUDING OFFICE LEASING)
      ================================================================== */}
      <section
        id="quick-search"
        aria-label="Quick portfolio filter"
        className="border-b border-rule bg-surface"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-6 sm:px-8 lg:px-12">
          <form
            onSubmit={handleExploreSubmit}
            className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end"
          >
            <div className="md:col-span-3">
              <label
                htmlFor="filter-corridor"
                className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-ink-muted"
              >
                Corridor
              </label>
              <select
                id="filter-corridor"
                value={countryFilter}
                onChange={(e) =>
                  setCountryFilter(e.target.value as CountryCode | "all")
                }
                className="mt-2 w-full rounded-[2px] border border-rule bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong focus:border-accent"
              >
                <option value="all">All Corridors (Romania · UAE · Spain)</option>
                <option value="romania">Romania</option>
                <option value="uae">UAE — Dubai</option>
                <option value="spain">Spain</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label
                htmlFor="filter-mandate"
                className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-ink-muted"
              >
                Mandate
              </label>
              <select
                id="filter-mandate"
                value={transactionFilter}
                onChange={(e) =>
                  setTransactionFilter(
                    e.target.value as TransactionType | "all"
                  )
                }
                className="mt-2 w-full rounded-[2px] border border-rule bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong focus:border-accent"
              >
                <option value="all">Buy or Lease</option>
                <option value="sale">Acquisition (Buy)</option>
                <option value="rent">Prime Lease (Rent)</option>
              </select>
            </div>

            <div className="md:col-span-4">
              <label
                htmlFor="filter-type"
                className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-ink-muted"
              >
                Asset Class
              </label>
              <select
                id="filter-type"
                value={typeFilter}
                onChange={(e) =>
                  handlePropertyTypeChange(
                    e.target.value as PropertyType | "all"
                  )
                }
                className="mt-2 w-full rounded-[2px] border border-rule bg-canvas px-3.5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-rule-strong focus:border-accent"
              >
                <option value="all">All Residential &amp; Commercial</option>
                <option value="villa">Private Villa</option>
                <option value="penthouse">Sky Penthouse</option>
                <option value="apartment">Prime Residence</option>
                <option value="commercial">
                  Corporate Office Space (Rent)
                </option>
              </select>
            </div>

            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-accent-hover"
              >
                <Search className="h-3.5 w-3.5" strokeWidth={1.75} />
                Explore ({filteredProperties.length})
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* =================================================================
          3. COMMITTED DEEP TURQUOISE TRUST-CHECK BAND (LEDGER + ENDORSEMENTS)
      ================================================================== */}
      <section
        id="trust-check"
        aria-labelledby="trust-check-heading"
        className="border-b border-accent-deep bg-accent-deep text-white"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left ledger: past-sales & advisory track record */}
            <div className="lg:col-span-5">
              <h2
                id="trust-check-heading"
                className="font-serif text-3xl font-normal leading-tight tracking-[-0.015em] text-white sm:text-4xl"
              >
                Measured execution across private acquisitions and corporate
                leases.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-accent-tint/90">
                {TRUST_CHECK_DATA.demoNotice}
              </p>

              <dl className="mt-8 divide-y divide-white/20 border-y border-white/20">
                {TRUST_CHECK_DATA.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="grid grid-cols-12 items-baseline gap-4 py-4"
                  >
                    <dt className="col-span-7 text-sm font-medium text-accent-tint">
                      {metric.label}
                      <span className="mt-0.5 block text-xs font-normal text-accent-tint/80">
                        {metric.detail}
                      </span>
                    </dt>
                    <dd className="tabular-dossier col-span-5 text-right font-serif text-2xl font-medium text-white sm:text-3xl">
                      {metric.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right spread: client testimonials linking directly to matching Insights briefing */}
            <div className="flex flex-col justify-between divide-y divide-white/20 border-t border-white/20 lg:col-span-7 lg:border-t-0 lg:border-l lg:pl-14">
              {TRUST_CHECK_DATA.featuredTestimonials.map((item, idx) => (
                <article
                  key={item.id}
                  className={
                    idx === 0 ? "py-8 lg:pt-0 lg:pb-9" : "py-8 lg:pt-9 lg:pb-0"
                  }
                >
                  <blockquote className="font-serif text-xl font-normal leading-relaxed text-white sm:text-2xl">
                    “{item.quote}”
                  </blockquote>
                  <div className="mt-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {item.attribution}
                      </p>
                      <p className="mt-0.5 text-xs text-accent-tint/85">
                        {item.mandate}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openInsightBySlug(item.relatedArticleSlug)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-accent-tint underline-offset-4 transition-colors hover:text-white hover:underline"
                    >
                      Read corridor context in{" "}
                      {SITE_CONFIG.editorialSectionLabel}
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          4. OUR CORE MARKETS (ALTERNATING EDITORIAL DOSSIER SPREADS)
      ================================================================== */}
      <section
        id="core-markets"
        aria-labelledby="core-markets-heading"
        className="bg-canvas py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-10 lg:flex-row lg:items-end">
            <h2
              id="core-markets-heading"
              className="max-w-xl font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
            >
              Three core markets, advised by dedicated local desks.
            </h2>
            <p className="max-w-md text-sm leading-relaxed text-ink-muted sm:text-base">
              Each corridor operates under distinct tax, residency, and yield
              fundamentals. Explore regional intelligence before stepping into
              individual properties.
            </p>
          </div>

          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
            {COUNTRIES.map((country, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={country.code}
                  id={`market-${country.code}`}
                  className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-12 lg:gap-14"
                >
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-obsidian">
                      <Image
                        src={country.heroImage}
                        alt={country.heroAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.03]"
                      />
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <h3 className="font-serif text-3xl font-normal tracking-[-0.015em] text-ink sm:text-4xl">
                      {country.name}
                    </h3>
                    <p className="mt-2 text-xs font-semibold tracking-[0.14em] uppercase text-accent">
                      {country.officeLocation}
                    </p>

                    <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                      {country.fullDescription.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>

                    {/* Ruled corridor fundamentals table */}
                    <dl className="mt-7 divide-y divide-rule border-y border-rule">
                      {country.highlights.map((item) => (
                        <div
                          key={item.label}
                          className="grid grid-cols-1 gap-1 py-3 sm:grid-cols-12 sm:items-baseline sm:gap-3"
                        >
                          <dt className="text-xs font-semibold tracking-[0.06em] uppercase text-ink sm:col-span-5">
                            {item.label}
                          </dt>
                          <dd className="text-sm text-ink-muted sm:col-span-7 sm:text-right">
                            <span className="tabular-dossier font-semibold text-accent">
                              {item.value}
                            </span>
                            <span className="mt-0.5 block text-xs text-ink-muted">
                              {item.detail}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-ink-muted">
                      <span className="font-semibold uppercase tracking-[0.12em] text-ink">
                        Key Enclaves:
                      </span>
                      {country.popularAreas.map((area, aIdx) => (
                        <span key={area}>
                          {area}
                          {aIdx < country.popularAreas.length - 1 ? " ·" : ""}
                        </span>
                      ))}
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => jumpToCountryPortfolio(country.code)}
                        className="inline-flex items-center gap-2 rounded-[2px] bg-ink px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-accent"
                      >
                        Discover {country.shortLabel} Portfolio
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =================================================================
          5. FEATURED INTERNATIONAL PORTFOLIO (RESIDENCES + OFFICE LEASES)
      ================================================================== */}
      <section
        id="featured-portfolio"
        ref={portfolioRef}
        aria-labelledby="portfolio-heading"
        className="scroll-mt-20 border-t border-rule bg-surface py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div>
              <h2
                id="portfolio-heading"
                className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
              >
                Featured International Portfolio
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Curated residential acquisitions, luxury rentals, and Grade-A
                corporate office suites across Romania, Dubai, and Spain.
              </p>
            </div>

            {/* Instant corridor & corporate office tabs (cleanly resets rent lock when leaving Office Space) */}
            <div
              role="group"
              aria-label="Filter featured listings"
              className="flex flex-wrap items-center gap-2"
            >
              {(
                [
                  { id: "all", label: "All Markets" },
                  { id: "romania", label: "Romania" },
                  { id: "uae", label: "UAE · Dubai" },
                  { id: "spain", label: "Spain" },
                ] as const
              ).map((tab) => {
                const active =
                  countryFilter === tab.id && typeFilter !== "commercial";
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setCountryFilter(tab.id);
                      if (typeFilter === "commercial") {
                        setTypeFilter("all");
                        setTransactionFilter("all");
                      }
                    }}
                    className={`rounded-[2px] border px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                      active
                        ? "border-accent bg-accent text-white"
                        : "border-rule bg-canvas text-ink hover:border-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  if (typeFilter === "commercial") {
                    setTypeFilter("all");
                    setTransactionFilter("all");
                  } else {
                    setCountryFilter("all");
                    setTypeFilter("commercial");
                    setTransactionFilter("rent");
                  }
                }}
                className={`inline-flex items-center gap-1.5 rounded-[2px] border px-3.5 py-2 text-xs font-semibold tracking-[0.1em] uppercase transition-colors ${
                  typeFilter === "commercial"
                    ? "border-ink bg-ink text-white"
                    : "border-rule bg-canvas text-ink hover:border-accent hover:text-accent"
                }`}
              >
                <Building2 className="h-3.5 w-3.5" strokeWidth={1.75} />
                Office Space
              </button>
            </div>
          </div>

          {/* Active filter indicator */}
          {(countryFilter !== "all" ||
            transactionFilter !== "all" ||
            typeFilter !== "all") && (
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border border-rule bg-canvas px-4 py-3 text-xs text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal
                  className="h-3.5 w-3.5 text-accent"
                  strokeWidth={1.75}
                />
                Showing{" "}
                <strong className="tabular-dossier text-ink">
                  {filteredProperties.length}
                </strong>{" "}
                curated{" "}
                {filteredProperties.length === 1 ? "listing" : "listings"}{" "}
                matching your criteria
              </span>
              <button
                type="button"
                onClick={resetFilters}
                className="font-semibold tracking-[0.1em] uppercase text-accent hover:text-accent-hover hover:underline"
              >
                Reset filters
              </button>
            </div>
          )}

          {filteredProperties.length === 0 ? (
            <div className="mt-12 rounded-[2px] border border-rule bg-canvas p-10 text-center sm:p-14">
              <h3 className="font-serif text-2xl font-normal text-ink">
                Off-market inventory available on private request
              </h3>
              <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-ink-muted">
                No public sample listing matches this exact filter combination.
                Our regional desks hold unadvertised residential and corporate
                office mandates across Romania, Dubai, and Spain.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-[2px] border border-rule-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-ink hover:border-ink"
                >
                  Show All Featured Listings
                </button>
                <a
                  href="#private-office"
                  className="rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.12em] uppercase text-white hover:bg-accent-hover"
                >
                  Request Private Sourcing
                </a>
              </div>
            </div>
          ) : (
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="group flex flex-col border-b border-rule pb-8"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2px] border border-rule bg-obsidian">
                    <Image
                      src={property.images[0]}
                      alt={`${property.title} in ${property.neighborhood}, ${property.city}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.03]"
                    />
                    <div className="absolute left-3 top-3 flex items-center gap-2">
                      <span
                        className={`rounded-[2px] px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.12em] uppercase ${
                          property.status === "exclusive"
                            ? "bg-accent text-white"
                            : property.status === "reserved"
                              ? "bg-obsidian/90 text-obsidian-muted"
                              : "bg-surface/95 text-ink"
                        }`}
                      >
                        {STATUS_LABELS[property.status]}
                      </span>
                      {property.propertyType === "commercial" && (
                        <span className="rounded-[2px] bg-obsidian/90 px-2.5 py-1 text-[0.68rem] font-semibold tracking-[0.12em] uppercase text-accent-luminous">
                          Corporate Lease
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-1 flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
                        {property.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-medium tracking-[0.08em] uppercase text-ink-muted">
                        {property.neighborhood}, {property.city} ·{" "}
                        {PROPERTY_TYPE_LABELS[property.propertyType]}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                        {property.description}
                      </p>
                    </div>

                    <div className="mt-6">
                      {/* Tabular architectural specifications */}
                      <dl className="grid grid-cols-3 divide-x divide-rule border-y border-rule py-3 text-center">
                        <div className="px-2">
                          <dt className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                            Area
                          </dt>
                          <dd className="tabular-dossier mt-0.5 text-sm font-semibold text-ink">
                            {property.usableArea} sqm
                          </dd>
                        </div>
                        <div className="px-2">
                          <dt className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                            {property.propertyType === "commercial"
                              ? "Suites"
                              : "Rooms"}
                          </dt>
                          <dd className="tabular-dossier mt-0.5 text-sm font-semibold text-ink">
                            {property.rooms}
                          </dd>
                        </div>
                        <div className="px-2">
                          <dt className="text-[0.68rem] tracking-[0.1em] uppercase text-ink-muted">
                            {property.plotArea ? "Plot" : "Mandate"}
                          </dt>
                          <dd className="tabular-dossier mt-0.5 text-sm font-semibold text-ink">
                            {property.plotArea
                              ? `${property.plotArea} sqm`
                              : property.transactionType === "rent"
                                ? "Lease"
                                : "Buy"}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-5 flex items-end justify-between gap-4">
                        <div>
                          <p className="tabular-dossier text-xl font-semibold tracking-[-0.015em] text-ink">
                            {formatPriceEur(
                              property.priceEur,
                              property.transactionType
                            )}
                          </p>
                          {property.priceAed && (
                            <p className="tabular-dossier mt-0.5 text-xs font-medium text-ink-muted">
                              ≈ {formatPriceAed(property.priceAed)}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => requestAssetDossier(property)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.12em] uppercase text-accent transition-colors hover:text-accent-hover hover:underline"
                        >
                          Request Dossier
                          <ArrowUpRight
                            className="h-3.5 w-3.5"
                            strokeWidth={1.75}
                          />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* =================================================================
          6. INTERACTIVE EDITORIAL & MARKET INTELLIGENCE READER SPREAD
      ================================================================== */}
      <section
        id="market-insights"
        ref={insightsRef}
        aria-labelledby="insights-heading"
        className="scroll-mt-20 border-t border-rule bg-canvas py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
            <div>
              <h2
                id="insights-heading"
                className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-ink sm:text-4xl lg:text-5xl"
              >
                {SITE_CONFIG.editorialSectionLabel} &amp; Market Intelligence
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Select any briefing to read the full executive summary on net
                rental yields, Golden Visa and NIE structuring, and Bucharest
                prime office absorption.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                requestArticleDossier("Quarterly Cross-Border Report", "Dubai & UAE")
              }
              className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-accent hover:text-accent-hover hover:underline"
            >
              Request Full Quarterly Dossier
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </button>
          </div>

          <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Active Briefing Reader (7 cols — balanced height with full multi-paragraph dossier copy) */}
            <article
              aria-live="polite"
              className="flex flex-col lg:col-span-7"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-obsidian">
                <Image
                  src={activeArticle.coverImage}
                  alt={activeArticle.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>

              <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-ink sm:text-3xl">
                {activeArticle.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule pb-4 text-xs text-ink-muted">
                <span className="font-semibold tracking-[0.1em] uppercase text-accent">
                  {activeArticle.category}
                </span>
                <span className="tabular-dossier inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
                  {activeArticle.readingTimeMinutes} min read
                </span>
                <span>{activeArticle.author}</span>
              </div>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-[0.96rem]">
                {activeArticle.content.map((paragraph, pIdx) => (
                  <p key={pIdx} className="max-w-[68ch]">
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-5">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-ink-muted">
                  <BookOpen className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
                  Full PDF &amp; client case study available on advisor request
                </span>
                <button
                  type="button"
                  onClick={() =>
                    requestArticleDossier(
                      activeArticle.title,
                      activeArticle.category
                    )
                  }
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-ink bg-ink px-4 py-2 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:border-accent hover:bg-accent"
                >
                  Request Full Briefing
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>
            </article>

            {/* Companion Briefings Selector (5 cols — genuinely interactive buttons) */}
            <div className="flex flex-col divide-y divide-rule border-t border-rule lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-12">
              {companionArticles.map((post, idx) => (
                <article
                  key={post.id}
                  className={
                    idx === 0 ? "py-8 lg:pt-0 lg:pb-9" : "py-8 lg:pt-9 lg:pb-0"
                  }
                >
                  <button
                    type="button"
                    onClick={() => setActivePostId(post.id)}
                    className="group flex w-full flex-col gap-5 text-left sm:flex-row sm:items-start lg:flex-col"
                  >
                    <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[2px] border border-rule bg-obsidian sm:w-48 lg:w-full">
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="w-full">
                      <h3 className="font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent sm:text-2xl">
                        {post.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                        {post.excerpt}
                      </p>
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
                        <span className="font-semibold tracking-[0.1em] uppercase text-accent">
                          {post.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] uppercase text-ink transition-colors group-hover:text-accent">
                          Read Briefing
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                            strokeWidth={1.75}
                          />
                        </span>
                      </div>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================
          7. PRIVATE OFFICE & CROSS-BORDER ADVISORY (BUYERS & TENANTS ONLY)
      ================================================================== */}
      <section
        id="private-office"
        ref={advisoryRef}
        aria-labelledby="private-office-heading"
        className="scroll-mt-20 border-t border-obsidian-rule bg-obsidian text-obsidian-ink py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left advisory statement */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <h2
                  id="private-office-heading"
                  className="font-serif text-3xl font-normal leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl lg:text-5xl"
                >
                  Private Office &amp; Cross-Border Advisory
                </h2>
                <p className="mt-5 text-sm leading-relaxed text-obsidian-muted sm:text-base">
                  Whether acquiring an off-market waterfront villa, comparing
                  net yields across jurisdictions, or leasing a Grade-A
                  corporate floor, our regional advisors coordinate due
                  diligence, legal structuring, and live virtual walkthroughs
                  under one desk.
                </p>

                <ul className="mt-8 space-y-4 border-t border-obsidian-rule pt-7 text-sm text-obsidian-muted">
                  <li className="flex items-start gap-3">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-luminous"
                      strokeWidth={1.75}
                    />
                    <span>
                      Dedicated buyer and corporate tenant representation—no
                      portal clutter
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Video
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-luminous"
                      strokeWidth={1.75}
                    />
                    <span>
                      In-person inspections or live architectural video tours
                      for remote international buyers
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-luminous"
                      strokeWidth={1.75}
                    />
                    <span>
                      Direct access to unadvertised Grade-A office floors and
                      off-market residential dossiers
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-10 grid grid-cols-1 gap-4 border-t border-obsidian-rule pt-7 sm:grid-cols-3 lg:grid-cols-1">
                {COUNTRIES.map((country) => (
                  <div
                    key={country.code}
                    className="flex flex-col justify-between gap-1 sm:flex-col lg:flex-row lg:items-baseline"
                  >
                    <span className="text-xs font-semibold tracking-[0.14em] uppercase text-accent-luminous">
                      {country.shortLabel}
                    </span>
                    <span className="text-xs text-obsidian-muted">
                      {country.officeLocation}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right consultation form with instant Phase 1 confirmation */}
            <div className="rounded-[2px] border border-obsidian-rule bg-obsidian-elevated p-6 sm:p-10 lg:col-span-7">
              {formSubmitted ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col justify-center py-8"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-accent-luminous/60 bg-accent/20 text-accent-luminous">
                    <Check className="h-5 w-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 font-serif text-3xl font-normal text-white">
                    Briefing request logged
                  </h3>
                  <p className="mt-3 max-w-lg text-sm leading-relaxed text-obsidian-muted">
                    Thank you, {visitorName}. Our{" "}
                    <strong className="text-white">
                      {COUNTRIES.find((c) => c.code === consultCorridor)?.name}
                    </strong>{" "}
                    desk has registered your{" "}
                    {consultFormat === "virtual"
                      ? "live virtual video walkthrough"
                      : "in-person private consultation"}{" "}
                    inquiry
                    {referencedAsset ? ` regarding ${referencedAsset}` : ""}.
                    (Phase 1 interactive preview — no external email was sent.)
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFormSubmitted(false);
                      setReferencedAsset("");
                      setVisitorNotes("");
                    }}
                    className="mt-8 inline-flex w-fit items-center gap-2 rounded-[2px] border border-obsidian-rule px-5 py-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors hover:border-accent-luminous"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleConsultationSubmit} className="space-y-6">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-white">
                      Schedule a Private Briefing
                    </h3>
                    <p className="mt-1.5 text-xs text-obsidian-muted">
                      For investors, private home seekers, and corporate office
                      tenants.
                    </p>
                  </div>

                  {referencedAsset && (
                    <div className="flex items-center justify-between gap-3 rounded-[2px] border border-accent-luminous/40 bg-accent/15 px-4 py-2.5 text-xs text-accent-tint">
                      <span>
                        Dossier reference:{" "}
                        <strong className="text-white">{referencedAsset}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => setReferencedAsset("")}
                        className="text-accent-luminous hover:text-white hover:underline"
                      >
                        Clear
                      </button>
                    </div>
                  )}

                  {/* Client Profile Selector */}
                  <fieldset>
                    <legend className="text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted">
                      Your Requirement
                    </legend>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {(
                        [
                          { id: "investor", label: "Investment Portfolio" },
                          { id: "individual", label: "Private Residence" },
                          { id: "corporate", label: "Office Space (Rent)" },
                        ] as const
                      ).map((option) => (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setClientProfile(option.id)}
                          aria-pressed={clientProfile === option.id}
                          className={`rounded-[2px] border px-3.5 py-2.5 text-left text-xs font-semibold tracking-[0.06em] transition-colors ${
                            clientProfile === option.id
                              ? "border-accent-luminous bg-accent text-white"
                              : "border-obsidian-rule bg-obsidian text-obsidian-muted hover:border-obsidian-muted"
                          }`}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-corridor"
                        className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted"
                      >
                        Target Corridor
                      </label>
                      <select
                        id="consult-corridor"
                        value={consultCorridor}
                        onChange={(e) =>
                          setConsultCorridor(e.target.value as CountryCode)
                        }
                        className="mt-2 w-full rounded-[2px] border border-obsidian-rule bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-accent-luminous"
                      >
                        <option value="uae">UAE — Dubai</option>
                        <option value="romania">Romania</option>
                        <option value="spain">Spain</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="consult-format"
                        className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted"
                      >
                        Consultation Format
                      </label>
                      <select
                        id="consult-format"
                        value={consultFormat}
                        onChange={(e) =>
                          setConsultFormat(
                            e.target.value as "in-person" | "virtual"
                          )
                        }
                        className="mt-2 w-full rounded-[2px] border border-obsidian-rule bg-obsidian px-3.5 py-2.5 text-sm text-white focus:border-accent-luminous"
                      >
                        <option value="virtual">
                          Live Virtual Video Walkthrough
                        </option>
                        <option value="in-person">
                          In-Person Regional Desk Meeting
                        </option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="consult-name"
                        className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted"
                      >
                        Full Name
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        value={visitorName}
                        onChange={(e) => setVisitorName(e.target.value)}
                        placeholder="Alexandru Popescu"
                        className="mt-2 w-full rounded-[2px] border border-obsidian-rule bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-obsidian-muted/75 focus:border-accent-luminous"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="consult-email"
                        className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted"
                      >
                        Direct Email
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        required
                        value={visitorEmail}
                        onChange={(e) => setVisitorEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="mt-2 w-full rounded-[2px] border border-obsidian-rule bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-obsidian-muted/75 focus:border-accent-luminous"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="consult-notes"
                      className="block text-[0.72rem] font-semibold tracking-[0.14em] uppercase text-obsidian-muted"
                    >
                      Mandate Brief (Optional)
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={3}
                      value={visitorNotes}
                      onChange={(e) => setVisitorNotes(e.target.value)}
                      placeholder="Target budget in EUR/AED, preferred enclave, yield threshold, or required office square meters..."
                      className="mt-2 w-full rounded-[2px] border border-obsidian-rule bg-obsidian px-3.5 py-2.5 text-sm text-white placeholder:text-obsidian-muted/75 focus:border-accent-luminous"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <p className="text-xs text-obsidian-muted/85">
                      Confidential response from the regional lead desk within
                      one business day.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-white transition-colors duration-200 hover:bg-accent-hover"
                    >
                      Request Briefing
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
