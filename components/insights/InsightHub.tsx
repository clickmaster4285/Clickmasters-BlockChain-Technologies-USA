// components/insights/InsightHub.tsx
// Curated Insights index pages (Blockchain Guides, Research & Reports). Same
// look as the blog index: dark hero, then grouped card grids on #fafafa.
// Every card is built from an existing page's own title and excerpt, so these
// hubs never carry claims that the linked pages don't make themselves.
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { absoluteUrl } from "@/lib/schema-primitives";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";

export type InsightCard = {
  href: string;
  title: string;
  excerpt: string;
  /** Short label, e.g. "Guide", "Tutorial", "Market report". */
  kind: string;
};

export type InsightGroup = {
  id: string;
  heading: string;
  intro: string;
  cards: InsightCard[];
  /** Optional link to the full child hub, shown under the cards. */
  viewAll?: { href: string; label: string };
};

export type InsightHubProps = {
  path: string;
  pill: string;
  title: string;
  lead: string;
  breadcrumbLabel: string;
  groups: InsightGroup[];
  related: { label: string; href: string; desc: string }[];
};

/** Cuts an excerpt at a word boundary so cards stay an even height. */
export function trimExcerpt(text: string, max = 170) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[,.;:—-]+$/, "")}…`;
}

export default function InsightHub({
  path,
  pill,
  title,
  lead,
  breadcrumbLabel,
  groups,
  related,
}: InsightHubProps) {
  const visible = groups.filter((g) => g.cards.length > 0);
  const total = visible.reduce((n, g) => n + g.cards.length, 0);

  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description: lead,
    url: absoluteUrl(path),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: total,
      itemListElement: visible
        .flatMap((g) => g.cards)
        .map((card, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: card.title,
          url: absoluteUrl(card.href),
        })),
    },
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
      <Navbar />
      <JsonLd data={collection} />
      <main>
        <section className="relative overflow-hidden bg-[#0a1020] pb-16 pt-32 text-white md:pb-20 md:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-amber-500/20 blur-[120px]"
          />
          <div className="site-container relative px-6">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-1.5 text-sm text-slate-400">
                <li>
                  <Link
                    href="/"
                    prefetch={false}
                    className="transition-colors hover:text-amber-light"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <Link
                    href="/resources"
                    className="transition-colors hover:text-amber-light"
                  >
                    Resources
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span aria-current="page" className="text-slate-200">
                    {breadcrumbLabel}
                  </span>
                </li>
              </ol>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-light"
                aria-hidden="true"
              />
              {pill}
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              {title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              {lead}
            </p>

            {visible.length > 1 && (
              <nav aria-label="Sections on this page" className="mt-8">
                <ul className="flex flex-wrap gap-2">
                  {visible.map((g) => (
                    <li key={g.id}>
                      <a
                        href={`#${g.id}`}
                        className="inline-flex rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
                      >
                        {g.heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </section>

        <div className="site-container space-y-16 px-6 py-14 lg:py-20">
          {visible.map((group) => (
            <section
              key={group.id}
              id={group.id}
              aria-labelledby={`${group.id}-h`}
              className="scroll-mt-28"
            >
              <h2
                id={`${group.id}-h`}
                className="text-2xl font-extrabold tracking-tight text-text-primary md:text-3xl"
              >
                {group.heading}
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
                {group.intro}
              </p>
              <ul className="mt-7 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {group.cards.map((card) => (
                  <li key={card.href}>
                    <Link
                      href={card.href}
                      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md"
                    >
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                        {card.kind}
                      </span>
                      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
                        {card.title}
                      </h3>
                      <p className="mt-3 flex-1 text-sm leading-6 text-text-secondary">
                        {card.excerpt}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                        Read
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              {group.viewAll && (
                <Link
                  href={group.viewAll.href}
                  className="mt-6 inline-flex items-center gap-1.5 font-semibold text-text-primary underline decoration-amber-base underline-offset-4 transition-colors hover:text-amber-700"
                >
                  {group.viewAll.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              )}
            </section>
          ))}

          <KeywordSupplement path={path} schema className="mx-auto max-w-5xl" />

          <section
            aria-labelledby="insight-more-h"
            className="rounded-3xl bg-[#0a1020] p-8 text-white md:p-10"
          >
            <h2
              id="insight-more-h"
              className="text-2xl font-extrabold tracking-tight"
            >
              More in Insights
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.href}>
                  <Link
                    href={r.href}
                    className="block h-full rounded-2xl border border-white/[0.1] bg-white/[0.05] p-5 transition-colors hover:border-amber-light/50"
                  >
                    <span className="font-semibold text-amber-light">
                      {r.label}
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-slate-300">
                      {r.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
