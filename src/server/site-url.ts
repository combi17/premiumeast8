import "server-only";

export function siteOrigin() {
  const url = process.env.SITE_URL || (process.env.RAILWAY_PUBLIC_DOMAIN && `https://${process.env.RAILWAY_PUBLIC_DOMAIN}`);
  return url ? new URL(url).origin : undefined;
}

export function isIndexable() {
  return Boolean(siteOrigin() && process.env.SITE_INDEXABLE === "true");
}
