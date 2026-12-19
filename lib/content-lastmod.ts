/**
 * Git-derived content dates (data/sitemap-lastmod.generated.json, written by
 * scripts/sitemap-lastmod.cjs at prebuild). Kept apart from lib/sitemap.ts on
 * purpose: that module imports every page module, so a page that imported a
 * helper from it pulled every template's client components into its bundle.
 * Server-only (reads the filesystem).
 */
import fs from "node:fs";
import path from "node:path";

/** Per-URL content dates ("/path" → "YYYY-MM-DD"); empty if not generated. */
let cachedContentDates: Record<string, string> | null = null;
export function contentDates(): Record<string, string> {
  if (cachedContentDates) return cachedContentDates;
  try {
    const file = path.join(
      process.cwd(),
      "data",
      "sitemap-lastmod.generated.json",
    );
    const parsed: unknown = JSON.parse(fs.readFileSync(file, "utf8"));
    cachedContentDates =
      parsed && typeof parsed === "object"
        ? (parsed as Record<string, string>)
        : {};
  } catch {
    cachedContentDates = {};
  }
  return cachedContentDates;
}

/** The page's last verified content change (same source as <lastmod>), or
 * undefined. Never the build date. Used for visible "Updated" lines. */
export function contentLastmod(pathname: string): string | undefined {
  const date = contentDates()[pathname];
  return typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    ? date
    : undefined;
}

