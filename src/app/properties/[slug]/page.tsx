import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PropertyDetailContent } from "@/components/PropertyDetailContent";
import { getAdvisor, getPublishedProperties } from "@/server/content";

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = (await getPublishedProperties()).find((item) => item.slug === slug);
  if (!property) return {};
  return {
    title: `${property.title} — ${property.city}`,
    description: property.description,
  };
}

export default function PropertyDetailPage({ params }: PageProps<"/properties/[slug]">) {
  return <Suspense fallback={<main className="flex-1" aria-busy="true" />}><PropertyDetail params={params} /></Suspense>;
}

async function PropertyDetail({ params }: Pick<PageProps<"/properties/[slug]">, "params">) {
  const { slug } = await params;
  const properties = await getPublishedProperties();
  const property = properties.find((item) => item.slug === slug);
  if (!property) notFound();
  return <PropertyDetailContent property={property} properties={properties} advisor={await getAdvisor()} />;
}
