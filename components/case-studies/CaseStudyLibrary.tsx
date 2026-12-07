import Image from "next/image";
import { getContentPage } from "@/data/content-pages";
import { caseStudyImageProps } from "@/lib/case-study-image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { caseStudies } from "@/data/case-studies";
import { titleAlt } from "@/lib/alt-text";

/**
 * The /case-studies library: every project example as a card on one page,
 * grouped by industry. Rendered inside the content-driven /case-studies hub
 * (the "All Case Studies" section), so it uses the light card styling of
 * content pages. Group headings are H3; card titles are H4.
 *
 * Client names are withheld. The cards do not show the derived result/duration
 * fields from data/case-studies.js, several of which are malformed (see
 * content/blockchain-case-studies-hub-seo/01-page-audit.md).
 */
type LibraryItem = {
  slug: string;
  title: string;
  excerpt: string;
  image?: string;
  industry: string;
  service?: string;
};

const INDUSTRY_ORDER = [
  "DeFi",
  "Financial Services",
  "Real Estate",
  "Supply Chain",
  "Retail",
  "Luxury Goods",
  "Entertainment",
  "GameFi",
  "Climate",
  "Healthcare",
  "Government",
];

export function getCaseStudyLibraryGroups() {
  const items: LibraryItem[] = (caseStudies as LibraryItem[]).map((c) => ({
    slug: c.slug,
    // Registered SEO pages supply the current title and description.
    title: getContentPage(`/case-studies/${c.slug}`)?.titleText ?? c.title,
    excerpt:
      getContentPage(`/case-studies/${c.slug}`)?.meta.description ?? c.excerpt,
    image: c.image,
    industry: c.industry || "Other",
    service: c.service,
  }));
  const groups = new Map<string, LibraryItem[]>();
  for (const item of items) {
    groups.set(item.industry, [...(groups.get(item.industry) ?? []), item]);
  }
  const rank = (name: string) => {
    const i = INDUSTRY_ORDER.indexOf(name);
    return i === -1 ? INDUSTRY_ORDER.length : i;
  };
  return [...groups.entries()]
    .sort(([a], [b]) => rank(a) - rank(b) || a.localeCompare(b))
    .map(([industry, list]) => ({ industry, items: list }));
}

export default function CaseStudyLibrary() {
  const groups = getCaseStudyLibraryGroups();
  const total = groups.reduce((n, g) => n + g.items.length, 0);

  return (
    <div className="mt-6">
      <p className="text-sm text-slate-500">
        {total} illustrative case studies in {groups.length} industries. Each is
        a worked scenario with modeled figures, not a verified client result.
      </p>

      {groups.map((group) => (
        <section key={group.industry} className="mt-8">
          <h3 className="text-lg font-bold tracking-tight text-slate-900">
            {group.industry}
          </h3>
          <ul className="mt-4 grid gap-5 sm:grid-cols-2">
            {group.items.map((item) => (
              <li key={item.slug}>
                <Link
                  href={`/case-studies/${item.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)] outline-none transition-all duration-300 hover:-translate-y-1 hover:border-amber-300 hover:shadow-[0_20px_40px_-20px_rgba(217,119,6,0.35)] focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  {item.image && (
                    <div className="relative aspect-[16/8] overflow-hidden bg-slate-100">
                      <Image
                        {...caseStudyImageProps(item.image, "card")}
                        alt={titleAlt(item.title, "cover image")}
                        width={1600}
                        height={900}
                        sizes="(max-width: 640px) 100vw, 40vw"
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-amber-800">
                        Illustrative
                      </span>
                      {item.service && (
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                          {item.service}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-3 text-lg font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-amber-700">
                      {item.title}
                    </h4>
                    {item.excerpt && (
                      <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-600">
                        {item.excerpt}
                      </p>
                    )}
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-amber-700">
                      Read the case study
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
        </section>
      ))}
    </div>
  );
}
