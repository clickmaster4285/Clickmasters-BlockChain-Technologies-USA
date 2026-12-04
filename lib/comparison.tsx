import { comparisons } from "@/data/comparisons";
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

export function getAllComparisonArticles() {
  return firstPerSlug(
    ((comparisons || []) as ComparisonItem[]).filter(
      (item) => item.slug !== "cex-vs-dex-exchange",
    ),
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
