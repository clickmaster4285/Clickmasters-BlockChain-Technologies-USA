/**
 * Listing categories that are real, indexable landing pages.
 *
 * A category filter page (/tools/category/checklist) is only worth indexing
 * when it groups enough items to be more than a thin copy of its hub. Smaller
 * categories are not offered as filters, and their URLs 301 to the hub
 * (middleware.ts), so crawlers never meet a linked noindex page.
 *
 * Keep in sync with the data: scripts/seo-validate.cjs fails when a category
 * here has fewer than MIN_CATEGORY_ITEMS items, or a category that qualifies
 * is missing. Values are category slugs (see slugifyCategory).
 */
export const MIN_CATEGORY_ITEMS = 3;

export const INDEXABLE_LISTING_CATEGORIES: Record<string, readonly string[]> = {
  "/tools": ["checklist"],
  "/templates": ["consulting", "development", "tokenomics"],
};
