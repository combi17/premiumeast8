import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Swappable brand logo placeholder for Premium East.
 * Replace the inner mark/wordmark here once the official logo asset is supplied.
 */
export function BrandLogo({
  variant = "dark",
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.brandName} — Home`}
      className={`group inline-flex items-center gap-3 focus-visible:outline-accent-luminous ${className}`}
    >
      {/* Minimal geometric monogram placeholder — drop-in replacement target for final SVG logo */}
      <span
        aria-hidden="true"
        className={`flex h-8 w-8 items-center justify-center border text-xs font-semibold tracking-[0.14em] transition-colors dossier-ease duration-300 ${
          isLight
            ? "border-accent-luminous/70 text-accent-luminous group-hover:border-accent-luminous group-hover:bg-accent-luminous/10"
            : "border-accent text-accent group-hover:bg-accent group-hover:text-white"
        }`}
      >
        PE
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.125rem] font-medium tracking-[0.06em] uppercase ${
            isLight ? "text-obsidian-ink" : "text-ink"
          }`}
        >
          {SITE_CONFIG.brandName}
        </span>
        <span
          className={`mt-1 text-[0.65rem] font-medium tracking-[0.18em] uppercase ${
            isLight ? "text-obsidian-muted" : "text-ink-muted"
          }`}
        >
          Romania · Dubai · Spain
        </span>
      </span>
    </Link>
  );
}
