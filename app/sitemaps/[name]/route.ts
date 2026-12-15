// /sitemap.xml and /sitemap-<name>.xml, rewritten to /sitemaps/index and
// /sitemaps/<name> by a beforeFiles rewrite in next.config.mjs. beforeFiles
// runs ahead of /public, so a stale public/sitemap*.xml left on the server by
// the retired build-time generator can no longer shadow these routes.
// One sitemap per site section; contents come from lib/sitemap.ts.
import {
  SITEMAP_NAMES,
  getSitemapUrls,
  sitemapIndexXml,
  urlsetXml,
  xmlResponse,
} from "@/lib/sitemap";

// Every sitemap is generated at build time; unknown names are a real 404.
export const dynamic = "force-static";
export const dynamicParams = false;

const INDEX = "index";

export function generateStaticParams() {
  return [INDEX, ...SITEMAP_NAMES].map((name) => ({ name }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const name = (await params).name;

  // Sitemap index: every non-empty section sitemap.
  if (name === INDEX) {
    const names: string[] = [];
    for (const section of SITEMAP_NAMES) {
      const urls = await getSitemapUrls(section);
      if (urls?.length) names.push(section);
    }
    return xmlResponse(sitemapIndexXml(names));
  }

  const urls = await getSitemapUrls(name);
  if (!urls) return new Response("Not found", { status: 404 });
  return xmlResponse(urlsetXml(urls));
}
