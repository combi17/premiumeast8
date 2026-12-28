import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { Suspense } from "react";
import { SITE_CONFIG } from "@/lib/site-config";
import { SiteHeader } from "@/components/SiteHeader";
import { AdminNavSlot } from "@/components/AdminNavSlot";
import { SiteFooter } from "@/components/SiteFooter";
import { SavedPropertiesProvider } from "@/components/SavedPropertiesProvider";
import { PreferencesProvider } from "@/components/PreferencesProvider";
import { RouteTransition } from "@/components/RouteTransition";
import "./globals.css";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-bodoni-moda",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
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
    "Curated residences and high-yield investments across Romania, UAE (Dubai), and Spain, with Grade-A corporate office leases in Romania and Dubai.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const PREFERENCES_INIT_SCRIPT = `(function(){try{if(localStorage.getItem("pe8-theme")==="dark"){document.documentElement.dataset.theme="dark";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#121312");}if(localStorage.getItem("pe8-locale")==="ro"){document.documentElement.lang="ro";}}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${bodoniModa.variable} ${manrope.variable} h-full`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: PREFERENCES_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-surface text-ink font-sans">
        <PreferencesProvider>
          <SavedPropertiesProvider>
            <Suspense fallback={<div className="flex-1" aria-busy="true" />}>
              <RouteTransition
                header={
                  <SiteHeader
                    adminBar={<AdminNavSlot variant="bar" />}
                    adminDrawer={<AdminNavSlot variant="drawer" />}
                  />
                }
                footer={<SiteFooter />}
              >
                {children}
              </RouteTransition>
            </Suspense>
          </SavedPropertiesProvider>
        </PreferencesProvider>
      </body>
    </html>
  );
}
