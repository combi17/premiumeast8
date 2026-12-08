import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArticleDetailContent } from "@/components/ArticleDetailContent";
import { getPublishedArticles } from "@/server/content";

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = (await getPublishedArticles()).find((item) => item.slug === slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default function NewsArticlePage({ params }: PageProps<"/news/[slug]">) {
  return <Suspense fallback={<main className="flex-1" aria-busy="true" />}><NewsArticle params={params} /></Suspense>;
}

async function NewsArticle({ params }: Pick<PageProps<"/news/[slug]">, "params">) {
  const { slug } = await params;
  const articles = await getPublishedArticles();
  const post = articles.find((item) => item.slug === slug);
  if (!post) notFound();
  return <ArticleDetailContent post={post} articles={articles} />;
}
