"use client";

import { useRef } from "react";
import { ContentImage as Image } from "./ContentImage";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { formatDate, getArticleHref, getLocalizedArticle, type BlogPost } from "@/data/content";
import { useLocale } from "./PreferencesProvider";
import { articleTeaser } from "@/lib/article-blocks";
import { LOCALIZED_ARTICLE_CATEGORIES, MESSAGES } from "@/lib/i18n";
import { gsap, MOTION_MEDIA, useGSAP } from "@/lib/gsap";

interface InsightsSpreadProps {
  leadPost: BlogPost;
  companionPosts: BlogPost[];
  heading?: string;
  description?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  surface?: "white" | "canvas";
}

export function InsightsSpread({
  leadPost: baseLeadPost,
  companionPosts: baseCompanionPosts,
  heading,
  description,
  viewAllHref = "/news",
  viewAllLabel,
  surface = "canvas",
}: InsightsSpreadProps) {
  const locale = useLocale();
  const t = MESSAGES[locale].insights;
  const categories = LOCALIZED_ARTICLE_CATEGORIES[locale];
  const leadPost = getLocalizedArticle(baseLeadPost, locale);
  const companionPosts = baseCompanionPosts.map((post) => getLocalizedArticle(post, locale));

  const resolvedHeading = heading ?? t.defaultHeading;
  const resolvedDescription = description ?? t.defaultDescription;
  const resolvedViewAll = viewAllLabel ?? t.allInsights;
  const bgClass = surface === "white" ? "bg-surface" : "bg-canvas";
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        MOTION_MEDIA,
        (context) => {
          const { isDesktop, reduceMotion } = context.conditions ?? {};
          if (reduceMotion) return;

          const gridEl = sectionRef.current?.querySelector("[data-gsap='insights-grid']");
          if (!gridEl) return;

          const tl = gsap.timeline({
            defaults: { ease: "power3.out" },
            scrollTrigger: {
              trigger: gridEl,
              start: "top 84%",
              once: true,
            },
          });

          if (isDesktop) {
            tl.from(
              "[data-gsap='insights-lead']",
              {
                autoAlpha: 0,
                y: 12,
                duration: 0.6,
                clearProps: "transform,opacity,visibility",
              },
              0
            ).from(
              "[data-gsap='insights-lead-media']",
              {
                scale: 1.045,
                duration: 0.75,
                clearProps: "transform",
              },
              0
            );

            if (sectionRef.current?.querySelector("[data-gsap='insights-divider']")) {
              tl.from(
                "[data-gsap='insights-divider']",
                {
                  scaleY: 0,
                  duration: 0.65,
                  clearProps: "transform",
                },
                0.06
              );
            }

            if (sectionRef.current?.querySelector("[data-gsap='insights-companion']")) {
              tl.from(
                "[data-gsap='insights-companion']",
                {
                  autoAlpha: 0,
                  x: 12,
                  duration: 0.55,
                  stagger: 0.1,
                  clearProps: "transform,opacity,visibility",
                },
                0.1
              );
            }
          } else {
            tl.from(
              "[data-gsap='insights-lead'], [data-gsap='insights-companion']",
              {
                autoAlpha: 0,
                y: 8,
                duration: 0.45,
                stagger: 0.08,
                clearProps: "transform,opacity,visibility",
              },
              0
            );
          }
        },
        sectionRef
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className={`border-t border-rule ${bgClass} py-16 sm:py-20 lg:py-24`}
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-rule pb-8 lg:flex-row lg:items-end">
          <div>
            <h2 className="font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl">
              {resolvedHeading}
            </h2>
            {resolvedDescription && (
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-[0.95rem]">
                {resolvedDescription}
              </p>
            )}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-[2px] border border-rule-strong bg-control px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
            >
              {resolvedViewAll}
              <ArrowRight className="h-3.5 w-3.5 text-accent" strokeWidth={1.75} />
            </Link>
          )}
        </div>

        <div
          data-gsap="insights-grid"
          className="mt-10 grid items-start gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12"
        >
          <article
            data-gsap="insights-lead"
            className="group flex flex-col lg:col-span-7"
          >
            <Link
              href={getArticleHref(leadPost.slug)}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle"
            >
              <div
                data-gsap="insights-lead-media"
                className="relative h-full w-full"
              >
                <Image
                  src={leadPost.coverImage}
                  alt={leadPost.coverAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover transition-transform duration-700 dossier-ease group-hover:scale-[1.02]"
                />
              </div>
            </Link>

            <h3 className="mt-6 font-serif text-2xl font-normal leading-snug text-ink transition-colors group-hover:text-accent sm:text-3xl">
              <Link href={getArticleHref(leadPost.slug)}>{leadPost.title}</Link>
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-b border-rule pb-4 text-xs text-ink-muted">
              <span className="font-medium text-ink-secondary">
                {categories[leadPost.category]}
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
                {t.readBriefing}
                <ArrowRight
                  className="h-3.5 w-3.5 text-accent transition-transform duration-300 dossier-ease group-hover:translate-x-1"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </article>

          <div className="relative flex flex-col divide-y divide-rule border-t border-rule lg:col-span-5 lg:border-t-0 lg:pl-12">
            <span
              aria-hidden="true"
              data-gsap="insights-divider"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-px origin-top bg-rule lg:block"
            />
            {companionPosts.map((post, idx) => (
              <article
                key={post.id}
                data-gsap="insights-companion"
                className={
                  idx === 0 ? "py-8 lg:pb-9 lg:pt-0" : "py-8 lg:pb-0 lg:pt-9"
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
                    <h3 className="font-serif text-xl font-normal leading-snug text-ink transition-colors group-hover:text-accent sm:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {articleTeaser(post)}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ink-muted">
                      <span className="font-medium text-ink-secondary">
                        {categories[post.category]} ·{" "}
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
        </div>
      </div>
    </section>
  );
}
