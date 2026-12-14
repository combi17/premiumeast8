import { Suspense } from "react";
import { getPublishedArticles, getPublishedProperties } from "@/server/content";
import { HomeContentClient } from "@/components/HomeContentClient";

export default function HomePage() {
  return (
    <Suspense fallback={<main className="flex-1" aria-busy="true" />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const [properties, articles] = await Promise.all([
    getPublishedProperties(),
    getPublishedArticles(),
  ]);

  return <HomeContentClient properties={properties} articles={articles} />;
}
