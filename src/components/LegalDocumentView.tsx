"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { useLocale } from "./PreferencesProvider";
import {
  LEGAL_DOCUMENTS,
  LEGAL_OPERATOR,
  LEGAL_SLUGS,
  LEGAL_UI,
  type LegalSlug,
} from "@/lib/legal-content";

export function LegalDocumentView({ slug }: { slug: LegalSlug }) {
  const locale = useLocale();
  const ui = LEGAL_UI[locale];
  const docs = LEGAL_DOCUMENTS[locale];
  const doc = docs[slug];
  const address =
    locale === "ro" ? LEGAL_OPERATOR.addressRo : LEGAL_OPERATOR.addressEn;

  return (
    <main className="flex-1 bg-surface">
      <div className="mx-auto max-w-[1360px] px-5 pb-20 pt-10 sm:px-8 sm:pt-14 lg:px-12">
        {/* Quiet structural breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs text-ink-muted"
        >
          <Link href="/" className="transition-colors hover:text-ink hover:underline">
            {ui.home}
          </Link>
          <span aria-hidden="true">/</span>
          <span>{ui.legal}</span>
          <span aria-hidden="true">/</span>
          <span className="text-ink-secondary">{doc.navLabel}</span>
        </nav>

        {/* Document title & metadata header */}
        <header className="mt-6 border-b border-rule pb-8">
          <h1 className="max-w-3xl font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
            {doc.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {doc.subtitle}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-ink-muted">
            <span className="font-medium text-ink-secondary">
              {LEGAL_OPERATOR.company}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-dossier">
              {ui.updatedPrefix} {doc.updatedLabel}
            </span>
          </div>
        </header>

        {/* Asymmetric 4/8 architectural editorial reading layout */}
        <div className="mt-10 grid items-start gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky navigation & operator rail */}
          <aside className="space-y-8 lg:sticky lg:top-28 lg:col-span-4">
            {/* Sibling legal documents switcher */}
            <div>
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {ui.documentsHeading}
              </h2>
              <nav
                aria-label={ui.documentsHeading}
                className="mt-3 divide-y divide-rule border-y border-rule"
              >
                {LEGAL_SLUGS.map((itemSlug) => {
                  const item = docs[itemSlug];
                  const active = itemSlug === slug;
                  return (
                    <Link
                      key={itemSlug}
                      href={`/legal/${itemSlug}`}
                      aria-current={active ? "page" : undefined}
                      className={`group flex items-center justify-between py-3 text-sm transition-colors ${
                        active
                          ? "font-semibold text-accent"
                          : "text-ink-secondary hover:text-ink"
                      }`}
                    >
                      <span>{item.navLabel}</span>
                      <ArrowRight
                        className={`h-3.5 w-3.5 transition-transform duration-200 dossier-ease ${
                          active
                            ? "text-accent"
                            : "text-ink-muted group-hover:translate-x-0.5 group-hover:text-accent"
                        }`}
                        strokeWidth={1.75}
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Section jump links (desktop) */}
            <div className="hidden lg:block">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {ui.onThisPage}
              </h2>
              <ul className="mt-3 space-y-2 border-l border-rule pl-4 text-xs">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-0.5 leading-snug text-ink-muted transition-colors hover:text-accent"
                    >
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Operator identification summary */}
            <div className="rounded-[2px] border border-rule bg-canvas p-5 text-xs">
              <h2 className="font-semibold tracking-[0.12em] uppercase text-ink">
                {ui.operatorHeading}
              </h2>
              <p className="mt-3 font-serif text-lg font-normal text-ink">
                {LEGAL_OPERATOR.company}
              </p>
              <dl className="mt-3 space-y-2 text-ink-secondary">
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted">{ui.taxIdLabel}</dt>
                  <dd className="tabular-dossier font-medium text-ink">
                    {LEGAL_OPERATOR.cui}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-ink-muted">{ui.tradeRegLabel}</dt>
                  <dd className="tabular-dossier font-medium text-ink">
                    {LEGAL_OPERATOR.regCom}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 space-y-2 border-t border-rule pt-4 text-ink-secondary">
                <p className="flex items-start gap-2">
                  <MapPin
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-muted"
                    strokeWidth={1.6}
                  />
                  <span>{address}</span>
                </p>
                <a
                  href={`tel:${LEGAL_OPERATOR.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Phone
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    strokeWidth={1.6}
                  />
                  <span className="tabular-dossier">{LEGAL_OPERATOR.phone}</span>
                </a>
                <a
                  href={`mailto:${LEGAL_OPERATOR.contactEmail}`}
                  className="flex items-center gap-2 break-all transition-colors hover:text-accent"
                >
                  <Mail
                    className="h-3.5 w-3.5 shrink-0 text-ink-muted"
                    strokeWidth={1.6}
                  />
                  <span>{LEGAL_OPERATOR.contactEmail}</span>
                </a>
                {slug === "gdpr" && (
                  <a
                    href={`mailto:${LEGAL_OPERATOR.dpoEmail}`}
                    className="flex items-center gap-2 break-all transition-colors hover:text-accent"
                  >
                    <Mail
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      strokeWidth={1.6}
                    />
                    <span>
                      {ui.dpoLabel}: {LEGAL_OPERATOR.dpoEmail}
                    </span>
                  </a>
                )}
              </div>
            </div>
          </aside>

          {/* Right reading column */}
          <article className="min-w-0 lg:col-span-8">
            <div className="max-w-[68ch] space-y-10">
              {doc.sections.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={
                    idx === 0
                      ? "scroll-mt-28"
                      : "scroll-mt-28 border-t border-rule pt-9"
                  }
                >
                  <h2 className="font-serif text-2xl font-normal leading-snug tracking-[-0.015em] text-ink sm:text-[1.7rem]">
                    {section.heading}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-sm leading-[1.76] text-ink-secondary sm:text-[0.96rem]">
                      {section.paragraphs.map((paragraph, pIdx) => (
                        <p key={pIdx}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-4 space-y-3 border-l border-rule pl-5 text-sm leading-[1.72] text-ink-secondary sm:text-[0.95rem]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[23px] top-[0.62em] h-1.5 w-1.5 rounded-[1px] bg-accent"
                          />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.table && (
                    <div className="mt-6 overflow-x-auto rounded-[2px] border border-rule">
                      <table className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-rule bg-canvas">
                            {section.table.columns.map((col) => (
                              <th
                                key={col}
                                scope="col"
                                className="px-4 py-3 text-xs font-semibold tracking-[0.1em] uppercase text-ink"
                              >
                                {col}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-rule bg-surface">
                          {section.table.rows.map((row, rIdx) => (
                            <tr key={rIdx} className="align-top">
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className={`px-4 py-3.5 leading-relaxed ${
                                    cIdx === 0
                                      ? "font-medium text-ink sm:w-[34%]"
                                      : "text-ink-secondary"
                                  }`}
                                >
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {section.links && (
                    <div className="mt-6 space-y-3">
                      {section.links.map((item) => (
                        <a
                          key={item.href}
                          href={item.href}
                          target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noreferrer noopener" : undefined}
                          className="group flex items-center justify-between gap-4 rounded-[2px] border border-rule-strong bg-canvas px-5 py-4 transition-colors duration-200 hover:border-accent"
                        >
                          <div className="min-w-0">
                            <p className="font-serif text-lg font-normal text-ink transition-colors group-hover:text-accent">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-xs text-ink-muted">
                              {item.description}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 text-accent transition-transform duration-200 dossier-ease group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            strokeWidth={1.75}
                          />
                        </a>
                      ))}
                    </div>
                  )}
                </section>
              ))}

              {/* Quiet closing contact card */}
              <div className="rounded-[2px] border border-rule bg-surface-tint p-6 sm:p-8">
                <h2 className="font-serif text-2xl font-normal text-ink">
                  {ui.needHelpTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {ui.needHelpBody}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
                  >
                    {ui.contactCta}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </Link>
                  <a
                    href={`mailto:${LEGAL_OPERATOR.contactEmail}`}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.06em] text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {LEGAL_OPERATOR.contactEmail}
                  </a>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </main>
  );
}
