// app/case-studies/[slug]/page.tsx
// Case study detail, laid out as a "case file": dark cover hero with the
// project's own diagram, a results ledger built from the study's results
// table, numbered chapters, and a sticky spec sheet.

import { faqPageSchema } from "@/lib/schema-primitives";
import { articleSchema } from "@/lib/structured-data";
import { JsonLd } from "@/components/seo/JsonLd";
import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ChevronRight, Plus } from "lucide-react";

import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import BackToTop from "@/components/ui/BackToTop";
import RelatedLinks from "@/components/RelatedLinks";
import { caseStudies } from "@/data/case-studies";
import CaseStudyCover from "@/components/case-studies/CaseStudyCover";
import { splitHeading } from "@/lib/seo";
import { Blocks, Inlines } from "@/components/content-page/Blocks";
import {
  getContentPage,
  type Block,
  type ContentPageData,
  type Inline,
} from "@/data/content-pages";
import type { CSSProperties, ReactNode } from "react";
import { titleAlt } from "@/lib/alt-text";
import { contentLastmod } from "@/lib/content-lastmod";

type CaseStudyPageProps = {
  params: Promise<{ slug: string }>;
};

type ContentBlock = {
  type?: string;
  text?: string;
  title?: string;
  headers?: string[];
  columns?: string[];
  rows?: unknown[][];
  items?: unknown[];
};

type Faq = { question: string; answer: string };

/* =========================================================
   Helpers
========================================================= */

function getPlainText(value: unknown) {
  if (typeof value === "string") return value;
  if (!value || typeof value !== "object") return "";
  const item = value as { title?: string; description?: string; text?: string };
  return [item.title, item.description, item.text].filter(Boolean).join(" ");
}

function cellText(cell: unknown) {
  return getPlainText(cell) || String(cell ?? "");
}

function getSectionId(text: string, index: number) {
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug || `section-${index + 1}`;
}

/** Columns that describe the change itself, not a state. */
const CHANGE_COL = /^(change|improvement|saving|annual saving)$/i;

/**
 * Reads the study's first results table into ledger cells:
 * [label, value now, value before?].
 */
function getLedger(content: ContentBlock[]) {
  const table = content.find((b) => b.type === "table");
  if (!table?.rows?.length) return null;
  return ledgerFromTable(
    table.headers || table.columns || [],
    table.rows.map((r) => r.map(cellText)),
  );
}

function ledgerFromTable(headers: string[], rows: string[][]) {
  if (!rows.length) return null;
  const n = headers.length;
  let afterCol = n - 1;
  if (n >= 4 && CHANGE_COL.test(headers[n - 1] ?? "")) afterCol = n - 2;
  const beforeCol = n >= 3 ? 1 : -1;

  return {
    beforeLabel: beforeCol > 0 ? headers[beforeCol] : undefined,
    cells: rows.slice(0, 4).map((row) => ({
      label: row[0] ?? "",
      value: row[afterCol] ?? "",
      before: beforeCol > 0 ? row[beforeCol] : undefined,
    })),
  };
}

/** Build cost, build time and payback, where the study states them. */
function getProjectFacts(text: string) {
  const clean = (v?: string) => v?.trim().replace(/[.,;]+$/, "");
  return {
    cost: clean(
      text.match(/(?:development|project) cost[^:]*:\s*(\$[\d,.]+[MK]?)/i)?.[1],
    ),
    timeline: clean(text.match(/Timeline:\s*(\d[^.]*)/i)?.[1]),
    payback: clean(
      text.match(/Payback(?: period)?:\s*(\d+(?:\.\d+)?\s*\w+)/i)?.[1],
    ),
  };
}

/* =========================================================
   Content-page (SEO package) helpers
========================================================= */

const plain = (nodes: Inline[]): string =>
  nodes.map((n) => ("v" in n ? n.v : plain(n.c))).join("");

function blocksText(blocks: Block[]): string {
  return blocks
    .map((b) => {
      if (b.t === "p" || b.t === "h") return plain(b.c);
      if (b.t === "ul" || b.t === "ol")
        return b.items.map((i) => plain(i.c)).join(" ");
      if (b.t === "quote") return blocksText(b.blocks);
      return "";
    })
    .join(" ");
}

/** Path a case study's SEO content page is registered under. */
const contentPathFor = (slug: string) => `/case-studies/${slug}`;

/** Dark-panel overrides so shared Blocks render light-on-dark. */
const DARK_VARS =
  "[--text-primary:#f8fafc] [--text-secondary:#cbd5e1] [--text-muted:#94a3b8]";

/* =========================================================
   Content
========================================================= */

function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  let chapter = 0;

  return (
    <div className="space-y-7">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "featuredAnswer":
            return (
              <section
                key={index}
                className="relative overflow-hidden rounded-2xl bg-[var(--cs-hero)] p-6 text-slate-200 sm:p-8"
              >
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--cs-accent)]">
                  The short version
                </p>
                <p className="relative mt-4 text-lg leading-8 text-slate-100 sm:text-xl sm:leading-9">
                  {block.text}
                </p>
              </section>
            );

          case "heading": {
            chapter += 1;
            const no = String(chapter).padStart(2, "0");
            return (
              <div
                key={index}
                id={getSectionId(block.text || "", index)}
                className="scroll-mt-28 pt-8"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[var(--cs-ink)]">
                    Chapter {no}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-[var(--cs-ink)]/40 to-transparent" />
                </div>
                <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.02em] text-text-primary sm:text-[2.1rem]">
                  {block.text}
                </h2>
              </div>
            );
          }

          case "list":
            return (
              <div key={index}>
                {block.title && (
                  <h3 className="mb-4 text-xl font-black text-text-primary">
                    {block.title}
                  </h3>
                )}
                <ol className="grid gap-3 sm:grid-cols-2">
                  {block.items?.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-4 rounded-xl border border-border-default bg-white p-4 transition-colors hover:border-[var(--cs-ink)]/40"
                    >
                      <span className="font-mono text-sm font-bold text-[var(--cs-ink)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p className="text-[15px] leading-7 text-text-secondary">
                        {getPlainText(item)}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            );

          case "table": {
            const headers = block.headers || block.columns || [];
            const n = headers.length;
            const changeCol =
              n >= 4 && CHANGE_COL.test(headers[n - 1] ?? "") ? n - 1 : -1;
            const afterCol = changeCol > 0 ? n - 2 : n - 1;

            return (
              <figure
                key={index}
                className="overflow-hidden rounded-2xl border border-border-default bg-white"
              >
                <figcaption className="flex items-center justify-between border-b border-border-default bg-bg-surface px-5 py-3">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-text-muted">
                    Results ledger
                  </span>
                  <span className="h-2 w-2 rounded-full bg-emerald-base" />
                </figcaption>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[620px] text-left">
                    <thead>
                      <tr>
                        {headers.map((h, i) => (
                          <th
                            key={h}
                            className={`px-5 py-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] ${
                              i === afterCol && n > 2
                                ? "text-emerald-base"
                                : "text-text-muted"
                            }`}
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows?.map((row, r) => (
                        <tr
                          key={r}
                          className="border-t border-border-default transition-colors hover:bg-[var(--cs-ink)]/[0.04]"
                        >
                          {row.map((cell, c) => {
                            const v = cellText(cell);
                            const cls =
                              c === 0
                                ? "font-semibold text-text-primary"
                                : c === afterCol && n > 2
                                  ? "font-bold text-emerald-base"
                                  : c === changeCol
                                    ? "font-bold text-[var(--cs-ink)]"
                                    : n === 2
                                      ? "font-bold text-text-primary tabular-nums"
                                      : "text-text-muted";
                            return (
                              <td
                                key={c}
                                className={`px-5 py-4 text-sm leading-6 tabular-nums ${cls}`}
                              >
                                {v}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </figure>
            );
          }

          default:
            if (!block.text) return null;
            return (
              <p
                key={index}
                className="text-[17px] leading-8 text-text-secondary"
              >
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}

/* =========================================================
   Per-industry theme: accent (on dark), ink (on white), hero
   background, and one of three hero layouts, so the 20 case
   files do not all look the same.
========================================================= */

type Layout = "split" | "reverse" | "stacked";
type Theme = {
  accent: string;
  ink: string;
  hero: string;
  hero2: string;
  layout: Layout;
};

const THEMES: Record<string, Theme> = {
  DeFi: {
    accent: "#a78bfa",
    ink: "#7c3aed",
    hero: "#110d22",
    hero2: "#18122e",
    layout: "split",
  },
  GameFi: {
    accent: "#e879f9",
    ink: "#a21caf",
    hero: "#170a1d",
    hero2: "#200f28",
    layout: "split",
  },
  "Real Estate": {
    accent: "#34d399",
    ink: "#047857",
    hero: "#06171a",
    hero2: "#0a2125",
    layout: "reverse",
  },
  "Financial Services": {
    accent: "#38bdf8",
    ink: "#0369a1",
    hero: "#061425",
    hero2: "#0a1d33",
    layout: "reverse",
  },
  "Supply Chain": {
    accent: "#fbbf24",
    ink: "#b45309",
    hero: "#0b1524",
    hero2: "#0d1a2c",
    layout: "stacked",
  },
  Retail: {
    accent: "#fb7185",
    ink: "#be123c",
    hero: "#190b12",
    hero2: "#22101a",
    layout: "split",
  },
  Entertainment: {
    accent: "#f472b6",
    ink: "#be185d",
    hero: "#160a1b",
    hero2: "#1f0f26",
    layout: "split",
  },
  "Luxury Goods": {
    accent: "#e2c27a",
    ink: "#92702a",
    hero: "#13110b",
    hero2: "#1c1810",
    layout: "reverse",
  },
  Climate: {
    accent: "#4ade80",
    ink: "#15803d",
    hero: "#07150e",
    hero2: "#0b1f15",
    layout: "stacked",
  },
  Healthcare: {
    accent: "#22d3ee",
    ink: "#0e7490",
    hero: "#05151b",
    hero2: "#082027",
    layout: "stacked",
  },
  Government: {
    accent: "#93c5fd",
    ink: "#1d4ed8",
    hero: "#0a1122",
    hero2: "#0f182f",
    layout: "stacked",
  },
};
const DEFAULT_THEME: Theme = {
  accent: "#fbbf24",
  ink: "#b45309",
  hero: "#0b1524",
  hero2: "#0d1a2c",
  layout: "split",
};

const HERO_GRID: Record<Layout, string> = {
  split:
    "mt-10 grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center",
  reverse:
    "mt-10 grid gap-12 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:[&>figure]:order-first",
  stacked: "mt-10 grid gap-12",
};
const HERO_TEXT: Record<Layout, string> = {
  split: "",
  reverse: "",
  stacked:
    "mx-auto max-w-4xl text-center [&>div:first-child]:justify-center [&_ul]:justify-center [&>div:last-child]:justify-center [&_.cs-intro]:mx-auto",
};
const HERO_FIGURE: Record<Layout, string> = {
  split: "relative",
  reverse: "relative",
  stacked: "relative mx-auto w-full max-w-5xl",
};

/* =========================================================
   View models: SEO content page or legacy data
========================================================= */

type CaseView = {
  heading: string;
  continuation?: string;
  intro: ReactNode;
  body: ReactNode;
  chapters: { id: string; label: string }[];
  ledger: ReturnType<typeof ledgerFromTable>;
  faqs: { question: string; answer: ReactNode; text: string }[];
  relatedReading: ReactNode;
  text: string;
};

function Chapter({ no, label }: { no: number; label: ReactNode }) {
  return (
    <>
      <div className="flex items-center gap-4">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[var(--cs-ink)]">
          Chapter {String(no).padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-gradient-to-r from-[var(--cs-ink)]/40 to-transparent" />
      </div>
      <h2 className="mt-3 text-3xl font-black leading-tight tracking-[-0.02em] text-text-primary sm:text-[2.1rem]">
        {label}
      </h2>
    </>
  );
}

function fromContentPage(page: ContentPageData): CaseView {
  const { heading, continuation } = splitHeading(page.titleText);
  const heroP = page.hero.blocks.find((b) => b.t === "p") as
    | Extract<Block, { t: "p" }>
    | undefined;
  const quote = page.hero.blocks.find((b) => b.t === "quote") as
    | Extract<Block, { t: "quote" }>
    | undefined;
  const main = page.sections.filter((s) => !s.kind);
  const related = page.sections.find((s) => s.kind === "related");

  return {
    heading,
    continuation,
    intro: heroP ? (
      <p>
        <Inlines nodes={heroP.c} />
      </p>
    ) : null,
    chapters: main.map((s) => ({ id: s.id, label: plain(s.title) })),
    // No results strip: the case files are illustrative scenarios with no
    // client results, and their tables describe what to measure, not values.
    ledger: null,
    body: (
      <div>
        {quote && (
          <section
            className={`rounded-2xl bg-[var(--cs-hero)] p-6 sm:p-8 [&_li]:my-2 [&_ul]:my-0 ${DARK_VARS}`}
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[var(--cs-accent)]">
              The short version
            </p>
            <div className="mt-3 text-slate-100">
              <Blocks blocks={quote.blocks} />
            </div>
          </section>
        )}
        {main.map((s, i) => (
          <section key={s.id} id={s.id} className="scroll-mt-28 pt-12">
            <Chapter no={i + 1} label={<Inlines nodes={s.title} />} />
            <div className="mt-2">
              <Blocks blocks={s.blocks} />
            </div>
          </section>
        ))}
      </div>
    ),
    relatedReading: related ? (
      <section className="mt-12 rounded-2xl border border-border-default bg-white p-6">
        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cs-ink)]">
          {plain(related.title)}
        </p>
        <Blocks blocks={related.blocks} />
      </section>
    ) : null,
    faqs: page.faq.map((f) => ({
      question: f.q,
      answer: <Blocks blocks={f.a} />,
      text: f.text,
    })),
    text: [
      heroP ? plain(heroP.c) : "",
      ...main.map((s) => blocksText(s.blocks)),
    ].join(" "),
  };
}

function fromLegacy(
  content: ContentBlock[],
  title: string,
  excerpt: string,
  rawFaqs?: Faq[],
): CaseView {
  const { heading, continuation } = splitHeading(title);
  return {
    heading,
    continuation,
    intro: <p>{excerpt}</p>,
    body: <ContentRenderer blocks={content} />,
    chapters: content
      .map((b, i) => ({
        id: getSectionId(b.text || "", i),
        label: b.text || "",
        type: b.type,
      }))
      .filter((c) => c.type === "heading" && c.label),
    ledger: getLedger(content),
    faqs: (rawFaqs || [])
      .filter((f) => f?.question && f?.answer)
      .map((f) => ({
        question: f.question,
        answer: <p>{f.answer}</p>,
        text: f.answer,
      })),
    relatedReading: null,
    text: content
      .filter((b) => b.type === "paragraph")
      .map((b) => b.text)
      .join(" "),
  };
}

/* =========================================================
   Metadata
========================================================= */

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const caseStudy = caseStudies.find((item) => item.slug === slug);

  if (!caseStudy) {
    return createPageMetadata({
      title: "Case Study Not Found | ClickMasters",
      description: "The requested blockchain case study could not be found.",
      path: `/case-studies/${slug}`,
      noIndex: true,
    });
  }

  const contentPage = getContentPage(contentPathFor(caseStudy.slug));
  if (contentPage) {
    return createPageMetadata({
      title: contentPage.meta.title,
      description: contentPage.meta.description,
      path: contentPathFor(caseStudy.slug),
      image: contentPage.ogImage?.src ?? caseStudy.image,
      type: "article",
    });
  }

  return createPageMetadata({
    title: caseStudy.title,
    description: caseStudy.excerpt,
    path: `/case-studies/${caseStudy.slug || slug}`,
    image: caseStudy.image,
    type: "article",
  });
}

/* =========================================================
   Page
========================================================= */

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  const caseStudy = caseStudies[index];
  if (!caseStudy) notFound();

  const fileNo = String(index + 1).padStart(3, "0");
  const contentPage = getContentPage(contentPathFor(caseStudy.slug));
  const view = contentPage
    ? fromContentPage(contentPage)
    : fromLegacy(
        caseStudy.content || [],
        caseStudy.title,
        caseStudy.excerpt,
        caseStudy.faqs,
      );
  const {
    heading,
    continuation,
    intro,
    body,
    chapters,
    ledger,
    faqs,
    relatedReading,
  } = view;
  const facts = getProjectFacts(view.text);
  // Last verified content change (git-derived, as in the sitemap). No
  // "published" date is shown: the original publication date is not recorded.
  const updated = contentLastmod(contentPathFor(caseStudy.slug));

  const spec = [
    ["Client", caseStudy.client],
    ["Industry", caseStudy.industry],
    ["Service", caseStudy.service],
    ["Build cost", facts.cost],
    ["Build time", facts.timeline],
    ["Payback", facts.payback],
    ["Reading time", caseStudy.readTime],
  ].filter(([, v]) => v) as [string, string][];

  // Next three studies in order, wrapping around.
  const related = [1, 2, 3]
    .map((k) => caseStudies[(index + k) % caseStudies.length])
    .filter((c) => c && c.slug !== caseStudy.slug);

  const cta = caseStudy.cta || {};
  const theme = THEMES[caseStudy.industry] ?? DEFAULT_THEME;
  const themeVars = {
    "--cs-accent": theme.accent,
    "--cs-ink": theme.ink,
    "--cs-hero": theme.hero,
    "--cs-hero2": theme.hero2,
  } as CSSProperties;

  return (
    <div
      className="min-h-screen overflow-x-clip bg-background text-foreground"
      style={themeVars}
    >
      <Navbar />

      <main className="relative overflow-clip">
        {/* ================= HERO ================= */}
        <section className="relative overflow-hidden bg-[var(--cs-hero)] pb-0 pt-32 text-white sm:pt-36">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.06)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
          <div className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[var(--cs-accent)]/[0.12] blur-[140px]" />

          <div className="container relative mx-auto max-w-7xl px-4 sm:px-6">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400"
            >
              <Link href="/" prefetch={false} className="hover:text-[var(--cs-accent)]">
                Home
              </Link>
              <ChevronRight className="h-3 w-3" />
              <Link
                href="/case-studies"
                className="hover:text-[var(--cs-accent)]"
              >
                Case studies
              </Link>
              <ChevronRight className="h-3 w-3" />
              <span className="text-slate-200">Case file {fileNo}</span>
            </nav>

            <div className={HERO_GRID[theme.layout]}>
              <div className={HERO_TEXT[theme.layout]}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--cs-accent)] px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-[var(--cs-hero)]">
                    {caseStudy.industry}
                  </span>
                  <span className="rounded-full border border-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300">
                    {caseStudy.service}
                  </span>
                  {/* Stated up front, not only in the footer note: this is an
                      illustrative scenario with modeled figures. */}
                  <span className="rounded-full border border-[var(--cs-accent)]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--cs-accent)]">
                    Illustrative case study
                  </span>
                </div>

                <h1 className="mt-6 text-4xl font-black leading-[1.04] tracking-[-0.035em] sm:text-5xl lg:text-[3.6rem]">
                  {heading}
                </h1>
                {/* The scenario line sits under the H1, not inside it, so the
                    H1 stays a short topic (Dec 2026 audit S3). */}
                {continuation && (
                  <p className="mt-3 text-2xl font-bold leading-snug tracking-[-0.01em] text-[var(--cs-accent)] sm:text-3xl">
                    {continuation}
                  </p>
                )}
                {/* Template-level notice under the H1 (Dec 2026 brief,
                    Stage 10): every case file is a modelled scenario. */}
                <p className="mt-5 max-w-2xl rounded-lg border border-[var(--cs-accent)]/40 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-slate-200">
                  <strong className="text-white">Illustrative scenario.</strong>{" "}
                  This case file shows how a project like this could be designed
                  and what to measure. It is not a client engagement and reports
                  no client results.
                </p>

                <div
                  className={`cs-intro mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg [&_a]:text-[var(--cs-accent)] [&_a]:underline [&_b]:text-white [&_strong]:text-white ${DARK_VARS}`}
                >
                  {intro}
                </div>

                {caseStudy.credibility?.length > 0 && (
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {caseStudy.credibility.slice(0, 4).map((c: string) => (
                      <li
                        key={c}
                        className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-semibold text-slate-200"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {c}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--cs-accent)] px-6 text-sm font-black text-[var(--cs-hero)] transition-transform hover:-translate-y-0.5"
                  >
                    Start a similar project
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {chapters[0] && (
                    <a
                      href={`#${chapters[0].id}`}
                      className="text-sm font-bold text-slate-300 underline-offset-4 hover:text-white hover:underline"
                    >
                      Read the case file
                    </a>
                  )}
                </div>
              </div>

              <figure className={HERO_FIGURE[theme.layout]}>
                <div className="absolute -inset-3 rounded-[1.75rem] border border-white/10" />
                <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-[0_40px_120px_-20px_rgba(0,0,0,0.6)]">
                  <div className="relative aspect-[16/9]">
                    <CaseStudyCover
                      src={caseStudy.image}
                      alt={titleAlt(
                        heading,
                        "system flow",
                      )}
                      priority
                      className="absolute inset-0 h-full w-full object-cover"
                      sizes="(max-width: 1024px) 100vw, 46vw"
                    />
                  </div>
                </div>
                <figcaption className="mt-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-slate-500">
                  <span>Fig. 01 · System flow</span>
                  <span>
                    {updated && (
                      <>
                        Updated{" "}
                        <time dateTime={updated}>
                          {new Intl.DateTimeFormat("en-US", {
                            year: "numeric",
                            month: "short",
                            day: "numeric",
                            timeZone: "UTC",
                          }).format(new Date(updated))}
                        </time>
                        {" · "}
                      </>
                    )}
                    {caseStudy.readTime}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Results ledger strip */}
          {ledger && (
            <div className="relative mt-14 border-t border-white/10 bg-[var(--cs-hero2)]">
              <div className="container mx-auto max-w-7xl px-4 sm:px-6">
                <p className="pt-6 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--cs-accent)]">
                  Modelled figures · not verified client results
                </p>
                <dl className="grid grid-cols-2 lg:grid-cols-4">
                  {ledger.cells.map((cell, i) => (
                    <div
                      key={cell.label}
                      className={`py-7 pr-5 ${i > 0 ? "lg:border-l lg:border-white/10 lg:pl-7" : ""} ${i % 2 === 1 ? "border-l border-white/10 pl-5 lg:pl-7" : ""} ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}`}
                    >
                      <dt className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                        {cell.label}
                      </dt>
                      <dd
                        className={`mt-3 font-black tabular-nums tracking-[-0.02em] text-white ${cell.value.length > 14 ? "text-xl" : "text-3xl sm:text-4xl"}`}
                      >
                        {cell.value}
                      </dd>
                      {cell.before &&
                        cell.before !== cell.value &&
                        !/^(n\/?a|—|-|–)$/i.test(cell.before.trim()) && (
                          <dd className="mt-2 text-xs text-slate-400">
                            {ledger.beforeLabel ?? "Before"}:{" "}
                            <span className="text-slate-300">
                              {cell.before}
                            </span>
                          </dd>
                        )}
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}
        </section>

        {/* ================= BODY ================= */}
        <section className="relative bg-bg-base py-16 sm:py-20">
          <div className="container mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-14">
            <article className="min-w-0">
              {body}

              {relatedReading}

              {faqs.length > 0 && (
                <div className="mt-14">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[var(--cs-ink)]">
                      Questions
                    </span>
                    <span className="h-px flex-1 bg-gradient-to-r from-[var(--cs-ink)]/40 to-transparent" />
                  </div>
                  <h2 className="mt-3 text-3xl font-black tracking-[-0.02em] text-text-primary">
                    Frequently asked questions
                  </h2>
                  <div className="mt-6 divide-y divide-border-default rounded-2xl border border-border-default bg-white">
                    {faqs.map((f) => (
                      <details key={f.question} className="group p-5">
                        <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold text-text-primary [&::-webkit-details-marker]:hidden">
                          {f.question}
                          <Plus className="mt-1 h-4 w-4 shrink-0 text-[var(--cs-ink)] transition-transform group-open:rotate-45" />
                        </summary>
                        <div className="mt-3 text-[15px] leading-7 text-text-secondary [&_p]:my-2">
                          {f.answer}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}

              <p className="mt-12 border-t border-border-default pt-5 text-xs leading-6 text-text-muted">
                Illustrative case study: this scenario is an example of how such
                a project could be designed. It is not a client project and
                reports no verified results.
              </p>
            </article>

            {/* Spec sheet */}
            <aside className="min-w-0">
              <div className="space-y-5 xl:top-28 xl:[@media(min-height:820px)]:sticky">
                <div className="overflow-hidden rounded-2xl bg-[var(--cs-hero)] text-slate-200 shadow-[0_30px_80px_-30px_rgba(11,21,36,0.6)]">
                  <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                    <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cs-accent)]">
                      Spec sheet
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      №{fileNo}
                    </span>
                  </div>
                  <dl className="divide-y divide-white/[0.07] px-5">
                    {spec.map(([k, v]) => (
                      <div
                        key={k}
                        className="flex items-baseline justify-between gap-4 py-3"
                      >
                        <dt className="text-xs text-slate-400">{k}</dt>
                        <dd className="text-right text-sm font-bold text-white">
                          {v}
                        </dd>
                      </div>
                    ))}
                  </dl>

                  {chapters.length > 0 && (
                    <nav
                      aria-label="Case study chapters"
                      className="border-t border-white/10 px-5 py-4"
                    >
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-500">
                        Chapters
                      </p>
                      <ol className="mt-3 space-y-1">
                        {chapters.map((c, i) => (
                          <li key={c.id}>
                            <a
                              href={`#${c.id}`}
                              className="group flex items-center gap-3 rounded-lg px-2 py-1.5 text-sm text-slate-300 transition-colors hover:bg-white/[0.05] hover:text-white"
                            >
                              <span className="font-mono text-[11px] text-[var(--cs-accent)]">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="line-clamp-1">{c.label}</span>
                            </a>
                          </li>
                        ))}
                        {faqs.length > 0 && (
                          <li className="px-2 py-1.5 font-mono text-[11px] text-slate-500">
                            + FAQ
                          </li>
                        )}
                      </ol>
                    </nav>
                  )}
                </div>

                <div className="rounded-2xl border border-[var(--cs-ink)]/30 bg-gradient-to-br from-[var(--cs-ink)]/15 to-[var(--cs-ink)]/5 p-5">
                  <p className="text-lg font-black leading-snug text-text-primary">
                    {cta.title || "Planning something similar?"}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-text-secondary">
                    {cta.description ||
                      "Tell us your goal and we will map the right approach."}
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--cs-hero)] px-5 py-3 text-sm font-black text-white transition-transform hover:-translate-y-0.5"
                  >
                    {cta.primaryText || "Book a Free Strategy Call"}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* ================= NEXT CASE FILES ================= */}
        {related.length > 0 && (
          <section className="border-t border-border-default bg-bg-surface py-16">
            <div className="container mx-auto max-w-7xl px-4 sm:px-6">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[var(--cs-ink)]">
                    Next case files
                  </p>
                  <h2 className="mt-2 text-3xl font-black tracking-[-0.02em] text-text-primary">
                    More illustrative case studies
                  </h2>
                </div>
                <Link
                  href="/case-studies"
                  className="hidden items-center gap-2 text-sm font-bold text-text-secondary hover:text-[var(--cs-ink)] sm:inline-flex"
                >
                  All case studies
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <ul className="mt-8 divide-y divide-border-default border-y border-border-default">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="group grid items-center gap-5 py-5 sm:grid-cols-[200px_minmax(0,1fr)_auto]"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-[var(--cs-hero)]">
                        <CaseStudyCover
                          src={item.image}
                          alt={titleAlt(item.title, "cover image")}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="200px"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--cs-ink)]">
                          {item.industry} · {item.service}
                        </p>
                        <h3 className="mt-2 text-lg font-black leading-snug text-text-primary group-hover:text-[var(--cs-ink)]">
                          {getContentPage(contentPathFor(item.slug))
                            ?.titleText ?? item.title}
                        </h3>
                        <p className="mt-1 line-clamp-1 text-sm text-text-secondary">
                          {getContentPage(contentPathFor(item.slug))?.meta
                            .description ?? item.excerpt}
                        </p>
                      </div>
                      <span className="hidden h-11 w-11 place-items-center rounded-full border border-border-default text-text-secondary transition-all group-hover:border-[var(--cs-ink)] group-hover:bg-[var(--cs-ink)] group-hover:text-white sm:grid">
                        <ArrowUpRight className="h-5 w-5" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ================= CTA ================= */}
        <section className="bg-[var(--cs-hero)] py-16 text-white">
          <div className="container mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.24em] text-[var(--cs-accent)]">
                Your project next
              </p>
              <h2 className="mt-2 max-w-2xl text-3xl font-black tracking-[-0.02em] sm:text-4xl">
                Ready to plan your blockchain project?
              </h2>
              <p className="mt-3 max-w-2xl text-slate-300">
                We scope the architecture, timeline, compliance needs and launch
                plan, and give you a written scope and estimate for each phase.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--cs-accent)] px-7 text-sm font-black text-[var(--cs-hero)] transition-transform hover:-translate-y-0.5"
            >
              Start your project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        <RelatedLinks type="case-studies" slug={slug} />
      </main>

      <JsonLd
        data={[
          // Matches the visible page: H1 as headline, the page's own cover
          // image, and the git-derived "Updated" date (no publish date is
          // recorded, so none is claimed).
          articleSchema({
            headline: heading,
            description: contentPage?.meta.description ?? caseStudy.excerpt,
            path: contentPathFor(caseStudy.slug),
            image: contentPage?.ogImage?.src ?? caseStudy.image,
            dateModified: updated,
          }),
          faqPageSchema(
            faqs.map((f) => ({ question: f.question, answer: f.text })),
          ),
        ]}
      />

      <Footer />
      <BackToTop />
    </div>
  );
}
