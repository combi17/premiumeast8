import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedProperties } from "@/server/content";
import { PropertyCatalogClient } from "@/components/PropertyCatalogClient";

export const metadata: Metadata = {
  title: "International Property Portfolio",
  description:
    "Browse curated luxury villas, penthouses, and prime residences across Romania, UAE (Dubai), and Spain, and Grade-A corporate office leases in Romania and Dubai.",
};

function CatalogFallback() {
  return (
    <main className="flex-1 bg-surface">
      <div className="mx-auto max-w-[1360px] px-5 py-16 sm:px-8 lg:px-12">
        <div className="h-9 w-72 rounded-[2px] bg-surface-subtle" />
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-80 rounded-[2px] border border-rule bg-canvas"
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function PropertiesPage() {
  return (
    <Suspense fallback={<CatalogFallback />}>
      <PropertyCatalog />
    </Suspense>
  );
}

async function PropertyCatalog() {
  return <PropertyCatalogClient properties={await getPublishedProperties()} />;
}
