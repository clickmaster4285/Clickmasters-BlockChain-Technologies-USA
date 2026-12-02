// /sitemap-<name>.xml (rewritten to /sitemaps/<name> in next.config.mjs).
// One sitemap per site section; contents come from lib/sitemap.ts.
import {
  SITEMAP_NAMES,
  getSitemapUrls,
  urlsetXml,
  xmlResponse,
} from "@/lib/sitemap";

// Every section is generated at build time; unknown names are a real 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return SITEMAP_NAMES.map((name) => ({ name }));
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const urls = await getSitemapUrls((await params).name);
  if (!urls) return new Response("Not found", { status: 404 });
  return xmlResponse(urlsetXml(urls));
}
