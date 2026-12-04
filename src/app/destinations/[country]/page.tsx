import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COUNTRIES, getCountryBySlug } from "@/data/mock-data";
import { CountryDestinationContent } from "@/components/CountryDestinationContent";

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

export default async function CountryDestinationPage({
  params,
}: PageProps<"/destinations/[country]">) {
  const { country: slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();
  return <CountryDestinationContent country={country} />;
}
