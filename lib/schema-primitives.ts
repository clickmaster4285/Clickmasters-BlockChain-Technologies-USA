import { siteConfig } from "@/config/site";

/**
 * Client-safe JSON-LD primitives (no Node APIs), shared by server pages and by
 * the few client components that emit schema (breadcrumbs, homepage FAQ).
 * Server-only builders live in lib/structured-data.ts, which re-exports these.
 */

export type JsonLdObject = Record<string, unknown>;

export function absoluteUrl(pathOrUrl: string) {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  // Canonical URLs on this site have no trailing slash (except the root).
  const normalized = path.length > 1 ? path.replace(/\/+$/, "") : path;
  return `${siteConfig.url}${normalized === "/" ? "/" : normalized}`;
}

/**
 * Strips markdown / HTML so schema text matches the visible copy. Only real
 * markup is removed (links, code spans, paired emphasis, heading and quote
 * markers): a bare `*`, `_`, `#` or `>` inside text stays, so
 * "_disableInitializers", "x*y=k" and "5 > 3" read as they do on the page
 * (Dec 2026 audit BCT-11).
 */
export function toPlainText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]+>/g, " ")
    .replace(/!?\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/(\*\*|__)(?=\S)([\s\S]*?\S)\1/g, "$2")
    .replace(/(^|[^\w*])\*(?=\S)([^*\n]*?\S)\*(?![\w*])/g, "$1$2")
    .replace(/(^|[^\w_])_(?=\S)([^_\n]*?\S)_(?![\w_])/g, "$1$2")
    .replace(/^\s{0,3}(#{1,6}|>)\s*/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

export type BreadcrumbItem = { name: string; path: string };

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdObject | null {
  if (items.length < 2) return null;

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type FaqLike = {
  question?: unknown;
  answer?: unknown;
  q?: unknown;
  a?: unknown;
};

/** Returns null when there are no usable FAQs, so callers can skip rendering. */
export const MIN_FAQ_SCHEMA_ITEMS = 3;

export function faqPageSchema(faqs: unknown): JsonLdObject | null {
  if (!Array.isArray(faqs)) return null;

  const mainEntity = (faqs as FaqLike[])
    .map((faq) => ({
      question: toPlainText(faq?.question ?? faq?.q),
      answer: toPlainText(faq?.answer ?? faq?.a),
    }))
    .filter((faq) => faq.question && faq.answer)
    .map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    }));

  // FAQPage markup is only worth emitting for a real FAQ section: pages with
  // one or two Q&A pairs keep the visible answers but get no FAQPage schema.
  if (mainEntity.length < MIN_FAQ_SCHEMA_ITEMS) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity,
  };
}
