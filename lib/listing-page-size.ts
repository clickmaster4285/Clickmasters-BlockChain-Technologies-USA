// lib/listing-page-size.ts
// Cards per page on each paginated listing. Shared by the listing pages and
// the XML sitemap (lib/listing-pagination.ts). Constants only: safe to import
// from client components.
export const LISTING_PAGE_SIZE = {
  news: 18,
  comparison: 24,
  locations: 9,
  // All lists on one page: at 18 per page, /listicles/page/2 held only 4–5
  // cards under a copy of the hub title (31 Dec 2026). It now 301s to
  // /listicles (config/content-redirects.json). Raise this if lists pass 48.
  listicles: 48,
  // 13 FAQ hubs: 7 + 6, so page 2 is not a one-card thin page (Dec 2026
  // audit S5). Same URLs as before (/faqs, /faqs/page/2).
  faqs: 7,
  glossary: 9,
  hire: 12,
  howto: 24,
  industries: 6,
  templates: 18,
  // 10 tools: 5 + 5, for the same reason (/tools, /tools/page/2).
  tools: 5,
} as const;
