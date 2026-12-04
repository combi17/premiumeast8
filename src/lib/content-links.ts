import { getBlogPostBySlug, getPropertyBySlug } from "@/data/mock-data";

export function getPropertyHref(slug: string) {
  return getPropertyBySlug(slug)
    ? "/properties/" + slug
    : "/properties/preview?slug=" + encodeURIComponent(slug);
}

export function getArticleHref(slug: string) {
  return getBlogPostBySlug(slug)
    ? "/news/" + slug
    : "/news/preview?slug=" + encodeURIComponent(slug);
}
