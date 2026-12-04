"use client";

import { useEffect, useState } from "react";
import { Check, Heart, MessageCircle, Phone, Share2, Video } from "lucide-react";
import type { Property } from "@/data/mock-data";
import { useSavedProperties } from "./SavedPropertiesProvider";

export function PropertyUtilityActions({ property }: { property: Property }) {
  const { isSaved, toggleSaved } = useSavedProperties();
  const [shareStatus, setShareStatus] = useState<"copied" | "failed" | null>(null);
  const saved = isSaved(property.id);

  useEffect(() => {
    if (shareStatus !== "copied") return;
    const timeout = window.setTimeout(() => setShareStatus(null), 2200);
    return () => window.clearTimeout(timeout);
  }, [shareStatus]);

  async function handleShare() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setShareStatus("copied");
    } catch {
      setShareStatus("failed");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={handleShare}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
      >
        <Share2 className="h-3.5 w-3.5" strokeWidth={1.6} />
        Share
      </button>

      <button
        type="button"
        onClick={() => toggleSaved(property.id)}
        aria-pressed={saved}
        className="inline-flex min-h-10 items-center gap-1.5 rounded-[2px] border border-rule bg-surface px-3.5 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-rule-strong hover:text-ink"
      >
        <Heart
          className={`h-3.5 w-3.5 ${
            saved ? "fill-accent text-accent" : "text-ink-muted"
          }`}
          strokeWidth={1.6}
        />
        {saved ? "Saved" : "Save"}
      </button>
      <span role="status" className="text-xs text-ink-secondary">
        {shareStatus === "copied" && "Link copied"}
        {shareStatus === "failed" && "Couldn’t copy the link. Copy it from your address bar."}
      </span>
    </div>
  );
}

/**
 * Sticky light warm-stone regional advisor card inspired by Engel & Völkers' PDP box.
 */
export function PropertyAdvisorCard({ property }: { property: Property }) {
  const [tourFormat, setTourFormat] = useState<"in-person" | "virtual">(
    "virtual"
  );
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  }

  return (
    <aside className="rounded-[2px] border border-rule bg-surface-tint p-6 sm:p-7">
      <div className="border-b border-rule pb-5">
        <p className="font-serif text-xl font-normal text-ink">
          {property.agent.office}
        </p>
        <p className="mt-1 text-sm font-medium text-ink-secondary">
          {property.agent.name}
        </p>
        <p className="text-xs text-ink-muted">
          {property.agent.role} · {property.agent.languages.join(", ")}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`tel:${property.agent.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <Phone className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.6} />
            {property.agent.phone}
          </a>
          <a
            href={`https://wa.me/${property.agent.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            <MessageCircle
              className="h-3.5 w-3.5 text-ink-muted"
              strokeWidth={1.6}
            />
            WhatsApp
          </a>
        </div>
      </div>

      {submitted ? (
        <div role="status" aria-live="polite" className="animate-content-swap py-6">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-accent/30 bg-accent-soft text-accent">
            <Check className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <h3 className="mt-4 font-serif text-xl font-normal text-ink">
            Inquiry received
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            Thank you, {name}. {property.agent.name} has logged your{" "}
            {tourFormat === "virtual"
              ? "live virtual video walkthrough"
              : "in-person private viewing"}{" "}
            request for <strong>{property.referenceCode}</strong>. (Preview mode
            — no external email was sent.)
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setMessage("");
            }}
            className="mt-5 rounded-[2px] border border-rule-strong bg-surface px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-ink hover:border-ink"
          >
            Send another note
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <fieldset>
            <legend className="text-xs font-medium text-ink-secondary">
              Viewing preference
            </legend>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setTourFormat("virtual")}
                aria-pressed={tourFormat === "virtual"}
                className={`inline-flex items-center justify-center gap-1.5 rounded-[2px] border px-2.5 py-2 text-xs font-medium transition-colors ${
                  tourFormat === "virtual"
                    ? "border-accent bg-surface text-accent"
                    : "border-rule-strong bg-surface text-ink-secondary hover:border-ink"
                }`}
              >
                <Video className="h-3.5 w-3.5" strokeWidth={1.6} />
                Virtual Tour
              </button>
              <button
                type="button"
                onClick={() => setTourFormat("in-person")}
                aria-pressed={tourFormat === "in-person"}
                className={`inline-flex items-center justify-center rounded-[2px] border px-2.5 py-2 text-xs font-medium transition-colors ${
                  tourFormat === "in-person"
                    ? "border-accent bg-surface text-accent"
                    : "border-rule-strong bg-surface text-ink-secondary hover:border-ink"
                }`}
              >
                In-Person
              </button>
            </div>
          </fieldset>

          <div>
            <label htmlFor="pdp-name" className="block text-xs text-ink-muted">
              Full name
            </label>
            <input
              id="pdp-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="pdp-email" className="block text-xs text-ink-muted">
              Email address
            </label>
            <input
              id="pdp-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="pdp-note" className="block text-xs text-ink-muted">
              Message (optional)
            </label>
            <textarea
              id="pdp-note"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Preferred dates, floor plans, or yield breakdown..."
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-[2px] bg-accent px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-accent-hover"
          >
            Request Details
          </button>
        </form>
      )}

      <p className="tabular-dossier mt-5 border-t border-rule pt-4 text-xs text-ink-muted">
        Property Reference: <span className="text-ink">{property.referenceCode}</span>
      </p>
    </aside>
  );
}
