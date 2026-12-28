"use client";

import { useMemo, useState } from "react";
import { ArticleBody, InlineText } from "./ArticleBody";
import { ContentImage as Image } from "./ContentImage";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import {
  formatDate,
  getRelatedBlogPosts,
  getArticleHref,
  type BlogPost,
} from "@/data/content";
import { useLocale } from "./PreferencesProvider";
import { articleTeaser, parseArticleBody, repeats } from "@/lib/article-blocks";
import { LOCALIZED_ARTICLE_CATEGORIES, MESSAGES } from "@/lib/i18n";

export function ArticleDetailContent({
  post,
  articles,
}: {
  post: BlogPost;
  articles: BlogPost[];
}) {
  const locale = useLocale();
  const t = MESSAGES[locale].insights;
  const categoryLabels = LOCALIZED_ARTICLE_CATEGORIES[locale];
  const relatedPosts = getRelatedBlogPosts(articles, post);

  const { lead, coverCaption, blocks, sections } = useMemo(() => {
    const parsed = parseArticleBody(post.content);
    const summary = repeats(post.excerpt, post.title) ? "" : post.excerpt;
    // The first line under the cover is its credit; a copied summary is shown once.
    const credit = parsed[0]?.type === "caption" ? parsed.shift() : undefined;
    if (summary && parsed[0]?.type === "paragraph" && repeats(summary, parsed[0].text)) parsed.shift();
    return {
      lead: summary,
      coverCaption: credit?.type === "caption" ? credit.text : "",
      blocks: parsed,
      sections: parsed.flatMap((block) => (block.type === "heading" && block.level === 2 ? [block] : [])),
    };
  }, [post]);
  const hasRail = sections.length >= 3;
  // Wide covers (charts, banners) keep their own shape instead of being cropped.
  const [wideRatio, setWideRatio] = useState<number>();

  return (
    <main className="flex-1 bg-surface">
      <article className={`mx-auto px-5 pb-20 pt-10 sm:px-8 sm:pt-14 ${hasRail ? "max-w-[1360px] lg:px-12" : "max-w-[44rem]"}`}>
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          {t.backToInsights}
        </Link>

        <h1 className="mt-6 max-w-4xl font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-rule py-3.5 text-xs text-ink-muted">
          <span className="font-medium text-ink-secondary">
            {categoryLabels[post.category]}
          </span>
          <span className="tabular-dossier inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
            {t.minRead(post.readingTimeMinutes)}
          </span>
          <span>{post.author}</span>
          <span className="tabular-dossier">
            {formatDate(post.publishedAt, locale)}
          </span>
        </div>

        <div className={hasRail ? "mt-8 grid items-start gap-12 lg:mt-12 lg:grid-cols-12 lg:gap-14" : "mt-8"}>
          {hasRail && (
            <aside className="hidden lg:sticky lg:top-28 lg:col-span-4 lg:block">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-ink">
                {t.onThisPage}
              </h2>
              <nav aria-label={t.onThisPage}>
                <ul className="mt-3 space-y-2 border-l border-rule pl-4 text-[0.8125rem]">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-0.5 leading-snug text-ink-muted transition-colors hover:text-accent"
                      >
                        {section.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </aside>
          )}

          <div className={hasRail ? "min-w-0 max-w-[40rem] lg:col-span-8" : "min-w-0"}>
            <figure>
              <div
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle"
                style={wideRatio ? { aspectRatio: wideRatio } : undefined}
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 768px) 100vw, 640px"
                  className="object-cover"
                  onLoad={(event) => {
                    const { naturalWidth, naturalHeight } = event.currentTarget;
                    const ratio = naturalWidth / naturalHeight;
                    setWideRatio(ratio > 1.9 ? ratio : undefined);
                  }}
                />
              </div>
              {coverCaption && (
                <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted"><InlineText text={coverCaption} /></figcaption>
              )}
            </figure>

            {lead && (
              <p className="mt-9 text-lg leading-relaxed text-ink sm:text-xl sm:leading-[1.6]">{lead}</p>
            )}
            <div className={lead ? "mt-7" : "mt-9"}>
              <ArticleBody blocks={blocks} pullQuote={post.pullQuote} />
            </div>

            <div className="mt-12 rounded-[2px] border border-rule bg-surface-tint p-6 sm:p-8">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {t.requestBriefingTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                {t.requestBriefingBody}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={`/contact${
                    post.relatedCountry ? `?country=${post.relatedCountry}` : ""
                  }`}
                  className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
                >
                  {t.speakWithAdvisor}
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </Link>
                {post.relatedCountry && (
                  <Link
                    href={`/destinations/${post.relatedCountry}`}
                    className="inline-flex items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
                  >
                    {t.explorePortfolio(categoryLabels[post.category])}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="border-t border-rule bg-canvas py-16">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="font-serif text-2xl font-normal text-ink">
              {t.relatedInsights}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedPosts.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col gap-5 rounded-[2px] border border-rule bg-surface p-5 sm:flex-row sm:items-start"
                >
                  <Link
                    href={getArticleHref(item.slug)}
                    className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[2px] border border-rule bg-surface-subtle sm:w-44"
                  >
                    <Image
                      src={item.coverImage}
                      alt={item.coverAlt}
                      fill
                      sizes="180px"
                      className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                    />
                  </Link>
                  <div>
                    <h3 className="font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
                      <Link href={getArticleHref(item.slug)}>{item.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-2">
                      {articleTeaser(item)}
                    </p>
                    <p className="mt-3 text-xs text-ink-secondary">
                      {categoryLabels[item.category]} ·{" "}
                      {t.minRead(item.readingTimeMinutes)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
