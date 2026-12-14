"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import type { AdvisorProfile, CountryCode } from "@/data/content";
import { ContentImage } from "./ContentImage";
import { useInquiry } from "./useInquiry";
import { useLocale } from "./PreferencesProvider";
import { getLocalizedCountries, getLocalizedCountryByCode, MESSAGES } from "@/lib/i18n";

export function ContactFormClient({ advisor }: { advisor: AdvisorProfile }) {
  const searchParams = useSearchParams();
  const locale = useLocale();
  const t = MESSAGES[locale].contact;
  const countries = getLocalizedCountries(locale);

  const [profile, setProfile] = useState<
    "investor" | "individual" | "corporate"
  >("investor");
  const [country, setCountry] = useState<CountryCode>("uae");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const { submit, reset, submitted, pending, error } = useInquiry();

  useEffect(() => {
    const c = searchParams.get("country");
    if (c === "romania" || c === "uae" || c === "spain") {
      setCountry(c);
    }
    const m = searchParams.get("mandate");
    if (m === "investor" || m === "individual" || m === "corporate") {
      setProfile(m);
    }
  }, [searchParams]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    void submit({
      kind: "consultation",
      name,
      email,
      message: notes,
      country,
      mandate: profile,
      format: "in-person",
      website: String(new FormData(e.currentTarget).get("website") ?? ""),
    });
  }

  return (
    <main className="flex-1 bg-surface">
      <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="border-b border-rule pb-8">
          <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
            {t.heading}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Editorial Advisor Portrait & Dossier (5 cols) */}
          <div className="lg:col-span-5">
            <h2 className="border-b border-rule pb-4 font-serif text-2xl font-normal text-ink">
              {t.yourAdvisor}
            </h2>

            <div
              className={`border-b border-rule py-7 ${
                advisor.photo
                  ? "grid grid-cols-1 items-start gap-6 sm:grid-cols-[210px_1fr] sm:gap-7 lg:grid-cols-1 xl:grid-cols-[minmax(195px,46%)_1fr]"
                  : ""
              }`}
            >
              {advisor.photo && (
                <div className="relative aspect-[3/4] w-full max-w-[250px] overflow-hidden rounded-[2px] border border-rule bg-surface-subtle sm:max-w-none lg:max-w-[240px] xl:max-w-none">
                  <ContentImage
                    src={advisor.photo}
                    alt={advisor.name}
                    fill
                    sizes="(max-width: 640px) 250px, (max-width: 1280px) 240px, 235px"
                    className="object-cover object-top"
                  />
                </div>
              )}

              <div className="min-w-0">
                <h3 className="font-serif text-[1.7rem] font-normal leading-[1.15] tracking-[-0.015em] text-ink">
                  {advisor.name}
                </h3>
                <p className="mt-1 text-xs font-medium tracking-[0.04em] text-ink-muted">
                  {advisor.role}
                </p>

                {advisor.bio && (
                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    {advisor.bio}
                  </p>
                )}

                {(advisor.office ||
                  advisor.phone ||
                  advisor.email ||
                  advisor.whatsapp) && (
                  <div className="mt-5 space-y-2.5 border-t border-rule pt-4 text-sm text-ink-secondary">
                    {advisor.office && (
                      <p className="flex items-start gap-2.5">
                        <MapPin
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted"
                          strokeWidth={1.6}
                        />
                        <span>{advisor.office}</span>
                      </p>
                    )}
                    {advisor.phone && (
                      <a
                        className="flex items-center gap-2.5 transition-colors hover:text-accent"
                        href={`tel:${advisor.phone.replace(/\s+/g, "")}`}
                      >
                        <Phone
                          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                          strokeWidth={1.6}
                        />
                        <span className="tabular-dossier">{advisor.phone}</span>
                      </a>
                    )}
                    {advisor.email && (
                      <a
                        className="flex items-center gap-2.5 break-all transition-colors hover:text-accent"
                        href={`mailto:${advisor.email}`}
                      >
                        <Mail
                          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                          strokeWidth={1.6}
                        />
                        <span>{advisor.email}</span>
                      </a>
                    )}
                    {advisor.whatsapp && (
                      <a
                        className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
                        href={`https://wa.me/${advisor.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <MessageCircle
                          className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                          strokeWidth={1.6}
                        />
                        <span>WhatsApp</span>
                      </a>
                    )}
                  </div>
                )}

                {(advisor.linkedin || advisor.facebook) && (
                  <div className="mt-5 border-t border-rule pt-4">
                    <p className="text-[0.6875rem] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                      {t.socials}
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                      {advisor.linkedin && (
                        <a
                          href={advisor.linkedin}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          LinkedIn
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-ink-muted"
                            strokeWidth={1.6}
                          />
                        </a>
                      )}
                      {advisor.facebook && (
                        <a
                          href={advisor.facebook}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          Facebook
                          <ArrowUpRight
                            className="h-3.5 w-3.5 text-ink-muted"
                            strokeWidth={1.6}
                          />
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Clean Hairline Consultation Form (7 cols) */}
          <div className="rounded-[2px] border border-rule bg-canvas p-6 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="animate-content-swap py-10"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-accent/30 bg-accent-soft text-accent">
                  <Check className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h2 className="mt-6 font-serif text-3xl font-normal text-ink">
                  {t.submittedHeading}
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
                  {t.submittedBody(
                    name,
                    getLocalizedCountryByCode(country, locale).name
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    reset();
                    setNotes("");
                  }}
                  className="mt-8 rounded-[2px] border border-rule-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
                >
                  {t.submitAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <input
                  name="website"
                  type="text"
                  hidden
                  tabIndex={-1}
                  autoComplete="off"
                />
                <div>
                  <h2 className="font-serif text-2xl font-normal text-ink">
                    {t.formHeading}
                  </h2>
                  <p className="mt-1 text-xs text-ink-muted">{t.formSubtitle}</p>
                </div>

                {/* Mandate selector */}
                <fieldset>
                  <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-ink">
                    {t.yourRequirement}
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: "investor", label: t.mandateInvestor },
                        { id: "individual", label: t.mandateIndividual },
                        { id: "corporate", label: t.mandateCorporate },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setProfile(opt.id)}
                        aria-pressed={profile === opt.id}
                        className={`rounded-[2px] border px-3.5 py-2.5 text-left text-xs font-medium transition-colors ${
                          profile === opt.id
                            ? "border-accent bg-surface text-accent"
                            : "border-rule-strong bg-surface text-ink-secondary hover:border-ink"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div>
                  <label
                    htmlFor="contact-country"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                  >
                    {t.targetCountry}
                  </label>
                  <select
                    id="contact-country"
                    value={country}
                    onChange={(e) =>
                      setCountry(e.target.value as CountryCode)
                    }
                    className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink focus:border-accent focus:outline-none sm:text-sm"
                  >
                    {countries.map((item) => (
                      <option key={item.code} value={item.code}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      {t.fullName}
                    </label>
                    <input
                      id="contact-name"
                      maxLength={200}
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.namePlaceholder}
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      {t.directEmail}
                    </label>
                    <input
                      id="contact-email"
                      maxLength={254}
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                  >
                    {t.mandateBrief}
                  </label>
                  <textarea
                    id="contact-notes"
                    maxLength={4000}
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={t.notesPlaceholder}
                    className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm text-red-800">
                    {error}
                  </p>
                )}
                <div className="flex flex-col justify-between gap-4 border-t border-rule pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-ink-muted">{t.footerNote}</p>
                  <button
                    type="submit"
                    disabled={pending}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-accent-hover"
                  >
                    {pending ? t.sending : t.requestBriefing}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
