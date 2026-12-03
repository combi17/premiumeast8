/**
 * Centralized brand and navigation labels for Premium East.
 * Open decisions (editorial section title, swappable logo metadata) live here
 * so renaming or swapping takes a single edit across the entire platform.
 */
export const SITE_CONFIG = {
  brandName: "Premium East",
  brandTagline: "Private Cross-Border Real Estate & Market Intelligence",
  /**
   * Open decision: Editorial section label (e.g. "Insights", "Journal", "News").
   * Update this single value once the final editorial name is confirmed.
   */
  editorialSectionLabel: "Insights",
  editorialSectionHref: "/news",
  contactEmail: "advisory@premiumeast.example",
  corridors: [
    { code: "romania" as const, label: "Romania", href: "/destinations/romania" },
    { code: "uae" as const, label: "UAE · Dubai", href: "/destinations/uae" },
    { code: "spain" as const, label: "Spain", href: "/destinations/spain" },
  ],
} as const;
