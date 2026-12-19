import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Coins,
  Gauge,
  Scale,
  ShieldCheck,
  Unlock,
  Users,
} from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { ORGANIZATION_ID, WEBSITE_ID } from "@/lib/structured-data";
import BackToTop from "@/components/ui/BackToTop";
import {
  getAllComparisonArticles,
  isHeadToHeadComparison,
} from "@/lib/comparison";
import {
  COMPARISON_TOPICS,
  HUB_BLURBS,
  QUICK_DECISIONS,
  getComparisonTopic,
} from "@/lib/comparison-topics";
import { getPageHref, withPageContext } from "@/lib/pagination";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import { company } from "@/config/company";

const ITEMS_PER_PAGE = LISTING_PAGE_SIZE.comparison;

const allCards = getAllComparisonArticles().map((item) => ({
  title: item.title,
  slug: item.slug,
  // Hub-specific one-liners tell similar guides apart; fall back to the
  // article's own excerpt for guides added later.
  excerpt: HUB_BLURBS[item.slug] || item.excerpt || item.description || "",
  hasFaqs: Array.isArray(item.faqs) && item.faqs.length > 0,
  topic: getComparisonTopic(item.slug),
}));

/** Head-to-head guides ("x-vs-y", "... comparison") make up the comparison
 * library: the grid, counters, topic index and ItemList. Planning and
 * industry guides that share the /comparison/ path keep their URLs and stay
 * linked below as related guides, without being counted as comparisons. */
const comparisonCards = allCards.filter((c) => isHeadToHeadComparison(c.slug));
const relatedGuides = allCards
  .filter((c) => !isHeadToHeadComparison(c.slug))
  .sort((a, b) => a.title.localeCompare(b.title));

const cardBySlug = new Map(comparisonCards.map((c) => [c.slug, c]));

const topicGroups = COMPARISON_TOPICS.map((topic) => ({
  topic,
  items: comparisonCards.filter((c) => c.topic.id === topic.id),
})).filter((g) => g.items.length > 0);

const quickDecisions = QUICK_DECISIONS.filter((d) => cardBySlug.has(d.slug));

/** Short display title: the part before an em-dash subtitle, unless another
 * guide shares that short form (e.g. the two "Ethereum vs Solana" guides).
 * Then the full title is kept, so no two links to different guides read the
 * same (Dec 2026 remediation, comparison navigation). */
const shortCounts = allCards.reduce<Map<string, number>>((m, c) => {
  const s = c.title.split(" — ")[0];
  return m.set(s, (m.get(s) ?? 0) + 1);
}, new Map());
const shortTitle = (title: string) => {
  const s = title.split(" — ")[0];
  return (shortCounts.get(s) ?? 0) > 1 ? title : s;
};

const HUB_URL = `${siteConfig.url}/comparison`;
const OG_IMAGE = "/images/comparison/og-blockchain-comparisons.webp";

/** CollectionPage + ItemList for the complete guide list rendered in the
 * "Every guide by topic" index (topic order, A–Z within each topic). */
const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "@id": `${HUB_URL}#collection`,
  name: "Blockchain Comparisons",
  description:
    "A library of blockchain comparison guides covering platforms, Layer 1 and Layer 2 networks, enterprise ledgers, smart contract tools, wallets, DeFi, tokens and industry use cases.",
  url: HUB_URL,
  isPartOf: { "@id": WEBSITE_ID },
  publisher: { "@id": ORGANIZATION_ID },
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: comparisonCards.length,
    itemListElement: topicGroups
      .flatMap((g) =>
        [...g.items].sort((a, b) => a.title.localeCompare(b.title)),
      )
      .map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: shortTitle(item.title),
        url: `${HUB_URL}/${item.slug}`,
      })),
  },
};

const CRITERIA = [
  {
    icon: Coins,
    title: "Total cost, not just build cost",
    desc: "Development, audits, gas or node hosting, monitoring and the yearly cost to run and maintain the system, not only the first release.",
  },
  {
    icon: ShieldCheck,
    title: "Security and failure modes",
    desc: "What can fail (contracts, keys, operators, bridges), who carries the loss when it does, and how mature the audit and tooling ecosystem is.",
  },
  {
    icon: Gauge,
    title: "Throughput and finality",
    desc: "How a transaction moves from accepted to final, and what throughput and fees look like under a stated workload, rather than headline maximums.",
  },
  {
    icon: Users,
    title: "Ecosystem and hiring",
    desc: "Libraries, wallets, indexers and the size of the developer pool you will hire from.",
  },
  {
    icon: Scale,
    title: "Regulatory questions to raise",
    desc: "Which rules may apply, such as US SEC, FinCEN or state licensing questions. The answer depends on your jurisdiction, structure, participants, assets and activities; no platform is compliant or non-compliant by itself. Guides flag questions for counsel, not legal advice.",
  },
  {
    icon: Unlock,
    title: "Lock-in and exit cost",
    desc: "How hard it is to migrate later, which vendors or networks you depend on, and which decisions are effectively permanent once you launch.",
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
    "Compare blockchain platforms, Layer 1 and Layer 2 networks, smart contract tools, wallets and enterprise ledgers.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/comparison", currentPage),
    image: OG_IMAGE,
  });
}

export default async function ComparisonPage({
  searchParams,
}: ComparisonPageProps) {
  const resolvedSearchParams = await searchParams;
  const totalPages = getTotalPages();
  const requestedPage = getRequestedPage(resolvedSearchParams?.page);
  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (requestedPage > totalPages) notFound();
  const safeCurrentPage = Math.min(requestedPage, totalPages);
  const isFirstPage = safeCurrentPage === 1;

  const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
  const paginatedCards = comparisonCards.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
      <Navbar />
      {isFirstPage && <JsonLd data={collectionSchema} />}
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
                    prefetch={false}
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
              {isFirstPage
                ? "Blockchain Comparison: Choose the Right Platform, Network and Tools"
                : `Blockchain Comparison Guides — Page ${safeCurrentPage} of ${totalPages}`}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
              To choose a blockchain, compare options on total running cost,
              security and failure modes, throughput and finality, ecosystem and
              hiring, regulation, and exit cost. These guides set Ethereum,
              Solana, Hyperledger Fabric, Layer 2 networks, smart contract
              tools, wallets and DeFi stacks side by side, and say when neither
              option fits your project.
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-slate-400">
              Side-by-side guides for founders, CTOs, product teams and
              developers choosing blockchain technology: public networks, Layer
              1 and Layer 2 chains, enterprise ledgers, smart contract languages
              and frameworks, wallets and custody, DeFi and exchanges, tokens
              and NFTs, and industry use cases.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                {
                  value: `${comparisonCards.length}`,
                  label: "Guides in the library",
                },
                { value: `${topicGroups.length}`, label: "Topics covered" },
                {
                  value: company.projectsDelivered.value,
                  label: "Projects delivered",
                },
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
                    {
                      href: "#blockchain-platform-comparison-table",
                      label: "Platform table",
                    },
                    { href: "#how-we-compare", label: "How we evaluate" },
                    { href: "#all-guides", label: "Every guide by topic" },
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
                Most projects meet the same choices in roughly the same order:
                which network, which scaling layer, which contract language and
                tools, how to hold keys and data, and which financial or token
                model to use. Each card shows three guides; the link at the
                bottom lists every guide in that topic.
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
                                {shortTitle(item.title)}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      {items.length > 3 && (
                        <a
                          href={`#topic-${topic.id}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-amber-700 hover:text-amber-800"
                        >
                          See all {items.length} {topic.label} guides
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}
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
                Common build decisions, each with the factor that usually
                settles it. These are starting points, not rules: the linked
                guide covers the exceptions.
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
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
                      Read the guide
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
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
                  How We Evaluate Blockchain Technologies
                </h2>
                <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
                  Feature lists rarely decide a build. What decides it is what
                  an option costs to run, how it fails, and how hard it is to
                  undo. These six questions guide our comparisons. Not every
                  guide uses all six, because a wallet, a consensus mechanism
                  and a smart contract framework need different criteria, and
                  the guides are not scored or ranked numerically. Where the
                  honest answer is &quot;use a database&quot; or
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
              <div>
                <h2 className="text-lg font-bold md:text-xl">
                  Not Sure Which Blockchain Architecture Fits Your Project?
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-300">
                  Discuss your requirements with our blockchain team. Our{" "}
                  <Link
                    href="/services/blockchain-consulting"
                    className="font-semibold text-amber-light underline underline-offset-2 hover:text-white"
                  >
                    blockchain consulting
                  </Link>{" "}
                  helps evaluate platform options, privacy requirements,
                  integration needs, operating costs and long-term architecture
                  trade-offs. When the decision is made, our{" "}
                  <Link
                    href="/services/blockchain-development-services"
                    className="font-semibold text-amber-light underline underline-offset-2 hover:text-white"
                  >
                    development team
                  </Link>{" "}
                  or{" "}
                  <Link
                    href="/services/enterprise-blockchain-solutions"
                    className="font-semibold text-amber-light underline underline-offset-2 hover:text-white"
                  >
                    enterprise blockchain team
                  </Link>{" "}
                  can build it.
                </p>
              </div>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                Book a Blockchain Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ───────── EVERY GUIDE BY TOPIC ─────────
          The complete list on every listing page, grouped by topic and A–Z
          within each topic, so every guide is one click from the hub. */}
      <nav
        id="all-guides"
        aria-labelledby="all-guides-h"
        className="site-container scroll-mt-28 px-6 pb-20 pt-14"
      >
        <div className="rounded-3xl border border-border bg-surface/60 p-6 md:p-8">
          <h2
            id="all-guides-h"
            className="text-2xl font-bold tracking-tight text-text-primary"
          >
            Every Guide by Topic, A–Z
          </h2>
          <p className="mt-2 text-sm text-silver-base">
            All {comparisonCards.length} guides, grouped by topic and listed
            alphabetically within each.
          </p>
          <div className="mt-6 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {topicGroups.map(({ topic, items }) => (
              <section
                key={topic.id}
                id={`topic-${topic.id}`}
                aria-labelledby={`topic-${topic.id}-h`}
                className="min-w-0 scroll-mt-28"
              >
                <h3
                  id={`topic-${topic.id}-h`}
                  className="text-sm font-bold uppercase tracking-[0.12em] text-amber-700"
                >
                  {topic.label} ({items.length})
                </h3>
                <ul className="mt-3 space-y-1.5 text-sm">
                  {[...items]
                    .sort((a, b) => a.title.localeCompare(b.title))
                    .map((item) => (
                      <li key={item.slug}>
                        <Link
                          href={`/comparison/${item.slug}`}
                          className="block leading-snug text-silver-base transition-colors hover:text-amber-base"
                        >
                          {shortTitle(item.title)}
                        </Link>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
          {relatedGuides.length > 0 && (
            <section
              aria-labelledby="related-guides-h"
              className="mt-10 border-t border-border pt-8"
            >
              <h2
                id="related-guides-h"
                className="text-lg font-bold tracking-tight text-text-primary"
              >
                Related Planning and Industry Guides
              </h2>
              <p className="mt-2 text-sm text-silver-base">
                Not head-to-head comparisons, but useful when you are weighing a
                blockchain project.
              </p>
              <ul className="mt-4 grid gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
                {relatedGuides.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/comparison/${item.slug}`}
                      className="block leading-snug text-silver-base transition-colors hover:text-amber-base"
                    >
                      {shortTitle(item.title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </nav>
      <Footer />
      <BackToTop />
    </div>
  );
}
