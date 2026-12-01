import { news } from "@/data/news";
import type { NewsItem } from "@/lib/content-types";

/** Every news item, including noindex ones (they still render). */
export function getAllNews(): NewsItem[] {
  return (news || []) as NewsItem[];
}

/** News items that belong in listings, related links and sitemaps. */
export function getIndexableNews(): NewsItem[] {
  return getAllNews().filter((item) => !item.noIndex);
}

export function getNewsBySlug(slug: string) {
  return getAllNews().find((item) => item.slug === slug);
}

const STOPWORDS = new Set(
  "a an and are as at be by for from how in into is it its of on or the to what when where which who why with blockchain news 2024 2025 2026 update builders".split(
    " ",
  ),
);

function topicTokens(item: NewsItem) {
  const text = `${item.slug.replace(/-/g, " ")} ${item.title}`.toLowerCase();
  return new Set(
    text
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length > 2 && !STOPWORDS.has(token)),
  );
}

/**
 * Related articles ranked by topic overlap (same category, shared title/slug
 * terms), then by recency and slug so the result is stable between builds.
 */
export function getRelatedNews(slug: string, limit = 4) {
  const current = getNewsBySlug(slug);
  if (!current) return [];

  const currentTokens = topicTokens(current);

  return getIndexableNews()
    .filter((item) => item.slug !== slug)
    .map((item) => {
      let score = item.category === current.category ? 3 : 0;
      for (const token of topicTokens(item)) {
        if (currentTokens.has(token)) score += 2;
      }
      return { item, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        (b.item.dateModified || b.item.date || "").localeCompare(
          a.item.dateModified || a.item.date || "",
        ) ||
        a.item.slug.localeCompare(b.item.slug),
    )
    .slice(0, limit)
    .map(({ item }) => item);
}

export function estimateNewsReadTime(item: NewsItem) {
  if (item.readTime) return item.readTime;

  const text =
    item.content
      ?.map((block) => {
        if (block.text) return block.text;
        if (block.items) return block.items.join(" ");
        if (block.rows) return block.rows.flat().join(" ");
        if (block.code) return block.code;
        return "";
      })
      .join(" ") || "";

  const words = text.split(/\s+/).filter(Boolean).length;
  return `${Math.max(3, Math.ceil(words / 220))} min read`;
}

export function getNewsCta(item: NewsItem) {
  return {
    title: item.cta?.title || "Need help applying this news to your business?",
    description:
      item.cta?.description ||
      "Talk with ClickMasters and understand how this blockchain update affects your product, roadmap, or investment decision.",
    primaryText: item.cta?.primaryText || "Book a Free Strategy Call",
    secondaryText: item.cta?.secondaryText || "View More News",
    href: "/contact",
  };
}

export function getNewsCards() {
  return getIndexableNews().map((item) => ({
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt || item.hero?.description || item.title,
    category: item.category || "News",
    readTime: item.readTime,
    image: item.image,
    badge: item.hero?.badge || item.category || "News",
    date: item.date || item.published,
    dateModified: item.dateModified,
    author: item.author,
  }));
}

export type NewsCardData = ReturnType<typeof getNewsCards>[number];
