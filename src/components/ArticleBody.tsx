import { ContentImage as Image } from "./ContentImage";
import { parseInline, plainText, type ArticleBlock } from "@/lib/article-blocks";

const NO_CITATIONS = new Set<string>();
const SOURCES_HEADING = /^(sources|references|methodology|surse|bibliografie|metodologie)/i;

export function InlineText({ text, citations = NO_CITATIONS }: { text: string; citations?: Set<string> }) {
  return parseInline(text).map((part, index) => {
    if (part.kind === "strong") return <strong key={index} className="font-semibold text-ink">{part.text}</strong>;
    if (part.kind === "link") {
      return (
        <a
          key={index}
          href={part.href}
          target="_blank"
          rel="noreferrer noopener"
          className="underline decoration-rule-strong underline-offset-4 transition-colors hover:text-accent"
        >
          {part.text}
        </a>
      );
    }
    if (part.kind === "citation") {
      return (
        <sup key={index} className="ml-0.5 text-[0.65em] font-medium leading-none text-ink-muted">
          {part.text.split(/\s*,\s*/).map((number, k) => (
            <span key={number}>
              {k > 0 && ","}
              {citations.has(number)
                ? <a href={`#source-${number}`} className="transition-colors hover:text-accent">{number}</a>
                : number}
            </span>
          ))}
        </sup>
      );
    }
    return part.text;
  });
}

export function ArticleBody({ blocks, pullQuote }: { blocks: ArticleBlock[]; pullQuote?: string }) {
  const citations = new Set(
    blocks.flatMap((block) => (block.type === "references" ? block.items.map((item) => item.number) : []))
  );
  const paragraphs = blocks.flatMap((block, index) => (block.type === "paragraph" ? [index] : []));
  const quoteAfter = paragraphs[1] ?? paragraphs[0] ?? blocks.length - 1;
  let section = "";
  let inSources = false;

  return (
    <div className="text-base leading-[1.75] text-ink-secondary sm:text-[1.0625rem]">
      {blocks.map((block, index) => {
        if (block.type === "heading") {
          section = block.text;
          if (block.level === 2) inSources = SOURCES_HEADING.test(block.text);
        }
        const quote = pullQuote && index === quoteAfter && (
          <blockquote className="my-9 border-y border-rule py-6 font-serif text-xl font-normal leading-relaxed text-ink sm:text-2xl">
            “{pullQuote}”
          </blockquote>
        );
        return (
          <div key={index}>
            <Block block={block} first={index === 0} section={section} small={inSources} citations={citations} />
            {quote}
          </div>
        );
      })}
    </div>
  );
}

function Block({ block, first, section, small, citations }: {
  block: ArticleBlock;
  first: boolean;
  section: string;
  small: boolean;
  citations: Set<string>;
}) {
  switch (block.type) {
    case "heading":
      return block.level === 2 ? (
        <h2
          id={block.id}
          className={`scroll-mt-28 font-serif font-normal leading-[1.25] tracking-[-0.015em] text-ink ${
            small ? "text-[1.375rem]" : "text-[1.5625rem] sm:text-[1.8125rem]"
          } ${first ? "mb-4" : "mb-4 mt-11 border-t border-rule pt-8 sm:mb-[1.125rem] sm:mt-14 sm:pt-10"}`}
        >
          {block.text}
        </h2>
      ) : (
        <h3 id={block.id} className={`mb-3 scroll-mt-28 font-serif text-xl font-normal leading-snug text-ink sm:text-[1.375rem] ${first ? "" : "mt-9"}`}>
          {block.text}
        </h3>
      );
    case "paragraph":
      return (
        <p className={small ? "mb-4 text-[0.8125rem] leading-[1.65] text-ink-muted" : "mb-[1.375rem]"}>
          <InlineText text={block.text} citations={citations} />
        </p>
      );
    case "caption":
      return <p className="mb-6 text-xs leading-relaxed text-ink-muted"><InlineText text={block.text} citations={citations} /></p>;
    case "image":
      return (
        <figure className={first ? "mb-8" : "my-8"}>
          {/* The stored file has no recorded size, so the browser sets the height. */}
          <Image
            src={block.src}
            alt={plainText(block.caption) || section}
            width={1280}
            height={720}
            className="h-auto w-full rounded-[2px] border border-rule bg-surface-subtle"
          />
          {block.caption && (
            <figcaption className="mt-2.5 text-xs leading-relaxed text-ink-muted">
              <InlineText text={block.caption} citations={citations} />
            </figcaption>
          )}
        </figure>
      );
    case "figures":
      return (
        <dl className={`mb-7 grid divide-y divide-rule border-y border-rule sm:divide-x sm:divide-y-0 ${
          block.items.length === 4 ? "sm:grid-cols-4" : block.items.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
        }`}>
          {block.items.map((item, index) => (
            <div key={index} className="flex flex-col py-5 sm:px-5 sm:first:pl-0 sm:last:pr-0">
              <dt className="order-2 mt-2.5 text-[0.8125rem] leading-[1.45]">
                {item.label}
                {item.note && (
                  <span className="mt-0.5 block text-xs text-ink-muted">
                    <InlineText text={item.note} citations={citations} />
                  </span>
                )}
              </dt>
              <dd className="tabular-dossier order-1 font-serif text-[1.75rem] leading-[1.1] text-ink">{item.value}</dd>
            </div>
          ))}
        </dl>
      );
    case "list": {
      const items = block.items.map((item, index) => (
        <li key={index} className="relative">
          {!block.ordered && (
            <span aria-hidden="true" className="absolute -left-[23px] top-[0.68em] h-1.5 w-1.5 rounded-[1px] bg-accent" />
          )}
          <InlineText text={item} citations={citations} />
        </li>
      ));
      return block.ordered
        ? <ol className="mb-7 list-decimal space-y-2.5 pl-5 marker:text-ink-muted">{items}</ol>
        : <ul className="mb-7 space-y-2.5 border-l border-rule pl-5">{items}</ul>;
    }
    case "table": {
      const [head, ...rows] = block.rows;
      return (
        <div className="mb-7 overflow-x-auto rounded-[2px] border border-rule">
          <table className="tabular-dossier w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-rule bg-canvas">
                {head.map((cell, index) => (
                  <th key={index} scope="col" className="px-4 py-3 text-xs font-semibold text-ink">
                    <InlineText text={cell} citations={citations} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-rule bg-surface">
              {rows.map((row, index) => (
                <tr key={index} className="align-top">
                  {row.map((cell, k) => (
                    <td key={k} className={`px-4 py-3 leading-relaxed ${k === 0 ? "font-medium text-ink" : ""}`}>
                      <InlineText text={cell} citations={citations} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    case "references":
      return (
        <ol className="mb-5 text-[0.8125rem] leading-[1.6] text-ink-muted">
          {block.items.map((item) => (
            <li
              key={item.number}
              id={`source-${item.number}`}
              className="grid scroll-mt-28 grid-cols-[1.75rem_minmax(0,1fr)] border-t border-rule py-2.5"
            >
              <span className="tabular-dossier text-ink">{item.number}</span>
              <span className="break-words"><InlineText text={item.text} citations={citations} /></span>
            </li>
          ))}
        </ol>
      );
  }
}
