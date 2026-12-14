"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/components/PreferencesProvider";
import { MESSAGES } from "@/lib/i18n";

export function NotFoundContent() {
  const locale = useLocale();
  const t = MESSAGES[locale].notFound;

  return (
    <main className="flex flex-1 items-center justify-center bg-surface px-5 py-24">
      <div className="max-w-md text-center">
        <Image
          src="/images/logo-emblem.png"
          alt="Premium East8 emblem"
          width={312}
          height={312}
          className="brand-logo-emblem mx-auto mb-6 h-14 w-14 object-contain"
        />
        <h1 className="font-serif text-4xl font-normal text-ink">
          {t.heading}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          {t.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
          >
            {t.selectCountry}
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </Link>
          <Link
            href="/properties"
            className="rounded-[2px] border border-rule-strong bg-surface px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
          >
            {t.browseProperties}
          </Link>
        </div>
      </div>
    </main>
  );
}
