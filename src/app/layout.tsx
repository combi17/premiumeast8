import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { SITE_CONFIG } from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SavedPropertiesProvider } from "@/components/SavedPropertiesProvider";
import { DemoContentProvider } from "@/components/DemoContentProvider";
import { RouteTransition } from "@/components/RouteTransition";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni-moda",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} — International Luxury Real Estate & Market Intelligence`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Curated residences, high-yield investments, and Grade-A corporate office leases across Romania, UAE (Dubai), and Spain.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${manrope.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        <DemoContentProvider>
          <SavedPropertiesProvider>
            <RouteTransition header={<SiteHeader />} footer={<SiteFooter />}>
              {children}
            </RouteTransition>
          </SavedPropertiesProvider>
        </DemoContentProvider>
      </body>
    </html>
  );
}
