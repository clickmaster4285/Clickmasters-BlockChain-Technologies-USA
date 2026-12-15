import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  FileCheck2,
  FileText,
  Layers3,
  Search,
  WandSparkles,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import TemplateCard from "@/components/templates/TemplateCard";
import HubHero, {
  HUB_H2_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
  HubCTA,
} from "@/components/hub/HubHero";
import {
  getPageHref,
  resolveListingCategory,
  slugifyCategory,
  withPageContext,
} from "@/lib/pagination";

import {
  getFeaturedTemplates,
  getTemplateCards,
  getTemplateCategories,
} from "@/lib/templates";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";

const PER_PAGE = LISTING_PAGE_SIZE.templates;

const PAGER_BUTTON_CLASS =
  "inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700";
const PAGER_BUTTON_DISABLED_CLASS =
  "inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300";

const heroBenefits = [
  {
    icon: FileCheck2,
    title: "Ready to use",
    description: "Start with a clear professional structure.",
  },
  {
    icon: Layers3,
    title: "Fully structured",
    description: "Every essential section is already organized.",
  },
  {
    icon: WandSparkles,
    title: "Easy to customize",
    description: "Adapt each template to your project requirements.",
  },
];

type TemplatesPageProps = {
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
    return "Use practical templates for blockchain planning, project documentation, technical architecture, security, tokenomics, proposals, and enterprise delivery.";
  }
  if (category.toLowerCase() === "faq") {
    return "Browse blockchain FAQ templates for clear, consistent answers about project planning, security, compliance, and delivery.";
  }
  return `Explore ${category.toLowerCase()} templates for blockchain teams, with structures for planning, documentation, and implementation.`;
}

export async function generateMetadata({ searchParams }: TemplatesPageProps) {
  const resolvedSearchParams = await searchParams;
  const categories = getTemplateCategories();
  const selectedCategory = resolveListingCategory(
    categories,
    resolvedSearchParams?.category,
  );
  const searchQuery = resolvedSearchParams?.search?.trim() || "";
  const normalizedSearch = searchQuery.toLowerCase();
  const filteredCount = getTemplateCards().filter((item) => {
    const matchesCategory =
      selectedCategory.toLowerCase() === "all" ||
      item.category?.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.excerpt?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch) ||
      item.format?.toLowerCase().includes(normalizedSearch) ||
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
      ? "Blockchain Templates"
      : `Blockchain ${selectedCategory} Templates`,
    getCategoryDescription(selectedCategory),
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/templates", currentPage, {
      category: selectedCategory,
      search: searchQuery,
    }),
  });
}

export default async function TemplatesPage({
  searchParams,
}: TemplatesPageProps) {
  const resolvedSearchParams = await searchParams;

  const requestedPage = Math.max(Number(resolvedSearchParams?.page || 1), 1);

  const searchQuery = resolvedSearchParams?.search?.trim() || "";

  const allTemplates = getTemplateCards();
  const categories = getTemplateCategories();
  const selectedCategory = resolveListingCategory(
    categories,
    resolvedSearchParams?.category,
  );
  const categoryDescription = getCategoryDescription(selectedCategory);
  const featuredTemplates = getFeaturedTemplates(3);

  const normalizedSearch = searchQuery.toLowerCase();

  const filteredTemplates = allTemplates.filter((item) => {
    const matchesCategory =
      selectedCategory.toLowerCase() === "all" ||
      item.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.excerpt?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch) ||
      item.format?.toLowerCase().includes(normalizedSearch) ||
      item.tags?.some((tag) =>
        String(tag).toLowerCase().includes(normalizedSearch),
      );

    return matchesCategory && matchesSearch;
  });

  const totalPages = Math.max(
    Math.ceil(filteredTemplates.length / PER_PAGE),
    1,
  );

  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (requestedPage > totalPages) notFound();
  const safeCurrentPage = Math.min(requestedPage, totalPages);

  const start = (safeCurrentPage - 1) * PER_PAGE;

  const visibleTemplates = filteredTemplates.slice(start, start + PER_PAGE);

  function createPageHref(page: number) {
    return getPageHref("/templates", page, {
      category:
        selectedCategory.toLowerCase() !== "all" ? selectedCategory : undefined,
      search: searchQuery || undefined,
    });
  }

  function createCategoryHref(category: string) {
    return getPageHref("/templates", 1, {
      category: category.toLowerCase() !== "all" ? category : undefined,
      search: searchQuery || undefined,
    });
  }

  const isAllCategory = selectedCategory.toLowerCase() === "all";

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Templates" }]}
          pill="Blockchain Template Library"
          title={
            <>
              {isAllCategory ? (
                <>
                  Plan faster with{" "}
                  <span className="text-amber-light">
                    professional templates
                  </span>
                </>
              ) : (
                <>
                  {selectedCategory.toLowerCase() === "faq"
                    ? "Blockchain "
                    : ""}
                  <span className="text-amber-light">
                    {selectedCategory.toLowerCase() === "faq"
                      ? "FAQ templates"
                      : `${selectedCategory} templates`}
                  </span>
                </>
              )}
              {safeCurrentPage > 1 &&
                ` — Page ${safeCurrentPage} of ${totalPages}`}
            </>
          }
          lead={<p>{categoryDescription}</p>}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#template-library"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Explore Templates
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Request Custom Template
            </Link>
          </div>

          <ul className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {heroBenefits.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <li
                  key={benefit.title}
                  className="flex gap-3 rounded-2xl border border-white/[0.1] bg-white/[0.05] p-4"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-light/10 text-amber-light">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-white">
                      {benefit.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-slate-400">
                      {benefit.description}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </HubHero>

        {!isAllCategory && (
          <section
            aria-labelledby="working-with-h"
            className="border-b border-slate-200 bg-white py-14 lg:py-20"
          >
            <div className="site-container px-6">
              <h2 id="working-with-h" className={HUB_H2_CLASS}>
                Working with {selectedCategory.toLowerCase()} templates
              </h2>
              <div className="mt-6 grid gap-5 text-sm leading-7 text-text-secondary md:grid-cols-2">
                <p>
                  Use a template to organize a first draft, expose missing
                  decisions, and make reviews easier to follow. Before adapting
                  one, identify who will read or approve it, what decision it
                  must support, and which details are specific to your project.
                  Replace example values, remove sections that do not apply, and
                  confirm that requirements and responsibilities are current.
                </p>
                <p>
                  Templates are starting structures rather than legal,
                  financial, or security advice. Validate technical statements
                  against current protocol documentation and have qualified
                  reviewers check regulated, contractual, or security-sensitive
                  material. A useful final document should make assumptions,
                  owners, open questions, and next actions explicit.
                </p>
                <p>
                  For FAQ material, answer the question directly, define
                  technical terms, and distinguish confirmed facts from
                  estimates or choices that depend on the project.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* ───────── TEMPLATE FINDER ───────── */}
        <section
          id="template-library"
          aria-labelledby="finder-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-8">
              <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                <div>
                  <p className={HUB_KICKER_CLASS}>Template Finder</p>
                  <h2 id="finder-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                    Find the right project structure
                  </h2>
                </div>
                <p className="text-sm text-text-secondary">
                  {filteredTemplates.length} matching templates
                </p>
              </div>

              <form
                action="/templates"
                method="GET"
                className="flex flex-col gap-3 md:flex-row"
              >
                {!isAllCategory && (
                  <input
                    type="hidden"
                    name="category"
                    value={slugifyCategory(selectedCategory)}
                  />
                )}

                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    name="search"
                    defaultValue={searchQuery}
                    placeholder="Search planning, tokenomics, security templates..."
                    aria-label="Search templates"
                    className="h-12 w-full rounded-full border border-slate-200 bg-white pl-12 pr-5 text-sm text-text-primary outline-none transition-colors placeholder:text-slate-400 focus:border-amber-base focus:ring-2 focus:ring-amber-base/20"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0a1020] px-7 text-sm font-semibold text-amber-light transition-colors hover:bg-[#141c33]"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Search
                </button>

                {(searchQuery || !isAllCategory) && (
                  <Link
                    href="/templates"
                    className="inline-flex h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                  >
                    Clear
                  </Link>
                )}
              </form>

              <nav aria-label="Template categories" className="mt-6">
                <ul className="flex flex-wrap gap-2">
                  {["All", ...categories].map((category) => {
                    const isActive =
                      selectedCategory.toLowerCase() === category.toLowerCase();

                    return (
                      <li key={category}>
                        <Link
                          href={createCategoryHref(category)}
                          aria-current={isActive ? "page" : undefined}
                          className={`inline-flex h-9 items-center rounded-full border px-4 text-sm font-semibold transition-colors ${
                            isActive
                              ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                              : "border-slate-200 bg-white text-text-secondary hover:border-amber-base/50 hover:text-amber-700"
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
          </div>
        </section>

        {/* ───────── LIBRARY ───────── */}
        <section
          aria-labelledby="library-h"
          className="border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className={HUB_KICKER_CLASS}>Template Library</p>
                <h2 id="library-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                  {isAllCategory
                    ? "Explore All Templates"
                    : `${selectedCategory} Templates`}
                </h2>
              </div>
              <p className="text-sm text-text-secondary">
                Showing {visibleTemplates.length} of {filteredTemplates.length}{" "}
                matching templates.
              </p>
            </div>

            {visibleTemplates.length > 0 ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {visibleTemplates.map((item, index: number) => (
                  <TemplateCard
                    key={item.slug}
                    item={item}
                    index={start + index}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#fafafa] p-10 text-center md:p-16">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                  <FileText className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-text-primary">
                  No templates found
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-text-secondary">
                  Try another search phrase or choose a different template
                  category.
                </p>
                <Link
                  href="/templates"
                  className="mt-6 inline-flex rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
                >
                  View All Templates
                </Link>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Template pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {safeCurrentPage > 1 ? (
                  <Link
                    href={createPageHref(safeCurrentPage - 1)}
                    className={PAGER_BUTTON_CLASS}
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </Link>
                ) : (
                  <span className={PAGER_BUTTON_DISABLED_CLASS}>
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    Back
                  </span>
                )}

                {Array.from({
                  length: Math.min(3, totalPages),
                }).map((_, index) => {
                  const paginationStart =
                    safeCurrentPage >= totalPages - 1
                      ? Math.max(totalPages - 2, 1)
                      : safeCurrentPage;

                  const pageNumber = paginationStart + index;

                  if (pageNumber > totalPages) {
                    return null;
                  }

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
                })}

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

        {/* ───────── KEYWORDS + CTA ───────── */}
        <section className="border-t border-slate-200 py-14 lg:py-20">
          <div className="site-container px-6">
            <KeywordSupplement
              path="/templates"
              schema
              className="mx-auto max-w-5xl"
            />
            <HubCTA className="mt-12" />
          </div>
        </section>
      </main>

      <SectionIndex type="templates" noun="templates" />
      <Footer />
      <BackToTop />
    </div>
  );
}
