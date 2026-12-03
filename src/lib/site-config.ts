export const SITE_CONFIG = {
  brandName: "Premium East8",
  brandTagline: "International Luxury Real Estate & Market Intelligence",
  editorialSectionLabel: "Insights",
  editorialSectionHref: "/news",
  contactEmail: "advisory@premiumeast8.example",
  contactPhone: "+40 21 555 0140",
  corridors: [
    {
      code: "romania" as const,
      label: "Romania",
      shortLabel: "Romania",
      href: "/destinations/romania",
    },
    {
      code: "uae" as const,
      label: "UAE — Dubai",
      shortLabel: "UAE · Dubai",
      href: "/destinations/uae",
    },
    {
      code: "spain" as const,
      label: "Spain",
      shortLabel: "Spain",
      href: "/destinations/spain",
    },
  ],
} as const;
