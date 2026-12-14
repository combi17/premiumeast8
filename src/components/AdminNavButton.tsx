"use client";

import Link from "next/link";
import { LayoutDashboard } from "lucide-react";
import { useLocale } from "./PreferencesProvider";
import { MESSAGES } from "@/lib/i18n";

export function AdminNavButton({ variant }: { variant: "bar" | "drawer" }) {
  const locale = useLocale();
  const t = MESSAGES[locale].nav;

  if (variant === "drawer") {
    return (
      <Link
        href="/admin"
        prefetch={false}
        aria-label={t.adminDashboard}
        className="mb-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors duration-200 hover:border-accent hover:text-accent sm:hidden"
      >
        <LayoutDashboard className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
        <span>{t.admin}</span>
      </Link>
    );
  }

  return (
    <div className="hidden shrink-0 items-center sm:flex sm:pr-4 lg:pr-4 xl:pr-8 min-[1720px]:absolute min-[1720px]:left-8 min-[1720px]:top-1/2 min-[1720px]:-translate-y-1/2 min-[1720px]:pr-0">
      <Link
        href="/admin"
        prefetch={false}
        aria-label={t.adminDashboard}
        className="inline-flex h-[34px] items-center gap-1.5 rounded-[2px] border border-rule-strong bg-surface px-3 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors duration-200 hover:border-accent hover:text-accent"
      >
        <LayoutDashboard className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} aria-hidden="true" />
        <span>{t.admin}</span>
      </Link>
    </div>
  );
}
