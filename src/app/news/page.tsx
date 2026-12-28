import type { Metadata } from "next";
import { Suspense } from "react";
import { getPublishedArticles } from "@/server/content";
import { NewsHubClient } from "@/components/NewsHubClient";

export const metadata: Metadata = {
  title: "Insights & Market Intelligence",
  description:
    "Editorial research on prime residential yields and residency & tax frameworks across Romania, UAE (Dubai), and Spain, and Grade-A corporate office leasing in Romania and Dubai.",
};

export default function NewsPage() {
  return <Suspense fallback={<main className="flex-1" aria-busy="true" />}><NewsHub /></Suspense>;
}

async function NewsHub() {
  return <NewsHubClient articles={await getPublishedArticles()} />;
}
