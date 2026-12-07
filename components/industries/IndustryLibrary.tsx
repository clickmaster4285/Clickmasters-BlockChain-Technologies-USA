import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { getIndustryCards } from "@/lib/industry";
import { getPageHref } from "@/lib/pagination";
import { getContentPage } from "@/data/content-pages";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import { splitAlt, titleAlt } from "@/lib/alt-text";

/**
 * The /industries guide library: every industry page as a card, 6 per page (2 rows),
 * with the existing /industries pagination. Rendered inside the content-driven
 * /industries pillar (the "Browse All Industry Guides" section), so it uses
 * the light card styling of content pages. Card titles are H3 (the section
 * heading is the H2).
 */
export const INDUSTRY_ITEMS_PER_PAGE = LISTING_PAGE_SIZE.industries;

export function getIndustryLibraryPage(requested: number) {
  const cards = getIndustryCards();
  const totalPages = Math.max(
    Math.ceil(cards.length / INDUSTRY_ITEMS_PER_PAGE),
    1,
  );
  const page = Math.min(Math.max(requested, 1), totalPages);
  return {
    cards,
    totalPages,
    page,
    items: cards.slice(
      (page - 1) * INDUSTRY_ITEMS_PER_PAGE,
      page * INDUSTRY_ITEMS_PER_PAGE,
    ),
  };
}

const SECTION_HASH = "#browse-all-industry-guides";

/** Prefer the guide's own 16:9 hero illustration; fall back to the icon. */
function cardImage(slug: string, icon?: string) {
  const hero = getContentPage(`/industries/${slug}`)?.hero.image;
  if (hero?.src)
    return { src: hero.src, alt: splitAlt(hero.alt ?? "").alt, photo: true };
  return icon ? { src: icon, alt: "", photo: false } : null;
}

export default function IndustryLibrary({ page: requested }: { page: number }) {
  const { cards, totalPages, page, items } = getIndustryLibraryPage(requested);
  const start =
    cards.length === 0 ? 0 : (page - 1) * INDUSTRY_ITEMS_PER_PAGE + 1;
  const end = Math.min(page * INDUSTRY_ITEMS_PER_PAGE, cards.length);
  const href = (p: number) => `${getPageHref("/industries", p)}${SECTION_HASH}`;

  return (
    <div className="mt-6">
      <p className="text-sm text-slate-500">
        Showing {start}–{end} of {cards.length} industry guides.
      </p>

      <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/industries/${item.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_20px_40px_-20px_rgba(217,119,6,0.35)] focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {(() => {
                const img = cardImage(item.slug, item.image);
                if (!img) return null;
                return img.photo ? (
                  <div className="relative aspect-[16/9] overflow-hidden border-b border-slate-100 bg-slate-50">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1600}
                      height={900}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 400px"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="relative grid aspect-[16/9] place-items-center border-b border-slate-100 bg-gradient-to-br from-slate-50 to-amber-50">
                    <Image
                      src={img.src}
                      alt={titleAlt(item.title, "icon")}
                      width={88}
                      height={88}
                      className="h-20 w-20 object-contain"
                    />
                  </div>
                );
              })()}
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-amber-700">
                  {item.title.split(" — ")[0]}
                </h3>
                {item.excerpt && (
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {item.excerpt}
                  </p>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-amber-700">
                  Read the industry guide
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {totalPages > 1 && (
        <nav
          aria-label="Industry guide pages"
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
        >
          {page > 1 ? (
            <Link
              href={href(page - 1)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full border border-slate-200 px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-amber-300 hover:text-amber-700"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Previous
            </Link>
          ) : null}
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
            <Link
              key={p}
              href={href(p)}
              aria-current={p === page ? "page" : undefined}
              className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold transition-colors ${
                p === page
                  ? "bg-slate-900 text-amber-400"
                  : "border border-slate-200 text-slate-700 hover:border-amber-300 hover:text-amber-700"
              }`}
            >
              {p}
            </Link>
          ))}
          {page < totalPages ? (
            <Link
              href={href(page + 1)}
              className="inline-flex h-10 items-center gap-1.5 rounded-full bg-amber-base px-4 text-sm font-semibold text-white transition-colors hover:bg-amber-dim"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </nav>
      )}
    </div>
  );
}
