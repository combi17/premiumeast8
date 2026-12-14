import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

interface BrandLogoProps {
  variant?: "horizontal" | "stacked" | "emblem";
  className?: string;
}

/**
 * Official transparent white-theme brand lockups for Premium East8
 * (extracted from logos/logo1.png and logos/logo2.jpg).
 */
export function BrandLogo({
  variant = "horizontal",
  className = "",
}: BrandLogoProps) {
  if (variant === "stacked") {
    return (
      <Link
        href="/"
        aria-label={`${SITE_CONFIG.brandName} — Real Estate Since 2004`}
        className={`group inline-block ${className}`}
      >
        <Image
          src="/images/logo-full.png"
          alt="Premium East8 — Real Estate Since 2004"
          width={433}
          height={382}
          className="brand-logo-full h-28 w-auto object-contain transition-opacity duration-200 group-hover:opacity-85 sm:h-32"
        />
      </Link>
    );
  }

  if (variant === "emblem") {
    return (
      <Link
        href="/"
        aria-label={`${SITE_CONFIG.brandName} — Home`}
        className={`group inline-block ${className}`}
      >
        <Image
          src="/images/logo-emblem.png"
          alt="Premium East8 emblem"
          width={312}
          height={312}
          className="brand-logo-emblem h-12 w-12 object-contain transition-opacity duration-200 group-hover:opacity-85"
        />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.brandName} — Home`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <Image
        src="/images/logo-emblem.png"
        alt=""
        width={312}
        height={312}
        priority
        className="brand-logo-emblem h-10 w-10 shrink-0 object-contain transition-transform duration-300 dossier-ease group-hover:scale-[1.03]"
      />
      <Image
        src="/images/logo-wordmark.png"
        alt={SITE_CONFIG.brandName}
        width={634}
        height={276}
        priority
        className="brand-logo-wordmark h-[34px] w-auto object-contain transition-opacity duration-200 group-hover:opacity-85 sm:h-9"
      />
    </Link>
  );
}
