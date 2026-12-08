import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { isIndexable, siteOrigin } from "@/server/site-url";

export default async function robots(): Promise<MetadataRoute.Robots> {
  await connection();
  if (!isIndexable()) return { rules: { userAgent: "*", disallow: "/" } };
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin"] },
    sitemap: `${siteOrigin()}/sitemap.xml`,
  };
}
