import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import HowToCard from "@/components/howto/HowToCard";
import HubHero, {
  HubCTA,
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import { getHowToCards } from "@/lib/howto";
import { getPageHref, withPageContext } from "@/lib/pagination";
import Link from "next/link";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

const PER_PAGE = LISTING_PAGE_SIZE.howto;

type HowToPageProps = {
  searchParams: Promise<{ page?: string }>;
};

function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

export async function generateMetadata({ searchParams }: HowToPageProps) {
  const { page } = await searchParams;
  const guides = getHowToCards();
  const totalPages = Math.max(Math.ceil(guides.length / PER_PAGE), 1);
  const currentPage = Math.min(getRequestedPage(page), totalPages);
  const metadata = withPageContext(
    "Blockchain How-To Guides",
    "Production-ready blockchain implementation guides for founders, developers, and enterprises.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/howto", currentPage),
  });
}

export default async function HowToPage({ searchParams }: HowToPageProps) {
  const { page } = await searchParams;

  const currentPage = Number(page || 1);

  const allGuides = getHowToCards();

  const totalPages = Math.ceil(allGuides.length / PER_PAGE);

  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (currentPage > totalPages) notFound();

  const start = (currentPage - 1) * PER_PAGE;

  const guides = allGuides.slice(start, start + PER_PAGE);

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "How-To Guides" }]}
          pill="How-To Guides"
          title={
            <>
              Learn Blockchain Step by Step
              {currentPage > 1 && ` — Page ${currentPage} of ${totalPages}`}
            </>
          }
          lead={
            <p>
              Production-ready implementation guides for founders, developers
              and enterprises.
            </p>
          }
          stats={[
            { value: `${allGuides.length}`, label: "Guides" },
            { value: "100%", label: "Practical" },
            { value: "2026", label: "Updated" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Book Free Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="#guides"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Browse Guides
            </a>
          </div>
        </HubHero>

        {/* ───────── GUIDES ───────── */}
        <section
          id="guides"
          aria-labelledby="guides-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="guides-h" className={HUB_H2_CLASS}>
              Implementation guides
            </h2>
            <p className={HUB_INTRO_CLASS}>
              Step-by-step blockchain tutorials for founders, developers, and
              enterprise teams.
            </p>

            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {guides.map((guide, index) => (
                <li key={guide.slug}>
                  <HowToCard item={guide} index={start + index} />
                </li>
              ))}
            </ul>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="How-to guide pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {currentPage > 1 ? (
                  <Link
                    href={getPageHref("/howto", currentPage - 1)}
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
                    currentPage >= totalPages - 1
                      ? Math.max(totalPages - 2, 1)
                      : currentPage;

                  const pageNumber = startPage + i;
                  const isActive = pageNumber === currentPage;

                  if (pageNumber > totalPages) return null;

                  return (
                    <Link
                      key={pageNumber}
                      href={getPageHref("/howto", pageNumber)}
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

                {currentPage < totalPages ? (
                  <Link
                    href={getPageHref("/howto", currentPage + 1)}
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
              path="/howto"
              schema
              className="mx-auto max-w-5xl"
            />
            <HubCTA className="mt-12" />
          </div>
        </section>
      </main>

      <SectionIndex type="howto" noun="how-to guides" />
      <Footer />
      <BackToTop />
    </div>
  );
}
