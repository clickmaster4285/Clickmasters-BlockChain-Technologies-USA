import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  Coins,
  Gauge,
  Scale,
  ShieldCheck,
  Unlock,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import { getAllComparisonArticles } from "@/lib/comparison";
import {
  COMPARISON_TOPICS,
  QUICK_DECISIONS,
  getComparisonTopic,
} from "@/lib/comparison-topics";
import { getPageHref, withPageContext } from "@/lib/pagination";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

const ITEMS_PER_PAGE = LISTING_PAGE_SIZE.comparison;

const comparisonCards = getAllComparisonArticles().map((item) => ({
  title: item.title,
  slug: item.slug,
  excerpt: item.excerpt || item.description || "",
  readTime: item.readTime,
  hasFaqs: Array.isArray(item.faqs) && item.faqs.length > 0,
  topic: getComparisonTopic(item.slug),
}));

const cardBySlug = new Map(comparisonCards.map((c) => [c.slug, c]));

const topicGroups = COMPARISON_TOPICS.map((topic) => ({
  topic,
  items: comparisonCards.filter((c) => c.topic.id === topic.id),
})).filter((g) => g.items.length > 0);

const quickDecisions = QUICK_DECISIONS.filter((d) => cardBySlug.has(d.slug));

const CRITERIA = [
  {
    icon: Coins,
    title: "Total cost, not just build cost",
    desc: "Development, audits, gas or node hosting, and the yearly cost to run and maintain the system.",
  },
  {
    icon: ShieldCheck,
    title: "Security and failure modes",
    desc: "What breaks, who can lose funds when it does, and how mature the audit and tooling ecosystem is.",
  },
  {
    icon: Gauge,
    title: "Throughput and finality",
    desc: "Realistic transactions per second, fee behavior under load, and how long until a transaction is final.",
  },
  {
    icon: Users,
    title: "Ecosystem and hiring",
    desc: "Libraries, wallets, indexers and the size of the developer pool you will hire from.",
  },
  {
    icon: Scale,
    title: "US compliance fit",
    desc: "How each option interacts with SEC, FinCEN and state licensing rules for your use case.",
  },
  {
    icon: Unlock,
    title: "Lock-in and exit cost",
    desc: "How hard it is to migrate later, and which decisions are effectively permanent once you launch.",
  },
];

type ComparisonPageProps = {
  searchParams?: Promise<{ page?: string }>;
};

function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0
    ? Math.floor(parsedPage)
    : 1;
}

function getTotalPages() {
  return Math.max(Math.ceil(comparisonCards.length / ITEMS_PER_PAGE), 1);
}

/** Up to five page numbers centered on the current page. */
function getPageWindow(current: number, total: number) {
  const size = Math.min(5, total);
  const start = Math.min(Math.max(current - 2, 1), total - size + 1);
  return Array.from({ length: size }, (_, i) => start + i);
}

export async function generateMetadata({ searchParams }: ComparisonPageProps) {
  const resolvedSearchParams = await searchParams;
  const totalPages = getTotalPages();
  const currentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain Comparisons",
    "Compare blockchain choices before you build with practical decision guides for chains, smart contracts, DeFi, enterprise systems, and Web3 architecture.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/comparison", currentPage),
  });
}

export default async function ComparisonPage({
  searchParams,
}: ComparisonPageProps) {
  const resolvedSearchParams = await searchParams;
  const totalPages = getTotalPages();
  const safeCurrentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const isFirstPage = safeCurrentPage === 1;

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCards = comparisonCards.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
      <Navbar />
      <main>
        {/* ───────── HERO ───────── */}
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
                    className="transition-colors hover:text-amber-light"
                  >
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span aria-current="page" className="text-slate-200">
                    Comparisons
                  </span>
                </li>
              </ol>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
              <span
                className="h-1.5 w-1.5 rounded-full bg-amber-light"
                aria-hidden="true"
              />
              Blockchain Comparisons
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              Compare Blockchain Choices Before You Build
              {!isFirstPage && ` — Page ${safeCurrentPage} of ${totalPages}`}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Side-by-side guides for chains, rollups, smart contract languages,
              wallets, exchanges and enterprise ledgers. Each one states the
              tradeoffs in cost, security, speed and compliance, and says when
              neither option is the right answer.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                {
                  value: `${comparisonCards.length}`,
                  label: "Decision guides",
                },
                { value: `${topicGroups.length}`, label: "Topics covered" },
                { value: "1,000+", label: "Projects since 2014" },
              ].map((s) => (
                <div key={s.label} className="flex flex-col-reverse">
                  <dt className="text-sm text-slate-400">{s.label}</dt>
                  <dd className="text-3xl font-extrabold text-amber-light">
                    {s.value}
                  </dd>
                </div>
              ))}
            </dl>

            {isFirstPage && (
              <nav aria-label="Sections on this page" className="mt-8">
                <ul className="flex flex-wrap gap-2">
                  {[
                    { href: "#topics", label: "Browse by topic" },
                    { href: "#quick-answers", label: "Quick answers" },
                    { href: "#comparisons", label: "All comparisons" },
                    { href: "#how-we-compare", label: "How we compare" },
                  ].map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        className="inline-flex rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        </section>

        {/* ───────── TOPICS ───────── */}
        {isFirstPage && (
          <section
            id="topics"
            aria-labelledby="topics-h"
            className="scroll-mt-28 py-14 lg:py-20"
          >
            <div className="site-container px-6">
              <h2
                id="topics-h"
                className="text-2xl font-extrabold tracking-tight md:text-3xl"
              >
                Browse Comparisons by Topic
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
                Most projects hit the same choices in the same order: which
                chain, which scaling layer, which contract language, how to hold
                keys and data, and how to stay compliant. Start with the topic
                you are stuck on.
              </p>
              <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
                {topicGroups.map(({ topic, items }) => {
                  const Icon = topic.icon;
                  return (
                    <li
                      key={topic.id}
                      className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                    >
                      <div className="flex items-center justify-between">
                        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-xs font-semibold text-text-secondary">
                          {items.length}{" "}
                          {items.length === 1 ? "guide" : "guides"}
                        </span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold leading-snug text-text-primary">
                        {topic.label}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-text-secondary">
                        {topic.desc}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4">
                        {items.slice(0, 3).map((item) => (
                          <li key={item.slug}>
                            <Link
                              href={`/comparison/${item.slug}`}
                              className="group flex items-start gap-2 text-sm font-medium text-text-primary transition-colors hover:text-amber-700"
                            >
                              <ArrowRight
                                className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 transition-transform group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                              <span className="line-clamp-2">
                                {item.title.split(" — ")[0]}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        )}

        {/* ───────── QUICK ANSWERS ───────── */}
        {isFirstPage && quickDecisions.length > 0 && (
          <section
            id="quick-answers"
            aria-labelledby="quick-h"
            className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
          >
            <div className="site-container px-6">
              <h2
                id="quick-h"
                className="text-2xl font-extrabold tracking-tight md:text-3xl"
              >
                Quick Answers: What Usually Settles Each Decision
              </h2>
              <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
                The questions we are asked most often, each with the one factor
                that decides it in most projects. The full guide covers the
                exceptions.
              </p>
              <ol className="mt-8 grid gap-4 md:grid-cols-2">
                {quickDecisions.map((d, i) => (
                  <li key={d.slug}>
                    <Link
                      href={`/comparison/${d.slug}`}
                      className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-[#fafafa] p-5 transition-colors hover:border-amber-base/50"
                    >
                      <span
                        aria-hidden="true"
                        className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                      >
                        {i + 1}
                      </span>
                      <span>
                        <span className="block font-bold leading-snug text-text-primary group-hover:text-amber-700">
                          {d.question}
                        </span>
                        <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                          {d.decider}
                        </span>
                        <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                          Read the full guide
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ───────── LIBRARY ───────── */}
        <section
          id="comparisons"
          aria-labelledby="library-h"
          className={`scroll-mt-28 py-14 lg:py-20 ${isFirstPage ? "border-t border-slate-200" : ""}`}
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2
                id="library-h"
                className="text-2xl font-extrabold tracking-tight md:text-3xl"
              >
                All Blockchain Comparisons
              </h2>
              <p className="text-sm text-text-secondary">
                Showing {startIndex + 1}–{startIndex + paginatedCards.length} of{" "}
                {comparisonCards.length} guides
              </p>
            </div>

            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {paginatedCards.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/comparison/${item.slug}`}
                    className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md"
                  >
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                      {item.topic.label}
                    </span>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
                      {item.title}
                    </h3>
                    <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
                      {item.excerpt}
                    </p>
                    <span className="mt-5 flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                        Read
                        <ArrowRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      {item.readTime && (
                        <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {item.readTime}
                        </span>
                      )}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <nav
                aria-label="Comparison pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {safeCurrentPage > 1 ? (
                  <Link
                    href={getPageHref("/comparison", safeCurrentPage - 1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </Link>
                ) : (
                  <span className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300">
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </span>
                )}

                {getPageWindow(safeCurrentPage, totalPages).map((page) => {
                  const isActive = page === safeCurrentPage;
                  return (
                    <Link
                      key={page}
                      href={getPageHref("/comparison", page)}
                      aria-current={isActive ? "page" : undefined}
                      className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition-colors ${
                        isActive
                          ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                          : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700"
                      }`}
                    >
                      {page}
                    </Link>
                  );
                })}

                {safeCurrentPage < totalPages ? (
                  <Link
                    href={getPageHref("/comparison", safeCurrentPage + 1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-base px-4 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
                  >
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <span className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full bg-slate-200 px-4 text-sm font-semibold text-slate-400">
                    Next
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </nav>
            )}
          </div>
        </section>

        {/* ───────── HOW WE COMPARE + CTA ───────── */}
        <section
          id="how-we-compare"
          aria-labelledby="method-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            {isFirstPage && (
              <>
                <h2
                  id="method-h"
                  className="text-2xl font-extrabold tracking-tight md:text-3xl"
                >
                  How We Compare: Six Questions Behind Every Guide
                </h2>
                <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
                  Feature lists rarely decide a build. What decides it is what
                  the option costs to run, how it fails, and how hard it is to
                  undo. Every comparison is scored on the same six points, and
                  where the honest answer is &quot;use a database&quot; or
                  &quot;wait&quot;, the guide says so.
                </p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {CRITERIA.map((c) => {
                    const Icon = c.icon;
                    return (
                      <li
                        key={c.title}
                        className="flex gap-4 rounded-2xl border border-slate-200 bg-[#fafafa] p-5"
                      >
                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <span>
                          <h3 className="font-bold leading-snug text-text-primary">
                            {c.title}
                          </h3>
                          <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                            {c.desc}
                          </span>
                        </span>
                      </li>
                    );
                  })}
                </ul>

                <KeywordSupplement
                  path="/comparison"
                  schema
                  className="mx-auto mt-14 max-w-5xl"
                />
              </>
            )}

            <div
              className={`flex flex-col items-start gap-4 rounded-2xl bg-[#0a1020] p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8 ${isFirstPage ? "mt-12" : ""}`}
            >
              <p className="text-lg font-semibold">
                Still deciding between two options? Talk it through with an
                architect.
              </p>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SectionIndex type="comparison" noun="comparisons" />
      <Footer />
      <BackToTop />
    </div>
  );
}
