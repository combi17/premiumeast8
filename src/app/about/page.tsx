import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: `About ${SITE_CONFIG.brandName}`,
  description:
    "Buyer- and corporate-tenant-only cross-border real estate advisory across Romania, UAE (Dubai), and Spain.",
};

export default function AboutPage() {
  return <AboutContent />;
}
