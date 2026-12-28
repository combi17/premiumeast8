"use client";

import { useState } from "react";
import { ContentImage as Image } from "./ContentImage";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate, getArticleHref, getLocalizedArticle, type BlogPost } from "@/data/content";
import { useSlidingIndicator } from "./useSlidingIndicator";
import { useLocale } from "./PreferencesProvider";
import { articleTeaser } from "@/lib/article-blocks";
import { LOCALIZED_ARTICLE_CATEGORIES, MESSAGES } from "@/lib/i18n";

const CATEGORIES = [
  "All",
  "Romania",
  "Dubai & UAE",
  "Spain",
  "Investment Guides",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export function NewsHubClient({ articles }: { articles: BlogPost[] }) {
  const locale = useLocale();
  const t = MESSAGES[locale].insights;
  const categoryLabels = LOCALIZED_ARTICLE_CATEGORIES[locale];

  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const { containerRef, registerItem, rect, animate } = useSlidingIndicator(
    `${activeCategory}:${locale}`
  );

  const filteredPosts = articles
    .filter((post) => activeCategory === "All" || post.category === activeCategory)
    .map((post) => getLocalizedArticle(post, locale));

  const leadPost = filteredPosts[0];
  const companionPosts = filteredPosts.slice(1, 3);
  const archivePosts = filteredPosts.slice(3);

  return (
    <main className="flex-1 bg-surface">
      <section className="mx-auto max-w-[1360px] px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <div className="border-b border-rule pb-0">
          <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl">
            {t.defaultHeading}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.hubDescription}
          </p>

          <div
            ref={containerRef}
            role="tablist"
            aria-label={t.filterByMarket}
            className="no-scrollbar relative mt-7 flex flex-nowrap items-center gap-x-6 overflow-x-auto whitespace-nowrap"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  ref={registerItem(`${category}:${locale}`)}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex min-h-11 shrink-0 items-center pb-2.5 pt-2 text-xs font-semibold tracking-[0.12em] uppercase transition-colors duration-200 ${
                    active ? "text-ink" : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {categoryLabels[category]}
                </button>
              );
            })}

            <span
              aria-hidden="true"
              style={{
                transform: `translate3d(${rect.left}px, 0, 0)`,
                width: `${rect.width}px`,
                opacity: rect.visible ? 1 : 0,
              }}
              className={`pointer-events-none absolute bottom-0 left-0 h-[2px] bg-accent ${
                animate
                  ? "transition-[transform,width,opacity] duration-[220ms] dossier-ease motion-reduce:transition-[opacity] motion-reduce:duration-150"
                  : ""
              }`}
            />
          </div>
        </div>

        <div key={activeCategory} className="animate-content-swap">
          {!leadPost && (
            <p className="mt-12 border border-rule bg-canvas px-6 py-12 text-center text-sm text-ink-muted">
              {t.emptyCategory}
            </p>
          )}
          {leadPost && (
            <div className="mt-12 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
              <article className="group flex flex-col lg:col-span-7">
                <Link
                  href={getArticleHref(leadPost.slug)}
                  className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle"
                >
                  <Image
                    src={leadPost.coverImage}
                    alt={leadPost.coverAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                  />
                </Link>

                <h2 className="mt-6 font-serif text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-accent sm:text-3xl">
                  <Link href={getArticleHref(leadPost.slug)}>
                    {leadPost.title}
                  </Link>
                </h2>

                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule pb-4 text-xs text-ink-muted">
                  <span className="font-medium text-ink-secondary">
                    {categoryLabels[leadPost.category]}
                  </span>
                  <span className="tabular-dossier inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
                    {t.minRead(leadPost.readingTimeMinutes)}
                  </span>
                  <span className="tabular-dossier">
                    {formatDate(leadPost.publishedAt, locale)}
                  </span>
                </div>

                <p className="mt-4 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-[0.96rem]">
                  {articleTeaser(leadPost)}
                </p>

                <div className="mt-6">
                  <Link
                    href={getArticleHref(leadPost.slug)}
                    className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:text-accent"
                  >
                    {t.readFullBriefing}
                    <ArrowRight
                      className="h-3.5 w-3.5 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </article>

              {companionPosts.length > 0 && (
                <div className="flex flex-col divide-y divide-rule border-t border-rule lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12">
                  {companionPosts.map((post, idx) => (
                    <article
                      key={post.id}
                      className={
                        idx === 0
                          ? "py-8 lg:pb-9 lg:pt-0"
                          : "py-8 lg:pb-0 lg:pt-9"
                      }
                    >
                      <Link
                        href={getArticleHref(post.slug)}
                        className="group flex flex-col gap-5 sm:flex-row sm:items-start lg:flex-col"
                      >
                        <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[2px] border border-rule bg-surface-subtle sm:w-48 lg:w-full">
                          <Image
                            src={post.coverImage}
                            alt={post.coverAlt}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="w-full">
                          <h2 className="font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent sm:text-2xl">
                            {post.title}
                          </h2>
                          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                            {articleTeaser(post)}
                          </p>
                          <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
                            <span className="font-medium text-ink-secondary">
                              {categoryLabels[post.category]} ·{" "}
                              {t.minShort(post.readingTimeMinutes)}
                            </span>
                            <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.1em] uppercase text-ink transition-colors group-hover:text-accent">
                              {t.read}
                              <ArrowRight
                                className="h-3.5 w-3.5 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                                strokeWidth={1.75}
                              />
                            </span>
                          </div>
                        </div>
                      </Link>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}

          {archivePosts.length > 0 && (
            <div className="mt-16 border-t border-rule pt-14">
              <h2 className="font-serif text-2xl font-normal text-ink">
                {t.moreBriefings}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {archivePosts.map((post) => (
                  <article
                    key={post.id}
                    className="group flex flex-col border-b border-rule pb-8"
                  >
                    <Link
                      href={getArticleHref(post.slug)}
                      className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle"
                    >
                      <Image
                        src={post.coverImage}
                        alt={post.coverAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                      />
                    </Link>
                    <h3 className="mt-5 font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent">
                      <Link href={getArticleHref(post.slug)}>
                        {post.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {articleTeaser(post)}
                    </p>
                    <div className="mt-4 flex items-center justify-between text-xs text-ink-muted">
                      <span>
                        {categoryLabels[post.category]} ·{" "}
                        {t.minShort(post.readingTimeMinutes)}
                      </span>
                      <Link
                        href={getArticleHref(post.slug)}
                        className="inline-flex items-center gap-1 font-semibold tracking-[0.1em] uppercase text-ink transition-colors group-hover:text-accent"
                      >
                        {t.read}
                        <ArrowRight
                          className="h-3.5 w-3.5 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                          strokeWidth={1.75}
                        />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
