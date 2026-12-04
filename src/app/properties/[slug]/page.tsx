import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROPERTIES, getPropertyBySlug } from "@/data/mock-data";
import { PropertyDetailContent } from "@/components/PropertyDetailContent";

export function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/properties/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: `${property.title} — ${property.city}`,
    description: property.description,
  };
}

export default async function PropertyDetailPage({
  params,
}: PageProps<"/properties/[slug]">) {
  const { slug } = await params;
  if (!getPropertyBySlug(slug)) notFound();
  return <PropertyDetailContent slug={slug} />;
}
