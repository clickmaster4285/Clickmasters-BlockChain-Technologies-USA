// lib/listing-page-size.ts
// Cards per page on each paginated listing. Shared by the listing pages and
// the XML sitemap (lib/listing-pagination.ts). Constants only: safe to import
// from client components.
export const LISTING_PAGE_SIZE = {
  service: 24,
  news: 18,
  comparison: 24,
  locations: 9,
  listicles: 18,
  faqs: 12,
  glossary: 9,
  hire: 12,
  howto: 24,
  industries: 6,
  templates: 18,
  tools: 9,
} as const;
