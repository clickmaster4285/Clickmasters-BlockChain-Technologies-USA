import { contentLastmod } from "@/lib/content-lastmod";

/**
 * Adds the page's last content change (Git-derived, the same date the sitemap
 * uses for <lastmod>) as `dateModified`, so templates can show "Updated …"
 * beside the original "Published" date and the Article schema's dateModified
 * matches what the visitor sees. Server-only (reads the generated lastmod file).
 */
export function withReviewedDate<
  T extends { date?: string; dateModified?: string },
>(item: T | undefined, path: string): T | undefined {
  if (!item) return item;
  const lastmod = contentLastmod(path);
  if (!lastmod) return item;
  const current = item.dateModified?.slice(0, 10);
  if (current && current >= lastmod) return item;
  return { ...item, dateModified: lastmod };
}
