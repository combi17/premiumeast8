import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import {
  BLOG_POSTS,
  formatDate,
  getBlogPostBySlug,
  getRelatedBlogPosts,
} from "@/data/mock-data";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/news/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function NewsArticlePage({
  params,
}: PageProps<"/news/[slug]">) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const relatedPosts = getRelatedBlogPosts(post, 2);

  return (
    <main className="flex-1 bg-surface">
      <article className="mx-auto max-w-3xl px-5 pb-20 pt-10 sm:px-8 sm:pt-14">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-xs font-medium text-ink-secondary transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} />
          Back to Insights
        </Link>

        <h1 className="mt-6 font-serif text-3xl font-normal leading-[1.12] tracking-[-0.02em] text-ink sm:text-4xl lg:text-[2.75rem]">
          {post.title}
        </h1>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-rule py-3.5 text-xs text-ink-muted">
          <span className="font-medium text-ink-secondary">{post.category}</span>
          <span className="tabular-dossier inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" strokeWidth={1.6} />
            {post.readingTimeMinutes} min read
          </span>
          <span>{post.author}</span>
          <span className="tabular-dossier">{formatDate(post.publishedAt)}</span>
        </div>

        <div className="relative mt-8 aspect-[16/10] w-full overflow-hidden rounded-[2px] border border-rule bg-surface-subtle">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 space-y-6 text-base leading-[1.78] text-ink-secondary">
          <p className="text-lg leading-relaxed text-ink">{post.excerpt}</p>

          {post.content.slice(0, 2).map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          {/* Editorial hairline pull-quote (top & bottom rules, pure typography) */}
          <blockquote className="my-8 border-y border-rule py-6 font-serif text-xl font-normal leading-relaxed text-ink sm:text-2xl">
            “{post.pullQuote}”
          </blockquote>

          {post.content.slice(2).map((paragraph, idx) => (
            <p key={`tail-${idx}`}>{paragraph}</p>
          ))}
        </div>

        {/* Quiet warm-stone briefing CTA */}
        <div className="mt-12 rounded-[2px] border border-rule bg-surface-tint p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-normal text-ink">
            Request tailored market briefing
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
            Discuss yield models, residency or NIE structuring, or current
            off-market availability directly with our regional desk.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link
              href={`/contact${
                post.relatedCountry ? `?country=${post.relatedCountry}` : ""
              }`}
              className="inline-flex items-center gap-2 rounded-[2px] bg-accent px-5 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-white transition-colors hover:bg-accent-hover"
            >
              Speak with an Advisor
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            {post.relatedCountry && (
              <Link
                href={`/destinations/${post.relatedCountry}`}
                className="inline-flex items-center gap-2 rounded-[2px] border border-rule-strong bg-surface px-4 py-2.5 text-xs font-semibold tracking-[0.1em] uppercase text-ink transition-colors hover:border-ink"
              >
                Explore {post.category} Portfolio
              </Link>
            )}
          </div>
        </div>
      </article>

      {/* Related Briefings */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-rule bg-canvas py-16">
          <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
            <h2 className="font-serif text-2xl font-normal text-ink">
              Related Insights
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
              {relatedPosts.map((item) => (
                <article
                  key={item.id}
                  className="group flex flex-col gap-5 rounded-[2px] border border-rule bg-surface p-5 sm:flex-row sm:items-start"
                >
                  <Link
                    href={`/news/${item.slug}`}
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
                      <Link href={`/news/${item.slug}`}>{item.title}</Link>
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-ink-muted line-clamp-2">
                      {item.excerpt}
                    </p>
                    <p className="mt-3 text-xs text-ink-secondary">
                      {item.category} · {item.readingTimeMinutes} min read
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
