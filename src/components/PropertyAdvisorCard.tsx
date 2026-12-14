"use client";

import { useEffect, useState } from "react";
import { Check, Heart, MessageCircle, Phone, Share2 } from "lucide-react";
import { ContentImage } from "./ContentImage";
import { useInquiry } from "./useInquiry";
import type { AdvisorProfile, Property } from "@/data/content";
import { useSavedProperties } from "./SavedPropertiesProvider";
import { useLocale } from "./PreferencesProvider";
import { MESSAGES } from "@/lib/i18n";

export function PropertyUtilityActions({ property }: { property: Property }) {
  const { isSaved, toggleSaved } = useSavedProperties();
  const locale = useLocale();
  const t = MESSAGES[locale].propertyDetail;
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
        {t.share}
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
        {saved ? t.saved : t.save}
      </button>
      <span role="status" className="text-xs text-ink-secondary">
        {shareStatus === "copied" && t.linkCopied}
        {shareStatus === "failed" && t.linkCopyFailed}
      </span>
    </div>
  );
}

/**
 * Sticky quiet-stone regional advisor card inspired by Engel & Völkers' PDP box.
 */
export function PropertyAdvisorCard({
  property,
  advisor,
}: {
  property: Property;
  advisor: AdvisorProfile;
}) {
  const locale = useLocale();
  const t = MESSAGES[locale].propertyDetail;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const { submit, reset, submitted, pending, error } = useInquiry();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    void submit({
      kind: "viewing",
      propertyId: property.id,
      name,
      email,
      message,
      format: "in-person",
      website: String(new FormData(e.currentTarget).get("website") ?? ""),
    });
  }

  return (
    <aside className="rounded-[2px] border border-rule bg-surface-tint p-6 sm:p-7">
      <div className="border-b border-rule pb-5">
        <div className={advisor.photo ? "flex items-start gap-4" : ""}>
          {advisor.photo && (
            <div className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-[2px] border border-rule bg-surface-subtle">
              <ContentImage
                src={advisor.photo}
                alt={advisor.name}
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </div>
          )}
          <div className="min-w-0">
            <p className="font-serif text-xl font-normal text-ink">
              {advisor.name}
            </p>
            <p className="mt-1 text-sm font-medium text-ink-secondary">
              {advisor.role}
            </p>
            {advisor.office && (
              <p className="text-xs text-ink-muted">{advisor.office}</p>
            )}
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs">
          {advisor.phone && (
            <a
              href={`tel:${advisor.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-1.5 font-medium text-ink underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <Phone className="h-3.5 w-3.5 text-ink-muted" strokeWidth={1.6} />
              {advisor.phone}
            </a>
          )}
          {advisor.whatsapp && (
            <a
              href={`https://wa.me/${advisor.whatsapp}`}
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
          )}
        </div>
      </div>

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="animate-content-swap py-6"
        >
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-accent/30 bg-accent-soft text-accent">
            <Check className="h-4 w-4" strokeWidth={1.75} />
          </span>
          <h3 className="mt-4 font-serif text-xl font-normal text-ink">
            {t.inquiryReceived}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
            {t.inquiryThanks(name, property.referenceCode)}
            <strong>{property.referenceCode}</strong>.
          </p>
          <button
            type="button"
            onClick={() => {
              reset();
              setMessage("");
            }}
            className="mt-5 rounded-[2px] border border-rule-strong bg-surface px-4 py-2 text-xs font-semibold tracking-[0.1em] uppercase text-ink hover:border-ink"
          >
            {t.sendAnotherNote}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <input
            name="website"
            type="text"
            hidden
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label htmlFor="pdp-name" className="block text-xs text-ink-muted">
              {t.fullName}
            </label>
            <input
              id="pdp-name"
              maxLength={200}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.yourNamePlaceholder}
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="pdp-email" className="block text-xs text-ink-muted">
              {t.emailAddress}
            </label>
            <input
              id="pdp-email"
              maxLength={254}
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.emailPlaceholder}
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          <div>
            <label htmlFor="pdp-note" className="block text-xs text-ink-muted">
              {t.messageOptional}
            </label>
            <textarea
              id="pdp-note"
              maxLength={4000}
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.messagePlaceholder}
              className="mt-1 w-full rounded-[2px] border border-rule-strong bg-surface px-3 py-2 text-base text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none sm:text-sm"
            />
          </div>

          {error && (
            <p role="alert" className="text-xs text-red-800">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-[2px] bg-accent px-5 py-3 text-xs font-semibold tracking-[0.12em] uppercase text-white transition-colors hover:bg-accent-hover"
          >
            {pending ? t.sending : t.requestDetails}
          </button>
        </form>
      )}

      <p className="tabular-dossier mt-5 border-t border-rule pt-4 text-xs text-ink-muted">
        {t.propertyReference}{" "}
        <span className="text-ink">{property.referenceCode}</span>
      </p>
    </aside>
  );
}
