// /sitemap.xml — sitemap index listing every non-empty section sitemap.
// Contents are built from the routes themselves; see lib/sitemap.ts.
import {
  SITEMAP_NAMES,
  getSitemapUrls,
  sitemapIndexXml,
  xmlResponse,
} from "@/lib/sitemap";

// Generated once at build time and served as a static file.
export const dynamic = "force-static";

export async function GET() {
  const names: string[] = [];
  for (const name of SITEMAP_NAMES) {
    const urls = await getSitemapUrls(name);
    if (urls?.length) names.push(name);
  }
  return xmlResponse(sitemapIndexXml(names));
}
