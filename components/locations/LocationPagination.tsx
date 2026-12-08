// components/locations/LocationPagination.tsx

import Link from "next/link";
import { getPageHref } from "@/lib/pagination";

import { ChevronLeft, ChevronRight, MoreHorizontal } from "lucide-react";

/* =========================================================
   Types
========================================================= */

type LocationPaginationProps = {
  currentPage: number;
  totalPages: number;
};

/* =========================================================
   Helpers
========================================================= */

function getVisiblePages(
  currentPage: number,
  totalPages: number,
): Array<number | "ellipsis"> {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 4) {
    return [1, 2, 3, 4, 5, "ellipsis", totalPages];
  }

  if (currentPage >= totalPages - 3) {
    return [
      1,
      "ellipsis",
      totalPages - 4,
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
}

function createPageHref(page: number): string {
  return getPageHref("/locations", page);
}

/* =========================================================
   Component
========================================================= */

export default function LocationPagination({
  currentPage,
  totalPages,
}: LocationPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const visiblePages = getVisiblePages(currentPage, totalPages);

  return (
    <nav
      aria-label="Locations pagination"
      className="mt-12 flex flex-col items-center gap-4"
    >
      <p className="text-sm text-text-secondary">
        Page <span className="font-bold text-text-primary">{currentPage}</span>{" "}
        of <span className="font-bold text-text-primary">{totalPages}</span>
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        {currentPage > 1 ? (
          <Link
            href={createPageHref(currentPage - 1)}
            aria-label="Go to previous page"
            className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Previous</span>
          </span>
        )}

        {visiblePages.map((page, index) => {
          if (page === "ellipsis") {
            return (
              <span
                key={`ellipsis-${index}`}
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center text-slate-400"
              >
                <MoreHorizontal className="h-5 w-5" />
              </span>
            );
          }

          const isActive = page === currentPage;

          return (
            <Link
              key={page}
              href={createPageHref(page)}
              aria-label={`Go to page ${page}`}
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

        {currentPage < totalPages ? (
          <Link
            href={createPageHref(currentPage + 1)}
            aria-label="Go to next page"
            className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-base px-4 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        ) : (
          <span
            aria-disabled="true"
            className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full bg-slate-200 px-4 text-sm font-semibold text-slate-400"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </span>
        )}
      </div>
    </nav>
  );
}
