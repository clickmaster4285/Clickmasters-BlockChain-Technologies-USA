import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import {
  ArrowRight,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Search,
  ShieldCheck,
  Wrench,
  Zap,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import ToolCard from "@/components/tools/ToolCard";
import HubHero, {
  HubCTA,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import {
  getPageHref,
  resolveListingCategory,
  slugifyCategory,
  withPageContext,
} from "@/lib/pagination";

import { getToolCards, getToolCategories } from "@/lib/tools";

const PER_PAGE = LISTING_PAGE_SIZE.tools;

const heroFeatures = [
  {
    icon: BarChart3,
    title: "Smart Analysis",
    description: "Make informed technical and business decisions.",
  },
  {
    icon: ShieldCheck,
    title: "Security Focused",
    description: "Evaluate risks before production deployment.",
  },
  {
    icon: Zap,
    title: "Faster Planning",
    description: "Turn complex planning into practical results.",
  },
];

type ToolsPageProps = {
  searchParams?: Promise<{
    page?: string;
    category?: string;
    search?: string;
  }>;
};

function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

function getCategoryDescription(category: string) {
  if (category.toLowerCase() === "all") {
    return "Use focused blockchain calculators, security frameworks, architecture planners, and technical decision tools built for founders, developers, and enterprise teams.";
  }
  if (category.toLowerCase() === "checklist") {
    return "Use blockchain checklists to plan token launches, security reviews, deployment readiness, and compliance.";
  }
  return `Explore ${category.toLowerCase()} tools for blockchain teams making technical and business decisions.`;
}

/** Up to three page numbers, matching the original window logic. */
function getPageWindow(current: number, total: number) {
  const paginationStart =
    current >= total - 1 ? Math.max(total - 2, 1) : current;
  return Array.from(
    { length: Math.min(3, total) },
    (_, i) => paginationStart + i,
  ).filter((p) => p <= total);
}

export async function generateMetadata({ searchParams }: ToolsPageProps) {
  const resolvedSearchParams = await searchParams;
  const categories = getToolCategories();
  const selectedCategory = resolveListingCategory(
    categories,
    resolvedSearchParams?.category,
  );
  const searchQuery = resolvedSearchParams?.search?.trim() || "";
  const normalizedSearch = searchQuery.toLowerCase();
  const filteredCount = getToolCards().filter((item) => {
    const matchesCategory =
      selectedCategory.toLowerCase() === "all" ||
      item.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.excerpt?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch) ||
      item.tags?.some((tag) =>
        String(tag).toLowerCase().includes(normalizedSearch),
      );

    return matchesCategory && matchesSearch;
  }).length;
  const totalPages = Math.max(Math.ceil(filteredCount / PER_PAGE), 1);
  const currentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    selectedCategory.toLowerCase() === "all"
      ? "Blockchain Tools"
      : `Blockchain ${selectedCategory} Tools`,
    getCategoryDescription(selectedCategory),
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/tools", currentPage, {
      category: selectedCategory,
      search: searchQuery,
    }),
  });
}

export default async function ToolsPage({ searchParams }: ToolsPageProps) {
  const resolvedSearchParams = await searchParams;

  const requestedPage = Number(resolvedSearchParams?.page || 1);
  const searchQuery = resolvedSearchParams?.search?.trim() || "";

  const allTools = getToolCards();
  const categories = getToolCategories();
  const selectedCategory = resolveListingCategory(
    categories,
    resolvedSearchParams?.category,
  );
  const categoryDescription = getCategoryDescription(selectedCategory);
  const isAll = selectedCategory.toLowerCase() === "all";

  const filteredTools = allTools.filter((item) => {
    const matchesCategory =
      isAll || item.category?.toLowerCase() === selectedCategory.toLowerCase();

    const normalizedSearch = searchQuery.toLowerCase();

    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.excerpt?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch) ||
      item.tags?.some((tag) =>
        String(tag).toLowerCase().includes(normalizedSearch),
      );

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(Math.ceil(filteredTools.length / PER_PAGE), 1);

  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (requestedPage > totalPages) notFound();
  const safeCurrentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const start = (safeCurrentPage - 1) * PER_PAGE;

  const visibleTools = filteredTools.slice(start, start + PER_PAGE);

  function createPageHref(page: number) {
    return getPageHref("/tools", page, {
      category: !isAll ? selectedCategory : undefined,
      search: searchQuery || undefined,
    });
  }

  function createCategoryHref(category: string) {
    return getPageHref("/tools", 1, {
      category: category.toLowerCase() !== "all" ? category : undefined,
      search: searchQuery || undefined,
    });
  }

  const heroTitle = (
    <>
      {isAll ? (
        <>
          Build smarter with{" "}
          <span className="text-amber-light">practical tools</span>
        </>
      ) : (
        <>
          {selectedCategory.toLowerCase() === "checklist" ? "Blockchain " : ""}
          <span className="text-amber-light">
            {selectedCategory.toLowerCase() === "checklist"
              ? "checklists"
              : `${selectedCategory} tools`}
          </span>
        </>
      )}
      {safeCurrentPage > 1 && ` — Page ${safeCurrentPage} of ${totalPages}`}
    </>
  );

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Tools" }]}
          pill="Blockchain Utility Hub"
          title={heroTitle}
          lead={categoryDescription}
          stats={[
            {
              value: String(allTools.length),
              label: "Practical tools available now",
            },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#tools-grid"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Explore Tools
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Request a Custom Tool
            </Link>
          </div>

          <ul className="mt-8 grid max-w-4xl gap-3 sm:grid-cols-3">
            {heroFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <li
                  key={feature.title}
                  className="flex gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.05] p-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-light/10 text-amber-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">
                      {feature.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">
                      {feature.description}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </HubHero>

        {!isAll && (
          <section
            aria-labelledby="using-tools-h"
            className="border-b border-slate-200 bg-white py-14 lg:py-20"
          >
            <div className="site-container px-6">
              <h2 id="using-tools-h" className={HUB_H2_CLASS}>
                Using blockchain {selectedCategory.toLowerCase()} tools
              </h2>
              <div className="mt-6 grid gap-6 text-sm leading-7 text-text-secondary md:grid-cols-2">
                <p>
                  Start by identifying the question the tool should help answer,
                  then provide inputs that reflect your product, network, users,
                  and operating assumptions. Review the definitions and scope of
                  each input before relying on an output. If an estimate or
                  checklist highlights a gap, record the assumption and confirm
                  it with the person responsible for that area.
                </p>
                <p>
                  Tool outputs are planning aids, not guarantees, audits, or
                  legal, financial, and security advice. Network fees, protocol
                  behavior, and regulatory requirements can change. Verify
                  important results against primary sources and project
                  evidence, and involve qualified specialists before making
                  production or compliance decisions.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Search, filters and library */}
        <section
          id="tools-grid"
          aria-labelledby="tools-library-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5 md:p-6">
              <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
                <form action="/tools" role="search" className="relative">
                  {!isAll && (
                    <input
                      type="hidden"
                      name="category"
                      value={slugifyCategory(selectedCategory)}
                    />
                  )}

                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />

                  <input
                    type="search"
                    name="search"
                    defaultValue={searchQuery}
                    placeholder="Search tools by topic, checklist, calculator, audit..."
                    aria-label="Search tools"
                    className="min-h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-text-primary outline-none transition-colors placeholder:text-slate-400 focus:border-amber-base focus:ring-2 focus:ring-amber-base/20"
                  />
                </form>

                {(searchQuery || !isAll) && (
                  <Link
                    href="/tools"
                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 bg-white px-5 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                  >
                    Clear filters
                  </Link>
                )}
              </div>

              <nav aria-label="Tool categories" className="mt-5">
                <ul className="flex flex-wrap gap-2">
                  {["All", ...categories].map((category) => {
                    const isActive =
                      selectedCategory.toLowerCase() === category.toLowerCase();

                    return (
                      <li key={category}>
                        <Link
                          href={createCategoryHref(category)}
                          aria-current={isActive ? "page" : undefined}
                          className={`inline-flex rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                            isActive
                              ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                              : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700"
                          }`}
                        >
                          {category}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            <div className="mt-12 flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <h2 id="tools-library-h" className={HUB_H2_CLASS}>
                {isAll
                  ? "Explore All Blockchain Tools"
                  : `${selectedCategory} Tools`}
              </h2>
              <p className="text-sm text-text-secondary">
                Showing {visibleTools.length} of {filteredTools.length} matching
                tools.
              </p>
            </div>

            {visibleTools.length > 0 ? (
              <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {visibleTools.map((item, index: number) => (
                  <li key={item.slug}>
                    <ToolCard item={item} index={start + index} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm md:p-16">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                  <Wrench className="h-6 w-6" aria-hidden="true" />
                </span>

                <h3 className="mt-6 text-xl font-bold text-text-primary">
                  No tools found
                </h3>

                <p className={`${HUB_INTRO_CLASS} mx-auto max-w-xl text-sm`}>
                  Try another search phrase or select a different tool category.
                </p>

                <Link
                  href="/tools"
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
                >
                  View All Tools
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Tool pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {safeCurrentPage > 1 ? (
                  <Link
                    href={createPageHref(safeCurrentPage - 1)}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </Link>
                ) : (
                  <span className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300">
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </span>
                )}

                {getPageWindow(safeCurrentPage, totalPages).map(
                  (pageNumber) => {
                    const isActive = pageNumber === safeCurrentPage;

                    return (
                      <Link
                        key={pageNumber}
                        href={createPageHref(pageNumber)}
                        aria-current={isActive ? "page" : undefined}
                        className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition-colors ${
                          isActive
                            ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                            : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700"
                        }`}
                      >
                        {pageNumber}
                      </Link>
                    );
                  },
                )}

                {safeCurrentPage < totalPages ? (
                  <Link
                    href={createPageHref(safeCurrentPage + 1)}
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

        <section className="border-t border-slate-200 bg-white py-14 lg:py-20">
          <div className="site-container px-6">
            {safeCurrentPage === 1 && (
              <KeywordSupplement
                path="/tools"
                schema
                className="mx-auto mb-12 max-w-5xl"
              />
            )}
            <HubCTA />
          </div>
        </section>
      </main>

      <SectionIndex type="tools" noun="tools" />
      <Footer />
      <BackToTop />
    </div>
  );
}
