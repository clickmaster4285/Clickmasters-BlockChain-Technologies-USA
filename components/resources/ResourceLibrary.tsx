"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Clock,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import HubHero, { HUB_H2_CLASS } from "@/components/hub/HubHero";

type ResourceItem = {
  id?: number | string;
  slug: string;
  title: string;
  excerpt?: string;
  category?: string;
  badge?: string;
  image?: string;
  author?: string;
  date?: string;
  readTime?: string;
  format?: string;
  featured?: boolean;
  popular?: boolean;
  tags?: string[];
};

type ResourceLibraryProps = {
  resources?: ResourceItem[];
  categories?: string[];
  initialSearch?: string;
  initialCategory?: string;
  resourcesPerPage?: number;
};

type SortOption = "latest" | "oldest" | "title-ascending" | "title-descending";

const sortOptions: Array<{
  label: string;
  value: SortOption;
}> = [
  { label: "Latest", value: "latest" },
  { label: "Oldest", value: "oldest" },
  { label: "Title A-Z", value: "title-ascending" },
  { label: "Title Z-A", value: "title-descending" },
];

function normalizeValue(value?: string) {
  return value?.trim().toLowerCase() || "";
}

function getResourceTimestamp(date?: string) {
  if (!date) return 0;

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return 0;
  }

  return parsedDate.getTime();
}

function getVisiblePageNumbers(currentPage: number, totalPages: number) {
  const pageNumbers: Array<number | "ellipsis"> = [];

  if (totalPages <= 5) {
    for (let page = 1; page <= totalPages; page += 1) {
      pageNumbers.push(page);
    }

    return pageNumbers;
  }

  pageNumbers.push(1);

  if (currentPage > 3) {
    pageNumbers.push("ellipsis");
  }

  const startPage = Math.max(2, currentPage - 1);
  const endPage = Math.min(totalPages - 1, currentPage + 1);

  for (let page = startPage; page <= endPage; page += 1) {
    pageNumbers.push(page);
  }

  if (currentPage < totalPages - 2) {
    pageNumbers.push("ellipsis");
  }

  pageNumbers.push(totalPages);

  return pageNumbers;
}

export default function ResourceLibrary({
  resources = [],
  categories = [],
  initialSearch = "",
  initialCategory = "",
  resourcesPerPage = 9,
}: ResourceLibraryProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearch);

  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory || "All",
  );

  const [sortBy, setSortBy] = useState<SortOption>("latest");

  const [currentPage, setCurrentPage] = useState(1);

  const availableCategories = useMemo(() => {
    if (categories.length > 0) {
      return Array.from(
        new Set(categories.map((category) => category.trim()).filter(Boolean)),
      );
    }

    return Array.from(
      new Set(
        resources
          .map((resource) => resource.category?.trim())
          .filter((category): category is string => Boolean(category)),
      ),
    );
  }, [categories, resources]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();

    resources.forEach((resource) => {
      const category = resource.category?.trim() || "Resources";

      counts.set(category, (counts.get(category) || 0) + 1);
    });

    return counts;
  }, [resources]);

  const filteredResources = useMemo(() => {
    const normalizedSearch = normalizeValue(searchQuery);
    const normalizedCategory = normalizeValue(selectedCategory);

    const filtered = resources.filter((resource) => {
      const matchesCategory =
        selectedCategory === "All" ||
        normalizeValue(resource.category) === normalizedCategory;

      if (!matchesCategory) return false;
      if (!normalizedSearch) return true;

      const searchableContent = [
        resource.title,
        resource.excerpt,
        resource.category,
        resource.author,
        resource.format,
        ...(resource.tags || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableContent.includes(normalizedSearch);
    });

    return [...filtered].sort((first, second) => {
      if (sortBy === "oldest") {
        return (
          getResourceTimestamp(first.date) - getResourceTimestamp(second.date)
        );
      }

      if (sortBy === "title-ascending") {
        return first.title.localeCompare(second.title);
      }

      if (sortBy === "title-descending") {
        return second.title.localeCompare(first.title);
      }

      return (
        getResourceTimestamp(second.date) - getResourceTimestamp(first.date)
      );
    });
  }, [resources, searchQuery, selectedCategory, sortBy]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredResources.length / resourcesPerPage),
  );

  const paginatedResources = useMemo(() => {
    const startIndex = (currentPage - 1) * resourcesPerPage;

    return filteredResources.slice(startIndex, startIndex + resourcesPerPage);
  }, [currentPage, filteredResources, resourcesPerPage]);

  const visiblePageNumbers = getVisiblePageNumbers(currentPage, totalPages);

  const startResult =
    filteredResources.length === 0
      ? 0
      : (currentPage - 1) * resourcesPerPage + 1;

  const endResult = Math.min(
    currentPage * resourcesPerPage,
    filteredResources.length,
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, sortBy]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  function clearFilters() {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortBy("latest");
    setCurrentPage(1);
  }

  function scrollToLibraryTop() {
    const libraryElement = document.getElementById("resource-library");

    if (!libraryElement) return;

    const top =
      libraryElement.getBoundingClientRect().top + window.scrollY - 110;

    window.scrollTo({
      top,
      behavior: "smooth",
    });
  }

  function changePage(page: number) {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    scrollToLibraryTop();
  }

  return (
    <>
      <HubHero
        breadcrumbs={[{ label: "Resources" }]}
        pill="Resource Articles"
        title={
          selectedCategory === "All"
            ? "Guides, checklists, and playbooks"
            : `${selectedCategory} blockchain resources`
        }
        lead={
          <p>
            Browse practical blockchain resources written like focused articles,
            with clear takeaways and direct next steps.
          </p>
        }
        stats={[{ value: `${resources.length}`, label: "Total resources" }]}
      />

      <section
        id="resource-library"
        aria-labelledby="resource-library-h"
        className="scroll-mt-28 py-14 lg:py-20"
      >
        <div className="site-container px-6">
          {selectedCategory !== "All" && (
            <section className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-xl font-bold text-text-primary">
                Using these {selectedCategory.toLowerCase()} resources
              </h2>
              <div className="mt-3 grid gap-4 text-sm leading-7 text-text-secondary md:grid-cols-2">
                <p>
                  Start with the resource that matches your current decision:
                  defining a use case, comparing an architecture, planning
                  delivery, or preparing a review. Check each item&apos;s scope
                  and intended audience, then adapt its questions and
                  recommendations to your product, users, and technical
                  constraints.
                </p>
                <p>
                  Treat examples and planning material as starting points, not
                  guarantees or legal, financial, or security advice. Verify
                  changing protocol details against primary documentation, and
                  validate assumptions with the people responsible for
                  implementation, operations, and compliance before acting.
                </p>
              </div>
            </section>
          )}

          <div className="mb-5 grid gap-3 lg:grid-cols-[minmax(0,1fr)_210px]">
            <label className="group relative min-w-0">
              <span className="sr-only">Search resources</span>

              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-amber-700"
              />

              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search by topic, title, or keyword..."
                aria-label="Search resources"
                className="h-12 w-full rounded-full border border-slate-200 bg-white pl-11 pr-12 text-sm text-text-primary shadow-sm outline-none transition-colors placeholder:text-slate-400 focus:border-amber-base/60 focus:ring-2 focus:ring-amber-base/20"
              />

              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-text-primary"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </label>

            <label className="relative">
              <span className="sr-only">Sort resources</span>

              <SlidersHorizontal
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-amber-700"
              />

              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                aria-label="Sort resources"
                className="h-12 w-full appearance-none rounded-full border border-slate-200 bg-white pl-11 pr-11 text-sm font-semibold text-text-primary shadow-sm outline-none transition-colors focus:border-amber-base/60 focus:ring-2 focus:ring-amber-base/20"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>

              <ChevronDown
                aria-hidden="true"
                className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              />
            </label>
          </div>

          <div
            className="mb-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter by category"
          >
            {["All", ...availableCategories].map((category) => {
              const isActive = selectedCategory === category;
              const count =
                category === "All"
                  ? resources.length
                  : categoryCounts.get(category) || 0;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                      : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>

          <div className="mb-6 flex flex-col gap-3 border-y border-slate-200 py-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="resource-library-h" className={HUB_H2_CLASS}>
              Resource library
            </h2>

            <div className="flex flex-wrap items-center gap-3">
              <p className="text-sm text-text-secondary" aria-live="polite">
                Showing {startResult}-{endResult} of {filteredResources.length}{" "}
                resources
              </p>

              {(searchQuery ||
                selectedCategory !== "All" ||
                sortBy !== "latest") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
                >
                  Clear filters
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {paginatedResources.length > 0 ? (
            <>
              <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {paginatedResources.map((resource) => (
                  <li key={resource.id || resource.slug}>
                    <HubResourceCard item={resource} />
                  </li>
                ))}
              </ul>

              {totalPages > 1 && (
                <nav
                  aria-label="Resource pages"
                  className="mt-12 flex flex-wrap items-center justify-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => changePage(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:border-slate-200"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    Previous
                  </button>

                  {visiblePageNumbers.map((page, index) => {
                    if (page === "ellipsis") {
                      return (
                        <span
                          key={`ellipsis-${index}`}
                          className="grid h-10 w-8 place-items-center text-sm font-bold text-slate-400"
                        >
                          ...
                        </span>
                      );
                    }

                    const isCurrent = page === currentPage;

                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => changePage(page)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition-colors ${
                          isCurrent
                            ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                            : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => changePage(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-base px-4 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                  >
                    Next
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </nav>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                <Search className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-text-primary">
                No resources found
              </h3>

              <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-text-secondary">
                Try a broader keyword or reset the filters to view the complete
                resource library.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                Reset Filters
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/** Light hub-style card used only on the /resources index. */
function HubResourceCard({ item }: { item: ResourceItem }) {
  const formattedDate = formatResourceDate(item.date);

  return (
    <Link
      href={`/resources/${item.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md"
    >
      <span className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
        {item.badge || item.category || "Resource"}
      </span>
      <h3 className="mt-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {item.title}
      </h3>
      {item.excerpt && (
        <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
          {item.excerpt}
        </p>
      )}
      <span className="mt-5 flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
          Read
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </span>
        {(item.readTime || formattedDate) && (
          <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {[item.readTime, formattedDate].filter(Boolean).join(" · ")}
          </span>
        )}
      </span>
    </Link>
  );
}

function formatResourceDate(date?: string) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(parsedDate);
}
