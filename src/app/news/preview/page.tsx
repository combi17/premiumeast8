import type { Metadata } from "next";
import { Suspense } from "react";
import { ArticleDetailContent } from "@/components/ArticleDetailContent";

export const metadata: Metadata = {
  title: "Article Preview",
  robots: { index: false, follow: false },
};

async function PreviewContent({ searchParams }: PageProps<"/news/preview">) {
  const { slug } = await searchParams;
  return <ArticleDetailContent slug={typeof slug === "string" ? slug : ""} />;
}

export default function PreviewPage(props: PageProps<"/news/preview">) {
  return (
    <Suspense fallback={<main className="flex-1" aria-busy="true" />}>
      <PreviewContent {...props} />
    </Suspense>
  );
}
