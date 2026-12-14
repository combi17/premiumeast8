"use client";

import { Moon, Sun } from "lucide-react";
import { usePreferences } from "./PreferencesProvider";
import { MESSAGES } from "@/lib/i18n";

export function LanguageSwitcher({ size = "sm" }: { size?: "sm" | "md" }) {
  const { locale, setLocale } = usePreferences();
  const t = MESSAGES[locale].nav;
  const isRo = locale === "ro";

  const heightClass = size === "md" ? "h-10" : "h-[34px]";
  const slotClass = size === "md" ? "min-w-[36px] px-2 text-xs" : "min-w-[33px] px-2 text-[0.6875rem]";

  return (
    <div
      role="group"
      aria-label={t.switchLanguage}
      className={`relative inline-grid ${heightClass} grid-cols-2 items-center rounded-[2px] border border-rule-strong bg-canvas p-[2px]`}
    >
      {/* Authored gliding architectural plate with precision bottom turquoise hairline */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-[2px] left-[2px] w-[calc(50%-2px)] rounded-[1px] border border-rule/80 bg-surface shadow-[0_1px_2px_rgba(20,20,20,0.08)] transition-transform duration-[220ms] dossier-ease motion-reduce:transition-none after:absolute after:inset-x-2 after:bottom-0 after:h-[1.5px] after:bg-accent ${
          isRo ? "translate-x-full" : "translate-x-0"
        }`}
      />

      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={!isRo}
        lang="en"
        title="English"
        className={`tabular-dossier relative z-10 inline-flex h-full items-center justify-center font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${slotClass} ${
          !isRo ? "text-ink" : "text-ink-muted hover:text-ink"
        }`}
      >
        EN
      </button>

      <button
        type="button"
        onClick={() => setLocale("ro")}
        aria-pressed={isRo}
        lang="ro"
        title="Română"
        className={`tabular-dossier relative z-10 inline-flex h-full items-center justify-center font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${slotClass} ${
          isRo ? "text-ink" : "text-ink-muted hover:text-ink"
        }`}
      >
        RO
      </button>
    </div>
  );
}

export function ThemeSwitcher({ size = "sm" }: { size?: "sm" | "md" }) {
  const { locale, theme, toggleTheme } = usePreferences();
  const t = MESSAGES[locale].nav;
  const isDark = theme === "dark";
  const label = isDark ? t.switchToLight : t.switchToDark;
  const sizeClass = size === "md" ? "h-10 w-10" : "h-[34px] w-[34px]";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={`group relative inline-flex ${sizeClass} shrink-0 items-center justify-center rounded-[2px] border border-rule-strong bg-surface text-ink-secondary transition-colors duration-200 hover:border-ink hover:text-ink`}
    >
      <span className="relative h-4 w-4" aria-hidden="true">
        <Moon
          strokeWidth={1.65}
          className={`absolute inset-0 h-4 w-4 transition-all duration-[220ms] dossier-ease motion-reduce:transition-opacity ${
            isDark
              ? "rotate-45 scale-75 opacity-0 motion-reduce:rotate-0 motion-reduce:scale-100"
              : "rotate-0 scale-100 opacity-100"
          }`}
        />
        <Sun
          strokeWidth={1.65}
          className={`absolute inset-0 h-4 w-4 text-accent transition-all duration-[220ms] dossier-ease motion-reduce:transition-opacity ${
            isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-45 scale-75 opacity-0 motion-reduce:rotate-0 motion-reduce:scale-100"
          }`}
        />
      </span>
    </button>
  );
}
