import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import NewsCard from "@/components/news/NewsCard";
import HubHero, {
  HubCTA,
  HUB_H2_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
} from "@/components/hub/HubHero";
import { getNewsCards } from "@/lib/news";
import { getPageHref, withPageContext } from "@/lib/pagination";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

const PER_PAGE = LISTING_PAGE_SIZE.news;

type NewsPageProps = {
  searchParams?: Promise<{ page?: string }>;
};

function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

export async function generateMetadata({ searchParams }: NewsPageProps) {
  const resolvedSearchParams = await searchParams;
  const allNews = getNewsCards();
  const totalPages = Math.max(Math.ceil(allNews.length / PER_PAGE), 1);
  const currentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain News",
    "Follow blockchain updates, Web3 infrastructure, enterprise adoption, crypto regulation, and market-moving technical developments.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/news", currentPage),
  });
}

export default async function NewsPage({ searchParams }: NewsPageProps) {
  const resolvedSearchParams = await searchParams;
  const currentPage = Math.max(Number(resolvedSearchParams?.page || 1), 1);

  const allNews = getNewsCards();
  const totalPages = Math.max(Math.ceil(allNews.length / PER_PAGE), 1);
  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (currentPage > totalPages) notFound();
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const featuredNews = allNews.slice(0, 2);

  const start = (safeCurrentPage - 1) * PER_PAGE;
  const newsItems = allNews.slice(start, start + PER_PAGE);

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "News" }]}
          pill="Blockchain News"
          title={
            <>
              Latest Blockchain, Web3 & Crypto News
              {safeCurrentPage > 1 &&
                ` — Page ${safeCurrentPage} of ${totalPages}`}
            </>
          }
          lead={
            <p>
              Follow the latest blockchain updates, Web3 infrastructure news,
              enterprise adoption, crypto regulation, and market-moving
              technical developments.
            </p>
          }
          stats={[
            { value: `${allNews.length}`, label: "News Articles" },
            { value: "Live", label: "Industry Updates" },
            { value: "Expert", label: "Analysis" },
          ]}
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href="#latest-news"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
            >
              Latest News
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-semibold text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
            >
              Talk to an Expert
            </Link>
          </div>
        </HubHero>

        {featuredNews.length > 0 && (
          <section aria-labelledby="top-stories-h" className="py-14 lg:py-20">
            <div className="site-container px-6">
              <p className={HUB_KICKER_CLASS}>Featured News</p>
              <h2 id="top-stories-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                Top Stories
              </h2>
              <ul className="mt-8 grid gap-5 lg:grid-cols-2">
                {featuredNews.map((item, index: number) => (
                  <li key={item.slug}>
                    <NewsCard item={item} index={index} featured />
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <section
          id="latest-news"
          aria-labelledby="latest-news-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className={HUB_KICKER_CLASS}>News Library</p>
                <h2 id="latest-news-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                  Latest Articles
                </h2>
              </div>
              <p className="max-w-xl text-sm leading-6 text-text-secondary">
                Showing {newsItems.length} of {allNews.length} updates. Open any
                story to read the full analysis.
              </p>
            </div>

            <ul className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {newsItems.map((item, index: number) => (
                <li key={item.slug}>
                  <NewsCard item={item} index={start + index} />
                </li>
              ))}
            </ul>

            {totalPages > 1 && (
              <nav
                aria-label="News pages"
                className="mt-12 flex flex-wrap items-center justify-center gap-2"
              >
                {safeCurrentPage > 1 ? (
                  <Link
                    href={getPageHref("/news", safeCurrentPage - 1)}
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
                      href={getPageHref("/news", pageNumber)}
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
                    href={getPageHref("/news", safeCurrentPage + 1)}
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

        <section className="border-t border-slate-200 py-14 lg:py-20">
          <div className="site-container px-6">
            {currentPage === 1 && (
              <KeywordSupplement
                path="/news"
                schema
                className="mx-auto mb-12 max-w-5xl"
              />
            )}
            <HubCTA />
          </div>
        </section>
      </main>

      <SectionIndex type="news" noun="news articles" />
      <Footer />
      <BackToTop />
    </div>
  );
}
