import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

import FAQCTA from "@/components/faqs/FAQCTA";
import FAQHero from "@/components/faqs/FAQHero";
import FAQsClient from "@/components/faqs/FAQsClient";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import { Navbar } from "@/components/landing/Navbar";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { HUB_PAGE_CLASS } from "@/components/hub/HubHero";
import { getAllFAQs } from "@/lib/faqs";
import { getPageHref, withPageContext } from "@/lib/pagination";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

type FAQsPageProps = {
  searchParams?: Promise<{
    page?: string | string[];
  }>;
};

const CARDS_PER_PAGE = LISTING_PAGE_SIZE.faqs;

function getCurrentPage(page?: string | string[]) {
  const rawPage = Array.isArray(page) ? page[0] : page;
  const parsedPage = Number.parseInt(rawPage || "1", 10);

  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}

export async function generateMetadata({
  searchParams,
}: FAQsPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const faqs = getAllFAQs();
  const totalPages = Math.max(Math.ceil(faqs.length / CARDS_PER_PAGE), 1);
  const currentPage = Math.min(
    getCurrentPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain FAQs",
    "Find answers about blockchain services, development workflows, project pricing, technology choices, delivery, maintenance, and support.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/faqs", currentPage),
  });
}

export default async function FAQsPage({ searchParams }: FAQsPageProps) {
  const resolvedSearchParams = await searchParams;
  const faqs = getAllFAQs();
  const requestedPage = getCurrentPage(resolvedSearchParams?.page);
  const totalPages = Math.max(1, Math.ceil(faqs.length / CARDS_PER_PAGE));
  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (requestedPage > totalPages) notFound();
  const currentPage = Math.min(requestedPage, totalPages);
  const startIndex = (currentPage - 1) * CARDS_PER_PAGE;
  const paginatedFAQs = faqs.slice(startIndex, startIndex + CARDS_PER_PAGE);

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <FAQHero
          totalQuestions={faqs.length}
          pageContext={
            currentPage > 1 ? `Page ${currentPage} of ${totalPages}` : undefined
          }
        />

        <FAQsClient
          items={paginatedFAQs}
          totalItems={faqs.length}
          currentPage={currentPage}
          totalPages={totalPages}
          startIndex={startIndex}
        />

        {currentPage === 1 && (
          <section className="border-t border-slate-200 py-14 lg:py-20">
            <div className="site-container px-6">
              <KeywordSupplement
                path="/faqs"
                schema
                className="mx-auto max-w-5xl"
              />
            </div>
          </section>
        )}
        <FAQCTA />
      </main>

      <SectionIndex type="faqs" noun="FAQ guides" />
      <Footer />
    </div>
  );
}
