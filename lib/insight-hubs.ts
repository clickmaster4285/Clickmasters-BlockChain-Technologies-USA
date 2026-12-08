// lib/insight-hubs.ts
// Card data for the curated Insights hubs (/resources/blockchain-guides and
// /resources/blockchain-research-reports). Each entry points at an existing
// page by slug; the title and excerpt come from that page's own data, and a
// slug that no longer exists is skipped rather than rendered as a dead link.
import { getResourceBySlug } from "@/lib/resources";
import { getHowToBySlug } from "@/lib/howto";
import { getNewsBySlug } from "@/lib/news";
import { getBlogBySlug, getAllBlogs } from "@/data/blogs";
import { getContentPage } from "@/data/content-pages";
import { getListicleCards } from "@/lib/listicles";
import { getAllComparisonArticles } from "@/lib/comparison";
import { getCostCards } from "@/data/costs";
import { getCalculatorCards } from "@/lib/calculators";
import { getToolCards } from "@/lib/tools";
import { getGlossaryCards } from "@/lib/glossary";
import { getAllFAQs } from "@/lib/faqs";
import { getTemplateCards } from "@/lib/templates";
import {
  trimExcerpt,
  type InsightCard,
} from "@/components/insights/InsightHub";

type Ref = { kind: string; slug: string };

const cleanTitle = (title: string) =>
  // Data titles use "Topic — angle"; the card shows the full title but drops
  // a leading "Blockchain News:" label that only makes sense in the news feed.
  title.replace(/^Blockchain News:\s*/i, "").trim();

function card(
  href: string,
  title: string | undefined,
  excerpt: string | undefined,
  kind: string,
): InsightCard[] {
  if (!title) return [];
  return [
    {
      href,
      title: cleanTitle(title),
      excerpt: trimExcerpt(excerpt || title),
      kind,
    },
  ];
}

export function resourceCards(refs: Ref[]): InsightCard[] {
  return refs.flatMap(({ kind, slug }) => {
    const item = getResourceBySlug(slug);
    return item
      ? card(
          `/resources/${slug}`,
          item.title,
          item.excerpt || item.hero?.description,
          kind,
        )
      : [];
  });
}

export function howToCards(refs: Ref[]): InsightCard[] {
  return refs.flatMap(({ kind, slug }) => {
    const item = getHowToBySlug(slug);
    return item
      ? card(
          `/howto/${slug}`,
          item.title,
          item.excerpt || item.hero?.description,
          kind,
        )
      : [];
  });
}

export function newsCards(refs: Ref[]): InsightCard[] {
  return refs.flatMap(({ kind, slug }) => {
    const item = getNewsBySlug(slug);
    if (!item || item.noIndex) return [];
    return card(
      `/news/${slug}`,
      item.title,
      item.excerpt || item.hero?.description,
      kind,
    );
  });
}

/** Blog posts, newest first, or the given slugs in order. */
export function blogCards(kind: string, slugs?: string[]): InsightCard[] {
  const metas = slugs
    ? slugs.flatMap((s) => {
        const m = getBlogBySlug(s);
        return m ? [m] : [];
      })
    : getAllBlogs();
  return metas.flatMap((meta) => {
    const page = getContentPage(`/blogs/${meta.slug}`);
    return page
      ? card(`/blogs/${meta.slug}`, page.titleText, meta.excerpt, kind)
      : [];
  });
}

/** A registered content page (e.g. /tools/smart-contract-security-checklist). */
export function contentPageCard(path: string, kind: string): InsightCard[] {
  const page = getContentPage(path);
  return page ? card(path, page.titleText, page.meta?.description, kind) : [];
}

/* ── Generic pickers for the Insights pillar pages ─────────────────────── */

type Pickable = {
  slug: string;
  title?: string;
  excerpt?: string;
  description?: string;
};

/** Cards for the given slugs, in order, from any listing; missing slugs drop. */
function pick<T extends Pickable>(
  items: T[],
  slugs: string[],
  kind: string,
  href: (item: T) => string,
): InsightCard[] {
  return slugs.flatMap((slug) => {
    const item = items.find((i) => i.slug === slug);
    return item
      ? card(href(item), item.title, item.excerpt || item.description, kind)
      : [];
  });
}

export const listicleCards = (kind: string, slugs: string[]) =>
  pick(getListicleCards(), slugs, kind, (i) => `/listicles/${i.slug}`);

export const comparisonCards = (kind: string, slugs: string[]) =>
  pick(
    getAllComparisonArticles().map((c) => ({
      slug: c.slug,
      title: c.title,
      excerpt: c.excerpt || c.description,
    })),
    slugs,
    kind,
    (i) => `/comparison/${i.slug}`,
  );

export const costCards = (kind: string, slugs: string[]) =>
  pick(getCostCards(), slugs, kind, (i) => `/cost/${i.slug}`);

export const calculatorCards = (kind: string, slugs: string[]) =>
  pick(getCalculatorCards(), slugs, kind, (i) => i.href);

export const toolCards = (kind: string, slugs: string[]) =>
  pick(getToolCards(), slugs, kind, (i) => i.href);

export const glossaryCards = (kind: string, slugs: string[]) =>
  pick(getGlossaryCards(), slugs, kind, (i) => `/glossary/${i.slug}`);

export const faqCards = (kind: string, slugs: string[]) =>
  pick(getAllFAQs(), slugs, kind, (i) => `/faqs/${i.slug}`);

export const templateCards = (kind: string, slugs: string[]) =>
  pick(getTemplateCards(), slugs, kind, (i) => `/templates/${i.slug}`);
