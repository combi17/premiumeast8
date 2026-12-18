import "server-only";
import { desc, eq } from "drizzle-orm";
import { cacheLife, cacheTag, io } from "next/cache";
import { DEFAULT_ADVISOR, isPerAreaUnitPrice } from "@/data/content";
import { db } from "./db";
import { advisorProfile, articles, properties } from "./db/schema";
import { computeSecondaryPrice, getExchangeRates } from "./exchange-rates";

export const PROPERTY_TAG = "published-properties";
export const ARTICLE_TAG = "published-articles";
export const ADVISOR_TAG = "advisor-profile";

export function propertyRecord(row: typeof properties.$inferSelect) {
  const content = { ...row.content } as typeof row.content & { priceAed?: unknown };
  delete content.priceAed;
  return { ...content, id: row.id, slug: row.slug, createdAt: row.createdAt.toISOString() };
}

export function articleRecord(row: typeof articles.$inferSelect) {
  return { ...row.content, id: row.id, slug: row.slug };
}

async function publishedProperties() {
  "use cache";
  cacheTag(PROPERTY_TAG);
  cacheLife("minutes");
  return (await db().select().from(properties).where(eq(properties.published, true))
    .orderBy(desc(properties.createdAt), properties.id)).map(propertyRecord);
}

async function publishedArticles() {
  "use cache";
  cacheTag(ARTICLE_TAG);
  cacheLife("minutes");
  const rows = await db().select().from(articles).where(eq(articles.published, true));
  return rows.map(articleRecord).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug));
}

async function advisorDetails() {
  "use cache";
  cacheTag(ADVISOR_TAG);
  cacheLife("minutes");
  const [advisor] = await db().select({
    name: advisorProfile.name, role: advisorProfile.role, email: advisorProfile.email,
    phone: advisorProfile.phone, whatsapp: advisorProfile.whatsapp, office: advisorProfile.office,
    photo: advisorProfile.photo, bio: advisorProfile.bio,
    linkedin: advisorProfile.linkedin, facebook: advisorProfile.facebook,
  }).from(advisorProfile).where(eq(advisorProfile.id, 1));
  return advisor ?? DEFAULT_ADVISOR;
}

// Keep database reads and FX fetches out of builds and prefetches, then reuse cached results at request time.
export async function getPublishedProperties() {
  await io();
  const [items, rates] = await Promise.all([publishedProperties(), getExchangeRates()]);
  return items.map((item) => ({
    ...item,
    secondaryPrice: computeSecondaryPrice(
      item.priceEur,
      item.country,
      rates,
      {
        perUnit: isPerAreaUnitPrice(item),
        transactionType: item.transactionType,
      }
    ),
  }));
}

export async function getPublishedArticles() {
  await io();
  return publishedArticles();
}

export async function getAdvisor() {
  await io();
  return advisorDetails();
}
