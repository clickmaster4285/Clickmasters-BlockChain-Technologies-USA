import { comparisons } from "@/data/comparisons";
import newGuides from "@/data/comparisons-2026-12.json";
import sectionAdditions from "@/data/comparison-sections-2026-12.json";
import contentRedirects from "@/config/content-redirects.json";
import type {
  ComparisonItem,
  ContentBlock,
  ContentCta,
} from "@/lib/content-types";

export function cleanComparisonTitle(title: string) {
  return title?.replace(/^H1:\s*/i, "")?.trim() || "Comparison Guide";
}

export function createComparisonSlug(title: string, fallback: string) {
  return (
    title
      ?.replace(/^H1:\s*/i, "")
      ?.toLowerCase()
      ?.replace(/[^a-z0-9]+/g, "-")
      ?.replace(/^-+|-+$/g, "") || fallback
  );
}

export function cleanComparisonContent(content: string) {
  return (
    content
      ?.replace(/URL:\*Schema:\*\*\*Internal Links:\*/g, "")
      ?.replace(/\[BUTTON — PRIMARY\].*/g, "")
      ?.replace(/\*\*/g, "")
      ?.replace(/\*/g, "")
      ?.replace(/---/g, "")
      ?.trim() || ""
  );
}

/** The data file repeats some slugs; only the first entry is reachable, so
 * drop later duplicates (otherwise hubs, static params and the sitemap list
 * the same URL twice). */
function firstPerSlug<T extends { slug: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((i) => !seen.has(i.slug) && !!seen.add(i.slug));
}

type SectionAdditions = {
  neither?: ContentBlock[];
  table?: ContentBlock[] | null;
  faqs_add?: { question: string; answer: string }[];
};

/** December 2026 additions kept beside the legacy data (its comments would be
 * lost if it were regenerated): an at-a-glance table after the direct answer
 * where a guide had none, a "When Neither Fits" section at the end, and real
 * buyer FAQs where a guide had fewer than three. */
function withAdditions(item: ComparisonItem): ComparisonItem {
  const add = (sectionAdditions as Record<string, SectionAdditions>)[item.slug];
  if (!add) return item;
  const content = [...((item.content || []) as ContentBlock[])];
  if (add.table?.length) {
    const at = content[0]?.type === "featuredAnswer" ? 1 : 0;
    content.splice(at, 0, ...add.table);
  }
  if (add.neither?.length) content.push(...add.neither);
  const faqs = [...(item.faqs || []), ...(add.faqs_add || [])];
  // The guide changed on this date, so its Article dateModified says so,
  // unless the entry itself was edited later.
  const dateModified =
    item.dateModified && item.dateModified > ADDITIONS_DATE
      ? item.dateModified
      : ADDITIONS_DATE;
  return { ...item, content, faqs, dateModified };
}

const ADDITIONS_DATE = "2026-12-18";

/** Guides consolidated into another guide (301 in middleware.ts): not listed,
    not prerendered, not in the sitemap. */
const REDIRECTED_SLUGS = new Set(
  Object.keys(contentRedirects.redirects)
    .filter((from) => from.startsWith("/comparison/"))
    .map((from) => from.slice("/comparison/".length)),
);

let allArticles: ComparisonItem[] | undefined;

export function getAllComparisonArticles() {
  allArticles ??= firstPerSlug(
    [
      ...((comparisons || []) as ComparisonItem[]),
      ...(newGuides as unknown as ComparisonItem[]),
    ].filter((item) => !REDIRECTED_SLUGS.has(item.slug)),
  ).map(withAdditions);
  return allArticles;
}

/** Head-to-head guides ("x-vs-y", "... comparison"). Planning and industry
 * guides share the /comparison/ path but are listed apart on the hub. */
export const isHeadToHeadComparison = (slug: string) =>
  /-vs-|comparison/.test(slug);

/** The guides in the hub's paginated grid, counters and ItemList. */
export function getHeadToHeadComparisons() {
  return getAllComparisonArticles().filter((c) =>
    isHeadToHeadComparison(c.slug),
  );
}

export function getComparisonArticleBySlug(slug: string) {
  return getAllComparisonArticles().find((item) => item.slug === slug);
}

export function getRelatedComparisons(slug: string, limit = 4) {
  return getAllComparisonArticles()
    .filter((item) => item.slug !== slug)
    .slice(0, limit);
}

type ComparisonContent =
  | string
  | Array<string | ContentBlock>
  | null
  | undefined;

function extractTextFromContent(content: ComparisonContent): string {
  if (!content) return "";
  if (typeof content === "string") return content;
  if (Array.isArray(content)) {
    return content
      .map((block) => {
        if (typeof block === "string") return block;
        if (block.type === "table") {
          const textRows = block.rows?.flatMap((row: string[]) => row) || [];
          return textRows.join(" ");
        }
        if (block.type === "list") {
          return (block.items || []).join(" ");
        }
        return block.text || "";
      })
      .join(" ");
  }
  return String(content);
}

export function estimateReadTime(content: ComparisonContent) {
  const text = extractTextFromContent(content);
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(3, Math.ceil(words / 220));
}

export function getComparisonCta(article: ComparisonItem) {
  const cta: ContentCta = article?.cta || {};

  return {
    text: cta.primaryText || cta.title || "Book a Free Strategy Call",
    href: cta.href && cta.href !== "#" ? cta.href : "/contact",
    primary: true,
  };
}

export function getComparisonExcerpt(content: string, limit = 170) {
  const text = cleanComparisonContent(content)
    .replace(/#+/g, "")
    .replace(/\|/g, " ")
    .replace(/\n/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return text.length > limit ? `${text.slice(0, limit)}...` : text;
}
