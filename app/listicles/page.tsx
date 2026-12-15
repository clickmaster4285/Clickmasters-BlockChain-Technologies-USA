import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import ListicleCard from "@/components/listicles/ListicleCard";
import { getListicleCards } from "@/lib/listicles";
import { getPageHref, withPageContext } from "@/lib/pagination";
import HubHero, {
  HubCTA,
  HUB_H2_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

const PER_PAGE = LISTING_PAGE_SIZE.listicles;

type ListiclesPageProps = {
  searchParams?: Promise<{ page?: string }>;
};

function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

export async function generateMetadata({ searchParams }: ListiclesPageProps) {
  const resolvedSearchParams = await searchParams;
  const allLists = getListicleCards();
  const totalPages = Math.max(Math.ceil(allLists.length / PER_PAGE), 1);
  const currentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain Lists",
    "Explore curated blockchain rankings, useful tools, practical recommendations, and Web3 ideas for founders, developers, and enterprise teams.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/listicles", currentPage),
  });
}

export default async function ListiclesPage({
  searchParams,
}: ListiclesPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = Math.max(Number(resolvedSearchParams?.page || 1), 1);

  const allLists = getListicleCards();
  const totalPages = Math.max(Math.ceil(allLists.length / PER_PAGE), 1);
  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (currentPage > totalPages) notFound();
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const start = (safeCurrentPage - 1) * PER_PAGE;
  const lists = allLists.slice(start, start + PER_PAGE);

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Lists" }]}
          pill="Curated Web3 Lists"
          title={
            <>
              Smart Lists for Better Blockchain Decisions
              {safeCurrentPage > 1 &&
                ` — Page ${safeCurrentPage} of ${totalPages}`}
            </>
          }
          lead={
            <p>
              Explore curated rankings, expert picks, useful tools, practical
              recommendations, and Web3 ideas selected for founders, developers,
              and enterprise teams.
            </p>
          }
          stats={[
            { value: `${allLists.length}`, label: "Curated Lists" },
            { value: "Expert", label: "Recommendations" },
            { value: "2026", label: "Updated Picks" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#listicles"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Browse Lists
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Ask an Expert
            </Link>
          </div>
        </HubHero>

        {/* ───────── LIBRARY ───────── */}
        <section
          id="listicles"
          aria-labelledby="listicles-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className={HUB_KICKER_CLASS}>Listicle Library</p>
                <h2 id="listicles-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                  Latest Curated Lists
                </h2>
              </div>
              <p className="max-w-xl text-sm text-text-secondary">
                Showing {lists.length} of {allLists.length} curated guides. Open
                any card to explore the full list.
              </p>
            </div>

            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {lists.map((item, index: number) => (
                <li key={item.slug}>
                  <ListicleCard item={item} index={start + index} />
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <nav
                aria-label="List pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {safeCurrentPage > 1 ? (
                  <Link
                    href={getPageHref("/listicles", safeCurrentPage - 1)}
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

                {Array.from({ length: Math.min(3, totalPages) }).map((_, i) => {
                  const startPage =
                    safeCurrentPage >= totalPages - 1
                      ? Math.max(totalPages - 2, 1)
                      : safeCurrentPage;

                  const pageNumber = startPage + i;
                  const isActive = pageNumber === safeCurrentPage;

                  if (pageNumber > totalPages) return null;

                  return (
                    <Link
                      key={pageNumber}
                      href={getPageHref("/listicles", pageNumber)}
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
                    href={getPageHref("/listicles", safeCurrentPage + 1)}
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
            <KeywordSupplement
              path="/listicles"
              schema
              className="mx-auto max-w-5xl"
            />
            <HubCTA className="mt-12" />
          </div>
        </section>
      </main>

      <SectionIndex type="listicles" noun="lists and explainers" />
      <Footer />
      <BackToTop />
    </div>
  );
}
