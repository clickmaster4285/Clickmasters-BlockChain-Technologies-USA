// lib/listing-pagination.ts
// Page sizes of the paginated listing pages (/news/page/2, …)
// in one place, so the listings and the XML sitemap agree on how many pages
// each listing has. /<base>/page/<n> is a static route (app/<base>/page/[n]).
import { getHeadToHeadComparisons } from "@/lib/comparison";
import { getAllFAQs } from "@/lib/faqs";
import { getGlossaryCards } from "@/lib/glossary";
import { getHireCards } from "@/lib/hire";
import { getHowToCards } from "@/lib/howto";
import { getIndustryCards } from "@/lib/industry";
import { getListicleCards } from "@/lib/listicles";
import { getLocationCards } from "@/lib/location";
import { getNewsCards } from "@/lib/news";
import { getTemplateCards } from "@/lib/templates";
import { getToolCards } from "@/lib/tools";
import { LISTING_PAGE_SIZE } from "@/lib/listing-page-size";
import { getPageHref } from "@/lib/pagination";

export { LISTING_PAGE_SIZE };
type Listing = keyof typeof LISTING_PAGE_SIZE;

const ITEM_COUNT: Record<Listing, () => number> = {
  news: () => getNewsCards().length,
  comparison: () => getHeadToHeadComparisons().length,
  locations: () => getLocationCards().length,
  listicles: () => getListicleCards().length,
  faqs: () => getAllFAQs().length,
  glossary: () => getGlossaryCards().length,
  hire: () => getHireCards().length,
  howto: () => getHowToCards().length,
  industries: () => getIndustryCards().length,
  templates: () => getTemplateCards().length,
  tools: () => getToolCards().length,
};

const ITEM_SLUGS = {
  news: () => getNewsCards().map((x) => x.slug),
  listicles: () => getListicleCards().map((x) => x.slug),
  comparison: () => getHeadToHeadComparisons().map((x) => x.slug),
  locations: () => getLocationCards().map((x) => x.slug),
} satisfies Partial<Record<Listing, () => string[]>>;

/**
 * The unfiltered listing page that shows this item, e.g. "/news/page/2", for
 * "Back to …" links on detail pages. Same order and page size as the listing.
 */
export function getListingHref(
  section: keyof typeof ITEM_SLUGS,
  slug: string,
): string {
  const index = ITEM_SLUGS[section]().indexOf(slug);
  const page =
    index < 0 ? 1 : Math.floor(index / LISTING_PAGE_SIZE[section]) + 1;
  return getPageHref(`/${section}`, page);
}

/**
 * Unfiltered pages 2..N of each listing, e.g. "/news/page/2". Page 1 is the
 * listing itself; category/letter filters are not listed.
 */
export function getListingPagePaths(): { section: Listing; path: string }[] {
  const out: { section: Listing; path: string }[] = [];
  for (const section of Object.keys(LISTING_PAGE_SIZE) as Listing[]) {
    const total = Math.ceil(ITEM_COUNT[section]() / LISTING_PAGE_SIZE[section]);
    for (let n = 2; n <= total; n++)
      out.push({ section, path: `/${section}/page/${n}` });
  }
  return out;
}

/**
 * generateStaticParams for app/<hub>/page/[n]: pages 2..N of a paginated
 * listing are pre-rendered at build time. Hubs without a page size here
 * return none and render on first request (then cached).
 */
export function listingPageParams(section: string): { n: string }[] {
  if (!(section in LISTING_PAGE_SIZE)) return [];
  const total = Math.ceil(
    ITEM_COUNT[section as Listing]() / LISTING_PAGE_SIZE[section as Listing],
  );
  const out: { n: string }[] = [];
  for (let n = 2; n <= total; n++) out.push({ n: String(n) });
  return out;
}
