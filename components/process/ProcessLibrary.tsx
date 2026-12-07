import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getContentPage } from "@/data/content-pages";
import { getProcessCards } from "@/lib/process";
import { titleAlt } from "@/lib/alt-text";

/**
 * The /process guide library: every process guide as a card on one page.
 * Rendered inside the content-driven /process hub (the "All Process Guides"
 * section), so it uses the light card styling of content pages. Card titles
 * are H3 (the section heading is the H2).
 *
 * Guides that have been rewritten as content pages show their current H1 and
 * meta description instead of the legacy data/process.js title and excerpt.
 */
export function getProcessLibraryItems() {
  return getProcessCards().map((card) => {
    const page = getContentPage(`/process/${card.slug}`);
    return {
      slug: card.slug,
      category: card.category,
      image: card.image,
      title: page?.titleText ?? card.title.split(" — ")[0],
      excerpt: page?.meta.description ?? card.excerpt,
      updated: Boolean(page),
    };
  });
}

export default function ProcessLibrary() {
  const items = getProcessLibraryItems();

  return (
    <div className="mt-6">
      <p className="text-sm text-slate-500">
        {items.length} process guides.
      </p>

      <ul className="mt-5 grid gap-5 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.slug}>
            <Link
              href={`/process/${item.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_20px_40px_-20px_rgba(217,119,6,0.35)] focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              {item.image && (
                <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
                  <Image
                    src={item.image}
                    alt={titleAlt(item.title, "cover image")}
                    width={1600}
                    height={900}
                    sizes="(max-width: 640px) 100vw, 40vw"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col p-5">
                <span className="w-fit rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                  {item.category}
                </span>
                <h3 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-amber-700">
                  {item.title}
                </h3>
                {item.excerpt && (
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                    {item.excerpt}
                  </p>
                )}
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-amber-700">
                  Read the guide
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
    </div>
  );
}
