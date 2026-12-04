import { listicles } from "@/data/listicles";
import type { ListicleItem } from "@/lib/content-types";

/** The data file repeats some slugs; only the first entry is reachable, so
 * drop later duplicates (otherwise hubs, static params and the sitemap list
 * the same URL twice). */
function firstPerSlug<T extends { slug: string }>(items: T[]): T[] {
  const seen = new Set<string>();
  return items.filter((i) => !seen.has(i.slug) && !!seen.add(i.slug));
}

export function getAllListicles(): ListicleItem[] {
  return firstPerSlug((listicles || []) as ListicleItem[]);
}

export function getListicleBySlug(slug: string) {
  return getAllListicles().find((item) => item.slug === slug);
}

export function getRelatedListicles(slug: string, limit = 4) {
  return getAllListicles()
    .filter((item) => item.slug !== slug)
    .slice(0, limit);
}

export function estimateListicleReadTime(item: ListicleItem) {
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

export function getListicleCta(item: ListicleItem) {
  return {
    title: item.cta?.title || "Need expert help choosing the right option?",
    description:
      item.cta?.description ||
      "Get practical guidance from ClickMasters and make a better blockchain decision.",
    primaryText: item.cta?.primaryText || "Book a Free Strategy Call",
    secondaryText: item.cta?.secondaryText || "View Related Lists",
    href: "/contact",
  };
}

export function getListicleCards() {
  return getAllListicles().map((item) => ({
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt || item.hero?.description || item.title,
    category: item.category || "Listicle",
    readTime: item.readTime,
    image: item.image,
    badge: item.hero?.badge || "LIST",
  }));
}

export type ListicleCardData = ReturnType<typeof getListicleCards>[number];
