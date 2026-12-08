import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  FileQuestion,
} from "lucide-react";

import type { FAQItem } from "@/lib/faqs";
import { getPageHref } from "@/lib/pagination";

interface FAQsClientProps {
  items: FAQItem[];
  totalItems: number;
  currentPage: number;
  totalPages: number;
  startIndex: number;
}

export default function FAQsClient({
  items,
  totalItems,
  currentPage,
  totalPages,
  startIndex,
}: FAQsClientProps) {
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <section
      id="faq-browser"
      className="scroll-mt-28 py-14 lg:py-20"
      aria-labelledby="faq-browser-title"
    >
      <div className="site-container px-6">
        <div className="mb-8 flex flex-col justify-between gap-3 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
              FAQ cards
            </p>

            <h2
              id="faq-browser-title"
              className="mt-2 text-2xl font-extrabold tracking-tight md:text-3xl"
            >
              Showing {items.length} of {totalItems} FAQ hubs
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-6 text-text-secondary">
            Open any card to view the full relevant guide, including tables,
            lists, and technical code blocks where available.
          </p>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((faq, index) => (
            <li key={faq.slug}>
              <FAQCard faq={faq} index={startIndex + index} />
            </li>
          ))}
        </ul>

        {totalPages > 1 ? (
          <nav
            className="mt-12 flex flex-wrap items-center justify-center gap-2"
            aria-label="FAQ pagination"
          >
            {currentPage > 1 ? (
              <Link
                href={getPageHref("/faqs", currentPage - 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-text-primary transition-colors hover:border-amber-base/50 hover:text-amber-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </Link>
            ) : (
              <span className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-300">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back
              </span>
            )}

            {pageNumbers.map((pageNumber) => {
              const isActive = pageNumber === currentPage;

              return (
                <Link
                  key={pageNumber}
                  href={getPageHref("/faqs", pageNumber)}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    "grid h-10 w-10 place-items-center rounded-full border text-sm font-bold transition-colors",
                    isActive
                      ? "border-[#0a1020] bg-[#0a1020] text-amber-light"
                      : "border-slate-200 bg-white text-text-primary hover:border-amber-base/50 hover:text-amber-700",
                  ].join(" ")}
                >
                  {pageNumber}
                </Link>
              );
            })}

            {currentPage < totalPages ? (
              <Link
                href={getPageHref("/faqs", currentPage + 1)}
                className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-base px-4 text-sm font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                Next
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            ) : (
              <span className="inline-flex h-10 cursor-not-allowed items-center gap-1.5 rounded-full bg-slate-200 px-4 text-sm font-semibold text-slate-400">
                Next
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            )}
          </nav>
        ) : null}
      </div>
    </section>
  );
}

function FAQCard({ faq, index }: { faq: FAQItem; index: number }) {
  const codeBlocks = faq.content.filter(
    (block) => block.type === "code",
  ).length;
  const questions = faq.content.filter((block) =>
    block.text?.startsWith("Q"),
  ).length;
  const Icon = codeBlocks > 0 ? Code2 : questions > 0 ? FileQuestion : BookOpen;

  return (
    <Link
      href={`/faqs/${faq.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-base"
    >
      <span className="flex items-center justify-between gap-3">
        <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#0a1020] text-amber-light">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-semibold text-text-secondary">
          {String(index + 1).padStart(2, "0")}
        </span>
      </span>

      <span className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
        {faq.category}
        <span className="font-semibold normal-case tracking-normal text-text-secondary">
          {faq.readTime}
        </span>
      </span>

      <h3 className="mt-2 line-clamp-3 text-lg font-bold leading-snug text-text-primary group-hover:text-amber-700">
        {faq.hero?.title || faq.title}
      </h3>

      <p className="mt-3 line-clamp-4 flex-1 text-sm leading-6 text-text-secondary">
        {faq.excerpt || faq.hero?.description}
      </p>

      <span className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4">
        <CardMetric label="Sections" value={faq.content.length} />
        <CardMetric
          label={codeBlocks === 1 ? "Code block" : "Code blocks"}
          value={codeBlocks}
        />
      </span>

      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-text-primary">
        View details
        <ArrowRight
          className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      </span>
    </Link>
  );
}

function CardMetric({ label, value }: { label: string; value: number }) {
  return (
    <span className="block rounded-xl border border-slate-200 bg-[#fafafa] p-3">
      <span className="block text-lg font-bold text-text-primary">{value}</span>
      <span className="mt-0.5 block text-[11px] font-semibold uppercase tracking-[0.12em] text-text-secondary">
        {label}
      </span>
    </span>
  );
}
