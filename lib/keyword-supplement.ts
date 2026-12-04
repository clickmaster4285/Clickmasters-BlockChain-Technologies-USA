import type { Block, Inline } from "@/data/content-pages";
import supplements from "@/data/keyword-supplements.json";

export type KeywordSupplementData = {
  keywords: string[];
  label: string;
  sections: { id: string; title: Inline[]; blocks: Block[] }[];
  faqs: { q: string; a: Block[]; text: string }[];
};

const MAP = supplements as unknown as Record<string, KeywordSupplementData>;

/** Extra sections and FAQs written for this path's Search Console queries. */
export function getKeywordSupplement(path: string): KeywordSupplementData | undefined {
  return MAP[path.replace(/\/+$/, "") || "/"];
}

/**
 * Appends the supplement FAQs to a page's own FAQ list (for FAQPage schema),
 * skipping questions the page already answers.
 */
export function withSupplementFaqs(faqs: unknown, path: string): unknown[] {
  const base = Array.isArray(faqs) ? (faqs as { question?: unknown; q?: unknown }[]) : [];
  const extra = getKeywordSupplement(path)?.faqs ?? [];
  const seen = new Set(base.map((f) => String(f?.question ?? f?.q ?? "").trim().toLowerCase()));
  return [
    ...base,
    ...extra
      .filter((f) => !seen.has(f.q.trim().toLowerCase()))
      .map((f) => ({ question: f.q, answer: f.text })),
  ];
}
