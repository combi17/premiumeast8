"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, Mail, MapPin, Phone, Video } from "lucide-react";
import { COUNTRIES, type CountryCode } from "@/data/mock-data";

export function ContactFormClient() {
  const searchParams = useSearchParams();

  const [profile, setProfile] = useState<
    "investor" | "individual" | "corporate"
  >("investor");
  const [country, setCountry] = useState<CountryCode>("uae");
  const [format, setFormat] = useState<"virtual" | "in-person">("virtual");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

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

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="flex-1 bg-surface">
      <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="border-b border-rule pb-8">
          <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
            Private Consultation &amp; Regional Desks
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Connect directly with our advisors in Bucharest, Dubai, or Marbella
            and Madrid to arrange a private viewing, live virtual walkthrough,
            or corporate office search.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-12 lg:grid-cols-12">
          {/* Left: Regional Offices Directory (5 cols) */}
          <div className="space-y-6 lg:col-span-5">
            <h2 className="font-serif text-2xl font-normal text-ink">
              Regional Desks
            </h2>

            <div className="divide-y divide-rule border-y border-rule">
              {COUNTRIES.map((desk) => (
                <div key={desk.code} className="py-6">
                  <h3 className="font-serif text-xl font-normal text-ink">
                    {desk.name}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    {desk.leadAdvisor.name} · {desk.leadAdvisor.languages.join(", ")}
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-ink-secondary">
                    <p className="flex items-start gap-2">
                      <MapPin
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted"
                        strokeWidth={1.6}
                      />
                      <span>{desk.officeLocation}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Phone
                        className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                        strokeWidth={1.6}
                      />
                      <span>{desk.leadAdvisor.phone}</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Mail
                        className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                        strokeWidth={1.6}
                      />
                      <span>{desk.leadAdvisor.email}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-[2px] border border-rule bg-canvas p-5 text-xs leading-relaxed text-ink-secondary">
              <p className="flex items-center gap-2 font-semibold text-ink">
                <Video className="h-4 w-4 text-accent" strokeWidth={1.6} />
                Live Virtual Video Walkthroughs
              </p>
              <p className="mt-2 text-ink-muted">
                Evaluating properties remotely across Romania, Dubai, or Spain?
                Our advisors conduct unedited live video inspections before you
                schedule travel.
              </p>
            </div>
          </div>

          {/* Right: Clean Pure-White Hairline Consultation Form (7 cols) */}
          <div className="rounded-[2px] border border-rule bg-canvas p-6 sm:p-10 lg:col-span-7">
            {submitted ? (
              <div role="status" aria-live="polite" className="animate-content-swap py-10">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-accent/30 bg-accent-soft text-accent">
                  <Check className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <h2 className="mt-6 font-serif text-3xl font-normal text-ink">
                  Consultation request logged
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-ink-secondary">
                  Thank you, {name}. Our{" "}
                  <strong className="text-ink">
                    {COUNTRIES.find((c) => c.code === country)?.name}
                  </strong>{" "}
                  desk has received your{" "}
                  {format === "virtual"
                    ? "live virtual video walkthrough"
                    : "in-person desk consultation"}{" "}
                  request. (Phase 1 preview — no external email was sent.)
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setNotes("");
                  }}
                  className="mt-8 rounded-[2px] border border-rule-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
                >
                  Submit another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-normal text-ink">
                    Schedule a Private Briefing
                  </h2>
                  <p className="mt-1 text-xs text-ink-muted">
                    Exclusively for residential buyers, real estate investors,
                    and corporate office tenants.
                  </p>
                </div>

                {/* Mandate selector */}
                <fieldset>
                  <legend className="text-xs font-semibold tracking-[0.1em] uppercase text-ink">
                    Your Requirement
                  </legend>
                  <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                    {(
                      [
                        { id: "investor", label: "Investment Portfolio" },
                        { id: "individual", label: "Private Residence" },
                        { id: "corporate", label: "Office Space (Rent)" },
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

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-country"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      Target Country
                    </label>
                    <select
                      id="contact-country"
                      value={country}
                      onChange={(e) =>
                        setCountry(e.target.value as CountryCode)
                      }
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink focus:border-accent focus:outline-none sm:text-sm"
                    >
                      <option value="romania">Romania</option>
                      <option value="uae">UAE — Dubai</option>
                      <option value="spain">Spain</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-format"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      Meeting Format
                    </label>
                    <select
                      id="contact-format"
                      value={format}
                      onChange={(e) =>
                        setFormat(e.target.value as "virtual" | "in-person")
                      }
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink focus:border-accent focus:outline-none sm:text-sm"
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
                      htmlFor="contact-name"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alexandru Popescu"
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                    >
                      Direct Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-notes"
                    className="block text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                  >
                    Mandate Brief (Optional)
                  </label>
                  <textarea
                    id="contact-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Preferred enclaves, target EUR/AED budget, office size in m², or timeline..."
                    className="mt-2 w-full rounded-[2px] border border-rule-strong bg-surface px-3.5 py-2.5 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
                  />
                </div>

                <div className="flex flex-col justify-between gap-4 border-t border-rule pt-5 sm:flex-row sm:items-center">
                  <p className="text-xs text-ink-muted">
                    Confidential response from the regional lead desk within one
                    business day.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-[2px] bg-accent px-6 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-accent-hover"
                  >
                    Request Briefing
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
