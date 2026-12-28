import type { ExtractedImage, LinkItem } from "unpdf";
import { plainText } from "@/lib/article-blocks";

/** An imported document. "\u0000n" lines stand for images[n] until it is uploaded. */
export interface ImportedArticle {
  title: string;
  subtitle: string;
  lines: string[];
  images: { file: Blob; caption: string }[];
}

export const MAX_DOCUMENT_BYTES = 40 * 1024 * 1024;
const MAX_PAGES = 60;
const IMAGE_LINE = "\u0000";

export function imageIndex(line: string) {
  return line.startsWith(IMAGE_LINE) ? Number(line.slice(1)) : -1;
}

export async function importArticle(file: File): Promise<ImportedArticle> {
  if (file.size > MAX_DOCUMENT_BYTES) throw new Error("Choose a document under 40 MB.");
  const data = await file.arrayBuffer();
  const signature = String.fromCharCode(...new Uint8Array(data.slice(0, 4)));
  if (signature === "%PDF") return importPdf(data);
  if (signature.startsWith("PK") && /\.docx$/i.test(file.name)) return importWord(data);
  throw new Error("Choose a PDF or a Word file saved as .docx.");
}

/* ---------- Word, and formatted text pasted from Word or Google Docs ---------- */

async function importWord(arrayBuffer: ArrayBuffer): Promise<ImportedArticle> {
  const { default: mammoth } = await import("mammoth");
  const files: Blob[] = [];
  const { value: html } = await mammoth.convertToHtml({ arrayBuffer }, {
    styleMap: ["p[style-name='Title'] => h1.title:fresh", "p[style-name='Subtitle'] => p.subtitle:fresh"],
    convertImage: mammoth.images.imgElement(async (image) => {
      files.push(new Blob([await image.readAsArrayBuffer()], { type: image.contentType }));
      return { src: `import:${files.length - 1}` };
    }),
  });
  const { title, subtitle, lines } = htmlToArticle(html);
  return { title, subtitle, ...withCaptions(lines, files) };
}

const BLOCK_TAGS = "p,h1,h2,h3,h4,h5,h6,ul,ol,table,div,section,article,blockquote,figure";
const squeeze = (text: string) => text.replace(/\s+/g, " ").trim();

export function htmlToArticle(html: string) {
  const root = new DOMParser().parseFromString(html, "text/html").body;
  root.querySelectorAll("style,script,meta,link,title").forEach((node) => node.remove());
  const result = { title: "", subtitle: "", lines: [] as string[] };
  const headings: { index: number; rank: number }[] = [];

  const inline = (node: Node, strong = false): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      const text = (node.textContent ?? "").replace(/\s+/g, " ");
      return strong && text.trim() ? `**${text}**` : text;
    }
    if (!(node instanceof Element)) return "";
    if (node.tagName === "BR") return "\n";
    if (node.tagName === "IMG") {
      const source = node.getAttribute("src") ?? "";
      return source.startsWith("import:") ? `\n${IMAGE_LINE}${source.slice(7)}\n` : "";
    }
    // Google Docs wraps everything in <b style="font-weight:normal">.
    const weight = (node as HTMLElement).style?.fontWeight;
    const bold = weight ? weight === "bold" || Number(weight) >= 600 : strong || /^(B|STRONG)$/.test(node.tagName);
    const href = node.tagName === "A" ? node.getAttribute("href") ?? "" : "";
    if (/^https?:\/\/[^\s)]+$/.test(href)) {
      const label = squeeze(node.textContent ?? "").replace(/[[\]]/g, "");
      return label ? `[${label}](${href})` : "";
    }
    return Array.from(node.childNodes, (child) => inline(child, bold)).join("");
  };
  const tidy = (text: string) =>
    squeeze(text.replace(/\*\*(\s*)\*\*/g, "$1").replace(/\*\*(\s*)(.*?)(\s*)\*\*/g, "$1**$2**$3"));
  const add = (text: string) => {
    for (const part of text.split("\n")) {
      const line = tidy(part);
      const whole = line.match(/^\*\*([^*]+)\*\*$/)?.[1];
      // A short line that is entirely bold is a heading in most Word documents.
      if (whole && whole.length <= 90 && !/[.!;:,]$/.test(whole)) {
        headings.push({ index: result.lines.length, rank: 7 });
        result.lines.push(whole);
      } else if (line) result.lines.push(line);
    }
  };

  const visit = (node: Node) => {
    if (!(node instanceof Element) || !(node.matches(BLOCK_TAGS) || node.querySelector(BLOCK_TAGS))) {
      add(inline(node));
      return;
    }
    const tag = node.tagName;
    if (/^H[1-6]$/.test(tag)) {
      const text = squeeze(node.textContent ?? "");
      if (tag === "H1" && !result.title && !result.lines.length) result.title = text;
      else if (text) {
        headings.push({ index: result.lines.length, rank: Number(tag[1]) });
        result.lines.push(text);
      }
      node.querySelectorAll("img").forEach((image) => add(inline(image)));
    } else if (tag === "P" && node.classList.contains("subtitle") && !result.lines.length) {
      result.subtitle = squeeze(node.textContent ?? "");
    } else if (tag === "UL" || tag === "OL") {
      Array.from(node.querySelectorAll("li"), (item, index) => {
        const text = tidy(Array.from(item.childNodes)
          .filter((child) => !/^(UL|OL)$/.test(child.nodeName)).map((child) => inline(child)).join("").replace(/\n/g, " "));
        if (text) result.lines.push(tag === "OL" ? `${index + 1}. ${text}` : `- ${text}`);
      });
    } else if (tag === "TABLE") {
      const rows = Array.from((node as HTMLTableElement).rows, (row) =>
        Array.from(row.cells, (cell) => {
          const blocks = Array.from(cell.querySelectorAll("p,h1,h2,h3,h4"));
          return (blocks.length ? blocks : [cell]).map((part) => squeeze(part.textContent ?? "").replace(/\s\|\s/g, " / ")).filter(Boolean);
        }));
      result.lines.push(...tableLines(rows));
      node.querySelectorAll("img").forEach((image) => add(inline(image)));
    } else if (tag === "P") {
      add(inline(node));
    } else {
      // Loose text next to block children becomes its own paragraph.
      let loose = "";
      for (const child of Array.from(node.childNodes)) {
        if (child instanceof Element && (child.matches(BLOCK_TAGS) || child.querySelector(BLOCK_TAGS))) {
          add(loose);
          loose = "";
          visit(child);
        } else loose += inline(child);
      }
      add(loose);
    }
  };
  visit(root);

  const top = Math.min(...headings.map((heading) => heading.rank));
  for (const { index, rank } of headings) {
    result.lines[index] = `${rank === top ? "##" : "###"} ${result.lines[index]}`;
  }
  return result;
}

/** Cells hold their paragraphs. One row of stacked cells is a figures strip. */
function tableLines(rows: string[][][]) {
  const filled = rows.filter((row) => row.some((cell) => cell.length));
  if (filled.length === 1) {
    const [row] = filled;
    if (row.length > 1 && row.every((cell) => cell.length >= 2 && cell.length <= 3)) {
      return row.map((cell) => cell.join(" | "));
    }
    return row.flat();
  }
  return filled.map((row) => row.map((cell) => cell.join(" ") || "–").join(" | "));
}

const CREDIT = /(^|[.!?)]\s+)(Photo|Photos|Foto|Image|Imagine|Credit)\s*:/i;

/** Attaches a credit line to the image directly above it. */
function withCaptions(lines: string[], files: Blob[]) {
  const images = files.map((file) => ({ file, caption: "" }));
  const kept = lines.filter((line, index) => {
    const image = images[imageIndex(lines[index - 1] ?? "")];
    if (!image || plainText(line).length > 240 || !CREDIT.test(line)) return true;
    image.caption = line;
    return false;
  });
  return { lines: kept, images };
}

/* ---------- PDF ---------- */

interface TextRun { text: string; x: number; y: number; width: number; size: number; bold: boolean }
export interface PdfPage { width: number; height: number; runs: TextRun[]; links: LinkItem[]; images: { key: string | null; top: number; bottom: number }[] }
interface Line { columns: { x: number; text: string }[]; plain: string; x: number; y: number; size: number; bold: boolean; page: number }

async function importPdf(data: ArrayBuffer): Promise<ImportedArticle> {
  const { extractImages, extractLinkItems, getDocumentProxy } = await import("unpdf");
  const pdf = await getDocumentProxy(new Uint8Array(data), { 
    isOffscreenCanvasSupported: false, isImageDecoderSupported: false, fontExtraProperties: true,
  });
  try {
    if (pdf.numPages > MAX_PAGES) throw new Error(`Choose a PDF with up to ${MAX_PAGES} pages.`);
    const { links } = await extractLinkItems(pdf);
    const pages: PdfPage[] = [];
    const found: ExtractedImage[] = [];
    for (let number = 1; number <= pdf.numPages; number += 1) {
      const page = await pdf.getPage(number);
      const [left, bottom, right, top] = page.view;
      // Loading the drawing instructions also loads the fonts, which tell bold from regular.
      await page.getOperatorList();
      const { items } = await page.getTextContent();
      const runs = items.flatMap((item): TextRun[] => {
        if (!("str" in item) || !item.str.trim()) return [];
        const font = page.commonObjs.has(item.fontName) ? page.commonObjs.get(item.fontName) : null;
        return [{
          text: item.str, x: item.transform[4] - left, y: item.transform[5] - bottom, width: item.width,
          size: Math.hypot(item.transform[2], item.transform[3]), bold: Boolean(font?.bold || font?.black) || /bold|black|heavy/i.test(font?.name ?? ""),
        }];
      });
      const images = (await extractImages(pdf, number)).filter(({ bounds, width, height }) =>
        bounds.width >= 120 && bounds.height >= 60 && width >= 200 && height >= 100);
      found.push(...images);
      pages.push({
        width: right - left, height: top - bottom, runs, links: links[number - 1] ?? [],
        images: images.map(({ key, bounds }) => ({ key, top: bounds.y - bottom + bounds.height, bottom: bounds.y - bottom })),
      });
      page.cleanup();
    }
    const article = layoutPdf(pages);
    if (!article.title && !article.lines.length) {
      throw new Error("This PDF holds no selectable text, so it cannot be imported. Use the Word file instead.");
    }
    const files: Blob[] = [];
    const lines = [];
    for (const line of article.lines) {
      const index = imageIndex(line);
      if (index < 0) lines.push(line);
      else {
        lines.push(`${IMAGE_LINE}${files.length}`);
        files.push(await pixelsToFile(found[index]));
      }
    }
    return { ...article, ...withCaptions(lines, files) };
  } finally {
    await pdf.loadingTask.destroy();
  }
}

async function pixelsToFile({ data, width, height }: ExtractedImage) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  canvas.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(data), width, height), 0, 0);
  const file = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.92));
  if (!file) throw new Error("A photo in this PDF could not be read.");
  return file;
}

function pageLines({ runs, links }: PdfPage, page: number): Line[] {
  const rows: TextRun[][] = [];
  for (const run of [...runs].sort((a, b) => b.y - a.y || a.x - b.x)) {
    const row = rows.at(-1);
    // Superscripts sit slightly off the baseline of the row they belong to.
    if (row && Math.abs(row[0].y - run.y) <= Math.max(row[0].size, run.size) * 0.45) row.push(run);
    else rows.push([run]);
  }
  return rows.map((row) => {
    row.sort((a, b) => a.x - b.x);
    const size = row.reduce((best, run) => (run.text.length > best.text.length ? run : best)).size;
    const columns: { x: number; parts: { text: string; strong: boolean; href: string }[] }[] = [];
    let end = 0;
    for (const run of row) {
      const gap = run.x - end;
      const middle = { x: run.x + run.width / 2, y: run.y + run.size * 0.3 };
      const href = links.find(({ url, bounds }) => url && middle.x >= bounds.x && middle.x <= bounds.x + bounds.width
        && middle.y >= bounds.y && middle.y <= bounds.y + bounds.height)?.url ?? "";
      if (!columns.length || gap > size * 1.8) columns.push({ x: run.x, parts: [] });
      const { parts } = columns.at(-1)!;
      const last = parts.at(-1);
      const space = last && gap > size * 0.12 && !/\s$/.test(last.text) && !/^\s/.test(run.text) ? " " : "";
      if (last && last.strong === run.bold && last.href === href) last.text += space + run.text;
      else {
        if (last && space) last.text += space;
        parts.push({ text: run.text, strong: run.bold, href });
      }
      end = run.x + run.width;
    }
    const plain = columns.map(({ parts }) => parts.map((part) => part.text).join("")).join(" ");
    return {
      page, size, plain: squeeze(plain), x: row[0].x, y: row[0].y, bold: row.every((run) => run.bold),
      columns: columns.map(({ x, parts }) => ({
        x,
        text: squeeze(parts.map(({ text, strong, href }) => {
          const [, before, core, after] = text.match(/^(\s*)([\s\S]*?)(\s*)$/)!;
          if (href && /^https?:\/\/[^\s)]+$/.test(href)) return `${before}[${core.replace(/[[\]]/g, "")}](${href})${after}`;
          return strong ? `${before}**${core}**${after}` : text;
        }).join("")),
      })),
    };
  });
}

function joinWrapped(lines: string[]) {
  return lines.reduce((text, line) => (/\p{L}-$/u.test(text) ? text + line : `${text} ${line}`))
    .replace(/\*\* \*\*/g, " ")
    .replace(/\[([^\]]+)\]\((\S+?)\) \[([^\]]+)\]\(\2\)/g, "[$1 $3]($2)");
}

const isCapitals = (text: string) => /\p{L}{3}/u.test(text) && text === text.toUpperCase();

/** Turns positioned text into headings, paragraphs, figures and captions. */
export function layoutPdf(pages: PdfPage[]) {
  let all = pages.map(pageLines);

  // Running headers and footers repeat at one height; only their page number changes.
  const label = (line: Line) => `${Math.round(line.y / 4)}|${line.plain.replace(/\d+$/, "")}`;
  const seen = new Map<string, number>();
  all.flat().forEach((line) => seen.set(label(line), (seen.get(label(line)) ?? 0) + 1));
  all = all.map((lines, index) => lines.filter((line) => {
    const atEdge = line.y < pages[index].height * 0.1 || line.y > pages[index].height * 0.9;
    return !(atEdge && (/^\d*$/.test(line.plain) || (pages.length > 2 && seen.get(label(line))! > pages.length / 2)));
  }));

  const letters = new Map<number, number>();
  all.flat().forEach(({ size, plain }) => {
    const key = Math.round(size * 2) / 2;
    letters.set(key, (letters.get(key) ?? 0) + plain.length);
  });
  const body = [...letters].sort((a, b) => b[1] - a[1])[0]?.[0] ?? 11;

  // The title is the largest text on the first page.
  let title = "";
  let subtitle = "";
  const first = all[0] ?? [];
  const largest = Math.max(0, ...first.map((line) => line.size));
  if (largest >= body * 1.5) {
    const start = first.findIndex((line) => line.size === largest);
    let end = start;
    while (first[end] && Math.abs(first[end].size - largest) < 0.5) end += 1;
    title = first.slice(start, end).map((line) => line.plain.trim()).join(" ");
    const next = first[end];
    if (next && next.size > body * 1.15 && next.plain.length > 20) {
      const from = end;
      while (first[end] && Math.abs(first[end].size - next.size) < 0.5) end += 1;
      subtitle = first.slice(from, end).map((line) => line.plain).join(" ");
    }
    // Text above the title is a cover label, not part of the article.
    all[0] = first.slice(end);
  }

  const isHeading = (line: Line) => line.columns.length === 1 && line.plain.length <= 120
    && (line.size >= body * 1.15 || (line.size >= body * 0.95 && line.plain.length <= 90 && !/[.!;:,]$/.test(line.plain) && (line.bold || isCapitals(line.plain))));
  const headingSize = Math.max(0, ...all.flat().filter(isHeading).map((line) => line.size));

  const lines: string[] = [];
  let imageCount = 0;
  let section = false;
  let open: Line[] = [];
  const close = () => {
    if (!open.length) return;
    const text = joinWrapped(open.map((line) => line.columns.map((column) => column.text).join(" ")));
    // Captions are set small and bold; the site has its own caption style.
    lines.push(open[0].size < body * 0.9 ? text.replace(/\*\*/g, "") : text);
    open = [];
  };

  all.forEach((pageLinesList, index) => {
    const images = pages[index].images.map((image) => ({ ...image, index: imageCount++ })).sort((a, b) => b.top - a.top);
    const placeImages = (above: number) => {
      while (images.length && (images[0].top + images[0].bottom) / 2 > above) {
        close();
        lines.push(`${IMAGE_LINE}${images.shift()!.index}`);
      }
    };
    for (let i = 0; i < pageLinesList.length; i += 1) {
      const line = pageLinesList[i];
      const previous = open.at(-1);
      placeImages(line.y);

      if (line.columns.length > 1) {
        // Aligned columns: collect the rows that share them.
        let end = i;
        while (pageLinesList[end]?.columns.length === line.columns.length
          && pageLinesList[end].columns.every((column, k) => Math.abs(column.x - line.columns[k].x) < body * 3)) end += 1;
        if (end - i >= 2) {
          close();
          const rows = pageLinesList.slice(i, end).map((row) => row.columns.map((column) => column.text.replace(/\*\*/g, "").replace(/\s\|\s/g, " / ")));
          const stacked = rows.length <= 3 && rows[0].every((cell) => /\d/.test(cell) && cell.length <= 24)
            && pageLinesList[i].size > pageLinesList[i + 1].size * 1.2;
          lines.push(...(stacked ? rows[0].map((_, k) => rows.map((row) => row[k]).join(" | ")) : rows.map((row) => row.join(" | "))));
          i = end - 1;
          continue;
        }
      }

      if (isHeading(line)) {
        close();
        let end = i + 1;
        while (pageLinesList[end] && isHeading(pageLinesList[end]) && Math.abs(pageLinesList[end].size - line.size) < 0.5
          && pageLinesList[end - 1].y - pageLinesList[end].y < line.size * 1.7) end += 1;
        const level = line.size >= headingSize * 0.9 || !section ? "##" : "###";
        section = true;
        lines.push(`${level} ${pageLinesList.slice(i, end).map((part) => part.plain).join(" ")}`);
        i = end - 1;
        continue;
      }

      const starts = /^(\[\d+\]\s|[•·▪‣◦●–-]\s|\d{1,2}[.)]\s)/.test(line.plain);
      const samePage = previous?.page === line.page;
      const continues = previous && !starts && Math.abs(previous.size - line.size) < 0.6
        && (samePage ? previous.y - line.y < line.size * 1.62 : /^\p{Ll}/u.test(line.plain) && !/[.!?:]\S*$/.test(previous.plain));
      if (!continues) close();
      open.push(line);
    }
    placeImages(-Infinity);
  });
  close();
  return { title, subtitle, lines };
}
