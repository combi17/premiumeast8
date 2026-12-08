import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { COUNTRIES, getCountryBySlug } from "@/data/content";
import { CountryDestinationContent } from "@/components/CountryDestinationContent";
import { getAdvisor, getPublishedArticles, getPublishedProperties } from "@/server/content";

export function generateStaticParams() {
  return COUNTRIES.map((country) => ({ country: country.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/destinations/[country]">): Promise<Metadata> {
  const { country: slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};
  return {
    title: `${country.name} Luxury Real Estate`,
    description: country.shortDescription,
  };
}

export default function CountryDestinationPage({ params }: PageProps<"/destinations/[country]">) {
  return <Suspense fallback={<main className="flex-1" aria-busy="true" />}><CountryDestination params={params} /></Suspense>;
}

async function CountryDestination({ params }: Pick<PageProps<"/destinations/[country]">, "params">) {
  const { country: slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();
  const [properties, articles, advisor] = await Promise.all([
    getPublishedProperties(), getPublishedArticles(), getAdvisor(),
  ]);
  return <CountryDestinationContent country={country} properties={properties} articles={articles} advisor={advisor} />;
}
