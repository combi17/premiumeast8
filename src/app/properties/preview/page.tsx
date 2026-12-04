import type { Metadata } from "next";
import { Suspense } from "react";
import { PropertyDetailContent } from "@/components/PropertyDetailContent";

export const metadata: Metadata = {
  title: "Property Preview",
  robots: { index: false, follow: false },
};

async function PreviewContent({ searchParams }: PageProps<"/properties/preview">) {
  const { slug } = await searchParams;
  return <PropertyDetailContent slug={typeof slug === "string" ? slug : ""} />;
}

export default function PreviewPage(props: PageProps<"/properties/preview">) {
  return (
    <Suspense fallback={<main className="flex-1" aria-busy="true" />}>
      <PreviewContent {...props} />
    </Suspense>
  );
}
