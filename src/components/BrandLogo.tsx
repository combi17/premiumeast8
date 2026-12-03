import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandLogoProps {
  className?: string;
}

/**
 * Swappable brand logo placeholder for Premium East8.
 * Designed for light Gallery White surfaces; replace the inner mark/wordmark
 * here once the official brand SVG asset is provided.
 */
export function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.brandName} — Home`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative flex h-8 w-9 items-center justify-center rounded-[2px] border border-rule-strong bg-surface font-serif text-[0.72rem] font-medium tracking-[0.08em] text-ink transition-colors duration-300 dossier-ease group-hover:border-ink"
      >
        PE8
        <span className="absolute inset-x-1.5 bottom-0.5 h-[2px] bg-accent transition-transform duration-300 dossier-ease group-hover:scale-x-110" />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.125rem] font-medium tracking-[0.08em] uppercase text-ink">
          {SITE_CONFIG.brandName}
        </span>
        <span className="mt-1 text-[0.65rem] font-medium tracking-[0.16em] uppercase text-ink-muted">
          Romania · Dubai · Spain
        </span>
      </span>
    </Link>
  );
}
