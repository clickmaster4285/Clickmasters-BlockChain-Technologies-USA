import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import SectionIndex from "@/components/SectionIndex";
import BackToTop from "@/components/ui/BackToTop";
import GlossaryCard from "@/components/glossary/GlossaryCard";
import HubHero, {
  HUB_H2_CLASS,
  HUB_INTRO_CLASS,
  HUB_KICKER_CLASS,
  HUB_PAGE_CLASS,
  HubCTA,
} from "@/components/hub/HubHero";
import { getPageHref, withPageContext } from "@/lib/pagination";
import { getAvailableGlossaryLetters, getGlossaryCards } from "@/lib/glossary";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";

const PER_PAGE = LISTING_PAGE_SIZE.glossary;

const PAGER_BUTTON_CLASS =
  "inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700";
const PAGER_BUTTON_DISABLED_CLASS =
  "inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300";

type GlossaryPageProps = {
  searchParams?: Promise<{
    page?: string;
    letter?: string;
    search?: string;
  }>;
};
function getRequestedPage(page?: string) {
  const parsedPage = Number(page || 1);
  return Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
}
export async function generateMetadata({ searchParams }: GlossaryPageProps) {
  const resolvedSearchParams = await searchParams;
  const selectedLetter = (resolvedSearchParams?.letter || "ALL").toUpperCase();
  const searchQuery = resolvedSearchParams?.search?.trim() || "";
  const normalizedSearch = searchQuery.toLowerCase();
  const filteredTerms = getGlossaryCards().filter((item) => {
    const matchesLetter =
      selectedLetter === "ALL" || item.letter === selectedLetter;
    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.term?.toLowerCase().includes(normalizedSearch) ||
      item.definition?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch);

    return matchesLetter && matchesSearch;
  });
  const totalPages = Math.max(Math.ceil(filteredTerms.length / PER_PAGE), 1);
  const currentPage = Math.min(
    getRequestedPage(resolvedSearchParams?.page),
    totalPages,
  );
  const metadata = withPageContext(
    "Blockchain Glossary",
    "Explore clear definitions, practical examples, and technical explanations of blockchain, crypto, Web3, DeFi, smart-contract, and enterprise terminology.",
    currentPage,
    totalPages,
  );

  return createPageMetadata({
    ...metadata,
    path: getPageHref("/glossary", currentPage, {
      letter: selectedLetter !== "ALL" ? selectedLetter : undefined,
      search: searchQuery || undefined,
    }),
  });
}

export default async function GlossaryPage({
  searchParams,
}: GlossaryPageProps) {
  const resolvedSearchParams = await searchParams;

  const requestedPage = Number(resolvedSearchParams?.page || 1);
  const selectedLetter = (resolvedSearchParams?.letter || "ALL").toUpperCase();
  const searchQuery = resolvedSearchParams?.search?.trim() || "";

  const allTerms = getGlossaryCards();
  const availableLetters = getAvailableGlossaryLetters();

  const filteredTerms = allTerms.filter((item) => {
    const matchesLetter =
      selectedLetter === "ALL" || item.letter === selectedLetter;

    const normalizedSearch = searchQuery.toLowerCase();

    const matchesSearch =
      !normalizedSearch ||
      item.title?.toLowerCase().includes(normalizedSearch) ||
      item.term?.toLowerCase().includes(normalizedSearch) ||
      item.definition?.toLowerCase().includes(normalizedSearch) ||
      item.category?.toLowerCase().includes(normalizedSearch);

    return matchesLetter && matchesSearch;
  });

  const totalPages = Math.max(Math.ceil(filteredTerms.length / PER_PAGE), 1);

  // A page past the last one does not exist: answer 404, not a copy of the
  // last page (Dec 2026 404 audit).
  if (requestedPage > totalPages) notFound();
  const safeCurrentPage = Math.min(Math.max(requestedPage, 1), totalPages);

  const start = (safeCurrentPage - 1) * PER_PAGE;
  const visibleTerms = filteredTerms.slice(start, start + PER_PAGE);

  function createPageHref(page: number) {
    return getPageHref("/glossary", page, {
      letter: selectedLetter !== "ALL" ? selectedLetter : undefined,
      search: searchQuery || undefined,
    });
  }

  return (
    <div className={HUB_PAGE_CLASS}>
      <Navbar />

      <main>
        <HubHero
          breadcrumbs={[{ label: "Glossary" }]}
          pill="Blockchain Glossary"
          title={
            <>
              Blockchain Glossary: Understand Web3 Terms Clearly
              {safeCurrentPage > 1 &&
                ` — Page ${safeCurrentPage} of ${totalPages}`}
            </>
          }
          lead={
            <p>
              Use this blockchain glossary to explore simple definitions,
              practical examples, technical explanations, and real-world
              applications across crypto, Web3, DeFi, smart contracts, security,
              and enterprise blockchain terminology.
            </p>
          }
          stats={[
            { value: `${allTerms.length}`, label: "Glossary Terms" },
            { value: `${availableLetters.length}`, label: "Active Letters" },
            { value: "Simple", label: "Explanations" },
          ]}
          sections={[
            { href: "#find-term", label: "Find a term" },
            { href: "#terms", label: "Explore Terms" },
            { href: "#in-context", label: "Definitions in context" },
          ]}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
          >
            Ask an Expert
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </HubHero>

        {/* ───────── FIND A TERM ───────── */}
        <section
          id="find-term"
          aria-labelledby="find-term-h"
          className="scroll-mt-28 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <p className={HUB_KICKER_CLASS}>Blockchain Glossary</p>
            <h2 id="find-term-h" className={`mt-2 ${HUB_H2_CLASS}`}>
              Find the Blockchain Glossary Term You Need
            </h2>
            <p className={HUB_INTRO_CLASS}>
              This blockchain glossary separates network, cryptography,
              consensus, smart-contract, DeFi, wallet, and compliance terms. Use
              the blockchain glossary search and letter filters to move from a
              broad concept to an implementation-focused definition.
            </p>
            <ul className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                "Blockchain glossary terms explain the same concept across developer and business contexts.",
                "Use the blockchain glossary to compare similar concepts before choosing an architecture.",
                "The blockchain glossary connects core terminology with practical risks and real-world use cases.",
              ].map((item, i) => (
                <li
                  key={item}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <span
                    aria-hidden="true"
                    className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm leading-6 text-text-secondary">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────── LIBRARY ───────── */}
        <section
          id="terms"
          aria-labelledby="terms-h"
          className="scroll-mt-28 border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <p className={HUB_KICKER_CLASS}>Glossary Library</p>
                <h2 id="terms-h" className={`mt-2 ${HUB_H2_CLASS}`}>
                  {selectedLetter === "ALL"
                    ? "All Blockchain Terms"
                    : `Terms Starting with “${selectedLetter}”`}
                </h2>
              </div>
              <p className="text-sm text-text-secondary">
                Showing {visibleTerms.length} of {filteredTerms.length} matching
                terms.
              </p>
            </div>

            {visibleTerms.length > 0 ? (
              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {visibleTerms.map((item, index: number) => (
                  <GlossaryCard
                    key={item.slug}
                    item={item}
                    index={start + index}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-[#fafafa] p-10 text-center md:p-16">
                <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[#0a1020] text-amber-light">
                  <BookOpen className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-text-primary">
                  No glossary terms found
                </h3>
                <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-text-secondary">
                  Try another search phrase or choose a different letter from
                  the alphabet filter.
                </p>
                <Link
                  href="/glossary"
                  className="mt-6 inline-flex rounded-full bg-amber-base px-5 py-2.5 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
                >
                  View All Terms
                </Link>
              </div>
            )}

            {totalPages > 1 && (
              <nav
                aria-label="Glossary pages"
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

        {/* ───────── IN CONTEXT + CTA ───────── */}
        <section
          id="in-context"
          aria-labelledby="in-context-h"
          className="scroll-mt-28 border-t border-slate-200 py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2 id="in-context-h" className={HUB_H2_CLASS}>
              Read definitions in context
            </h2>
            <div className="mt-6 grid gap-5 text-sm leading-7 text-text-secondary md:grid-cols-2">
              <p>
                Blockchain terminology often depends on the network,
                application, or governance model being discussed. A token
                standard, consensus mechanism, or custody term may have
                different implications across systems. Use each definition as an
                orientation, then follow technical material and protocol
                documentation for implementation details.
              </p>
              <p>
                When comparing concepts, note who controls keys, how state is
                validated, where data is stored, and what assumptions users must
                trust. For decisions involving contracts, financial assets, or
                compliance, confirm the meaning with current primary sources and
                qualified reviewers rather than relying on a glossary entry
                alone.
              </p>
              <p>
                Search results and letter filters can help locate related
                vocabulary, but a term by itself rarely describes an entire
                architecture. Consider how components interact and document
                which interpretation applies to your project. For consensus,
                finality and other protocol internals, see the{" "}
                <Link
                  href="/news/blockchain-glossary-protocol-level"
                  className="font-semibold text-amber-700 underline-offset-4 hover:underline"
                >
                  technical glossary of 19 protocol-level terms
                </Link>
                .
              </p>
            </div>

            <KeywordSupplement
              path="/glossary"
              schema
              className="mx-auto mt-14 max-w-5xl"
            />

            <HubCTA className="mt-12" />
          </div>
        </section>
      </main>

      <SectionIndex type="glossary" noun="glossaries" />
      <Footer />
      <BackToTop />
    </div>
  );
}
