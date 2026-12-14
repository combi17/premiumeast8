import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { COUNTRIES, getArticleHref, getPropertyHref } from "@/data/content";
import { getPublishedArticles, getPublishedProperties } from "@/server/content";
import { isIndexable, siteOrigin } from "@/server/site-url";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  if (!isIndexable()) return [];
  const origin = siteOrigin();
  const [properties, articles] = await Promise.all([getPublishedProperties(), getPublishedArticles()]);
  const paths = ["/", "/properties", "/news", "/about", "/contact", "/legal/gdpr", "/legal/cookies", "/legal/anpc", ...COUNTRIES.map((country) => `/destinations/${country.slug}`)];
  return [
    ...paths.map((path) => ({ url: `${origin}${path}` })),
    ...properties.map(({ slug }) => ({ url: `${origin}${getPropertyHref(slug)}` })),
    ...articles.map(({ slug }) => ({ url: `${origin}${getArticleHref(slug)}` })),
  ];
}
