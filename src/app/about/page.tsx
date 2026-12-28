import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";
import { AboutContent } from "@/components/AboutContent";

export const metadata: Metadata = {
  title: `About ${SITE_CONFIG.brandName}`,
  description:
    "Cross-border real estate advisory only for buyers in Romania, UAE (Dubai), and Spain, and corporate tenants in Romania and Dubai.",
};

export default function AboutPage() {
  return <AboutContent />;
}
