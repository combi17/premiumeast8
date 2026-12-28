/**
 * An article body is stored as plain lines. Lines may carry simple markers
 * ("## heading", "- item", "value | label | period", "![caption](image)"), and
 * unmarked text pasted from a report is read for the same structure.
 */
export type ArticleBlock =
  | { type: "heading"; level: 2 | 3; id: string; text: string }
  | { type: "paragraph"; text: string }
  | { type: "caption"; text: string }
  | { type: "image"; src: string; caption: string }
  | { type: "figures"; items: { value: string; label: string; note: string }[] }
  | { type: "list"; ordered: boolean; items: string[] }
  | { type: "table"; rows: string[][] }
  | { type: "references"; items: { number: string; text: string }[] };

export interface InlinePart {
  kind: "text" | "strong" | "link" | "citation";
  text: string;
  href?: string;
}

const IMAGE = /^!\[(.*)\]\((\/api\/media\/[a-f0-9-]+\.webp)\)$/;
const TRAILING_CITATION = /(?:\s*\[\d+(?:\s*,\s*\d+)*\])+$/;
const REFERENCE = /^\[(\d+)\]\s+(\S.*)$/;
const BULLET = /^[•·▪‣◦●*–-]\s+(\S.*)$/;
const NUMBERED = /^\d{1,2}[.)]\s+(\S.*)$/;
const CREDIT = /(^|[.!?)]\s+)(Photo|Photos|Foto|Image|Imagine|Credit)\s*:/i;
const FIGURE = /^[+−-]?\s*(?:[€$£]|EUR|AED|RON)?\s*\d[\d.,\s]*(?:\s?(?:%|€|m²|mp|sqft|bn|m|k|million|mil\.?))*(?:\/\s?(?:m²|sqft|month|lună))?$/i;

/** The text without markers, for alternative text and length checks. */
export function plainText(line: string) {
  return line.replace(/\[([^\]]+)\]\(https?:[^\s)]+\)/g, "$1").replace(/\*\*/g, "");
}

const isFigure = (line: string) => line.length <= 24 && FIGURE.test(line);
const isCaption = (line: string) => CREDIT.test(line) && plainText(line).length <= 240;
const isShortLabel = (line: string) =>
  line.length > 0 && line.length <= 60 && !/[.!?;:]$/.test(line) && !isFigure(line);
const isPeriod = (line: string) => TRAILING_CITATION.test(line) || /\b(19|20)\d{2}\b/.test(line);

function cells(line: string) {
  const parts = (line.includes("\t") ? line.split("\t") : line.split(" | ")).map((cell) => cell.trim());
  return parts.length > 1 && parts.every((cell) => cell.length <= 160) && !REFERENCE.test(line) ? parts : [];
}

/** A short unpunctuated line directly above longer text reads as a heading. */
function looksLikeHeading(line: string, next: string) {
  return line.length <= 90
    && line.split(" ").length <= 14
    && !/[.!;:,…]$/.test(line)
    && !TRAILING_CITATION.test(line)
    && /^[\p{Lu}\d¿“"„]/u.test(line)
    && /\p{L}{3}/u.test(line)
    && !isCaption(line) && !isFigure(line) && !BULLET.test(line) && !REFERENCE.test(line) && !cells(line).length
    && (next.length >= 120 || isCaption(next) || isFigure(next) || BULLET.test(next) || NUMBERED.test(next)
      || IMAGE.test(next) || cells(next).length > 0);
}

/** "Golden Mile. The coastal stretch…" opens with a place name that can be emphasised. */
function openingName(line: string) {
  const match = line.match(/^(\p{Lu}[^.!?:*[]{2,78})\.\s+(?=\p{Lu})/u);
  if (!match || line.length < match[0].length + 90) return "";
  const long = match[1].split(/[\s–-]+/).filter((word) => word.length > 3);
  return long.length && long.filter((word) => /^\p{Lu}/u.test(word)).length / long.length >= 0.6 ? match[1] : "";
}

function headingId(text: string, used: Set<string>) {
  const base = text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";
  let id = base;
  for (let copy = 2; used.has(id); copy += 1) id = `${base}-${copy}`;
  used.add(id);
  return id;
}

export function parseArticleBody(content: string[]): ArticleBlock[] {
  const lines = content.map((line) => line.trim()).filter(Boolean);
  const marked = lines.some((line) => /^#{2,3} /.test(line));
  const ids = new Set<string>();
  const blocks: ArticleBlock[] = [];
  const runLength = (start: number, test: (line: string) => boolean) => {
    let end = start;
    while (end < lines.length && test(lines[end])) end += 1;
    return end - start;
  };
  const heading = (text: string, level: 2 | 3) =>
    blocks.push({ type: "heading", level, id: headingId(text, ids), text });

  for (let i = 0; i < lines.length;) {
    const line = lines[i];

    const marker = line.match(/^(#{2,3})\s+(.+)$/);
    if (marker) {
      heading(marker[2], marker[1].length === 2 ? 2 : 3);
      i += 1;
      continue;
    }

    const image = line.match(IMAGE);
    if (image) {
      blocks.push({ type: "image", caption: image[1].trim(), src: image[2] });
      i += 1;
      continue;
    }

    const width = cells(line).length;
    if (width) {
      const count = runLength(i, (row) => cells(row).length === width);
      const rows = lines.slice(i, i + count).map(cells);
      if (count >= 2 && count <= 4 && width <= 3 && rows.every((row) => isFigure(row[0]))) {
        blocks.push({ type: "figures", items: rows.map(([value, label, note = ""]) => ({ value, label, note })) });
        i += count;
        continue;
      }
      if (count >= 2) {
        blocks.push({ type: "table", rows });
        i += count;
        continue;
      }
    }

    // Unmarked figures: a run of values, then a label (and period) for each one.
    const values = runLength(i, isFigure);
    if (values >= 2 && values <= 4) {
      const pairs = lines.slice(i + values, i + 3 * values);
      const labels = pairs.slice(0, values);
      if (pairs.length === 2 * values && pairs.every((text, k) => isShortLabel(text) && isPeriod(text) === (k % 2 === 1))) {
        blocks.push({
          type: "figures",
          items: lines.slice(i, i + values).map((value, k) => ({ value, label: pairs[2 * k], note: pairs[2 * k + 1] })),
        });
        i += 3 * values;
        continue;
      }
      if (labels.length === values && labels.every(isShortLabel) && !isShortLabel(lines[i + 2 * values] ?? "")) {
        blocks.push({
          type: "figures",
          items: lines.slice(i, i + values).map((value, k) => ({ value, label: labels[k], note: "" })),
        });
        i += 2 * values;
        continue;
      }
    }

    const references = runLength(i, (item) => REFERENCE.test(item));
    if (references) {
      blocks.push({
        type: "references",
        items: lines.slice(i, i + references).map((item) => {
          const [, number, text] = item.match(REFERENCE)!;
          return { number, text };
        }),
      });
      i += references;
      continue;
    }

    const list = [BULLET, NUMBERED].find((pattern) => runLength(i, (item) => pattern.test(item)) >= 2);
    if (list) {
      const count = runLength(i, (item) => list.test(item));
      blocks.push({
        type: "list",
        ordered: list === NUMBERED,
        items: lines.slice(i, i + count).map((item) => item.match(list)![1]),
      });
      i += count;
      continue;
    }

    if (isCaption(line)) {
      blocks.push({ type: "caption", text: line });
      i += 1;
      continue;
    }

    if (!marked && looksLikeHeading(line, lines[i + 1] ?? "")) {
      heading(line, 2);
      i += 1;
      continue;
    }

    const named = runLength(i, (item) => Boolean(openingName(item)));
    if (named >= 3) {
      for (const item of lines.slice(i, i + named)) {
        const name = openingName(item);
        blocks.push({ type: "paragraph", text: `**${name}.**${item.slice(name.length + 1)}` });
      }
      i += named;
      continue;
    }

    blocks.push({ type: "paragraph", text: line });
    i += 1;
  }
  return blocks;
}

const INLINE = /\*\*(.+?)\*\*|\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|\s*\[(\d+(?:\s*,\s*\d+)*)\]/g;

export function parseInline(text: string): InlinePart[] {
  const parts: InlinePart[] = [];
  let last = 0;
  for (const match of text.matchAll(INLINE)) {
    if (match.index > last) parts.push({ kind: "text", text: text.slice(last, match.index) });
    if (match[1]) parts.push({ kind: "strong", text: match[1] });
    else if (match[2]) parts.push({ kind: "link", text: match[2], href: match[3] });
    else parts.push({ kind: "citation", text: match[4] });
    last = match.index + match[0].length;
  }
  if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
  return parts;
}

/** Media URLs placed inside the body with ![caption](url). */
export function articleBodyImages(content: string[]) {
  return content.flatMap((line) => line.trim().match(IMAGE)?.[2] ?? []);
}

export function articleImageLine(url: string, caption = "") {
  return `![${caption}](${url})`;
}

function words(text: string) {
  return new Set(
    text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "").match(/[\p{L}\d]+/gu) ?? []
  );
}

/** Teaser text for lists: the summary, or the opening paragraph when the summary only copies the title. */
export function articleTeaser(post: { title: string; excerpt: string; content: string[] }) {
  if (!repeats(post.excerpt, post.title)) return post.excerpt;
  const opening = parseArticleBody(post.content).find((block) =>
    block.type === "paragraph" && block.text.length >= 120 && !repeats(block.text, post.title));
  return opening?.type === "paragraph"
    ? parseInline(opening.text).filter((part) => part.kind !== "citation").map((part) => part.text).join("")
    : post.excerpt;
}

/** True when one text only repeats the other, such as a summary copied from the title. */
export function repeats(a: string, b: string) {
  const [left, right] = [words(a), words(b)];
  const shared = [...left].filter((word) => right.has(word)).length;
  return shared / Math.max(1, Math.min(left.size, right.size)) >= 0.9;
}
