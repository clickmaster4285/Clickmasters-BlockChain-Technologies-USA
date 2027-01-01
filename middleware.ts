import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { slugifyCategory } from "@/lib/pagination";
import contentRedirects from "@/config/content-redirects.json";
import goneUrls from "@/config/gone-urls.json";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";

/** Consolidated / moved content (see config/content-redirects.json). */
const CONTENT_REDIRECTS: Record<string, string> = contentRedirects.redirects;

/** Retired URLs with no replacement page (see config/gone-urls.json). */
const GONE_URLS = new Set<string>(goneUrls.urls);

const GONE_HTML = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Page removed | Clickmasters</title><meta name="robots" content="noindex"></head><body style="font-family:system-ui,sans-serif;max-width:40rem;margin:4rem auto;padding:0 1rem;line-height:1.6"><h1>This page has been removed</h1><p>The page you requested no longer exists and has no replacement.</p><p><a href="/">Home</a> · <a href="/services">Blockchain development services</a> · <a href="/contact">Contact us</a></p></body></html>`;

const FILTER_KEYS = new Set(["category", "letter", "search", "page"]);
const QUERY_KEYS = ["page", "category", "letter", "search"] as const;
const LISTING_REWRITE_HEADER = "x-listing-path-rewrite";

/** Listings shown on one page; /<hub>/page/<n> goes back to the hub. */
const UNPAGINATED_LISTINGS = new Set([
  "services",
  "calculators",
  "resources",
  "listicles",
]);

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // www -> apex in one hop (Dec 2026 audit T15). The server must also present
  // a certificate that covers www, otherwise the TLS handshake fails before
  // the request reaches this code.
  const host = (
    request.headers.get("x-forwarded-host") ??
    request.headers.get("host") ??
    ""
  ).toLowerCase();
  if (host.startsWith("www.")) {
    const url = new URL(
      `${pathname}${request.nextUrl.search}`,
      `https://${host.slice(4).replace(/:\d+$/, "")}`,
    );
    return NextResponse.redirect(url, 301);
  }

  // Resolve case and moved-content redirects in a single hop, so an
  // upper-case variant of a moved URL never chains through two redirects.
  const lowerPath = pathname.toLowerCase();
  const normalizedPath =
    lowerPath.length > 1 ? lowerPath.replace(/\/+$/, "") : lowerPath;

  // Permanently removed with no replacement: 410 tells crawlers to drop the
  // URL faster than a 404 does.
  if (GONE_URLS.has(normalizedPath)) {
    return new NextResponse(GONE_HTML, {
      status: 410,
      headers: {
        "content-type": "text/html; charset=utf-8",
        "x-robots-tag": "noindex",
      },
    });
  }

  // Service pages moved from /service/<slug> to /services/<slug> (17 Dec
  // 2026). Consolidated pages in content-redirects.json still win, so every
  // old URL resolves in one hop.
  const servicesMove =
    normalizedPath === "/service" || normalizedPath.startsWith("/service/")
      ? `/services${normalizedPath.slice("/service".length)}`
      : undefined;
  const contentMove = CONTENT_REDIRECTS[normalizedPath];
  // /service/page/<n> is not paginated either: straight to /services.
  const movedTo =
    contentMove ??
    (servicesMove && /^\/services\/page\/[^/]+$/.test(servicesMove)
      ? "/services"
      : servicesMove);

  if (movedTo || pathname !== lowerPath) {
    const url = request.nextUrl.clone();
    url.pathname = movedTo || lowerPath;
    if (contentMove) url.search = "";
    return NextResponse.redirect(url, 301);
  }

  const hasListingQuery = QUERY_KEYS.some((key) => searchParams.has(key));

  if (hasListingQuery && request.headers.get(LISTING_REWRITE_HEADER) !== "1") {
    const parts: string[] = [];

    for (const key of ["category", "letter", "search"] as const) {
      const value = searchParams.get(key)?.trim().toLowerCase();
      if (!value || value === "all") continue;
      const segment =
        key === "category" ? slugifyCategory(value) : encodeURIComponent(value);
      if (!segment) continue;
      const allowed = INDEXABLE_LISTING_CATEGORIES[pathname.replace(/\/$/, "")];
      // Only allow-listed categories are landing pages; a hub without an
      // entry has no category pages at all.
      if (key === "category" && !allowed?.includes(segment)) continue;
      parts.push(key, segment);
    }

    const page = Number(searchParams.get("page"));
    const unpaginated = UNPAGINATED_LISTINGS.has(
      pathname.split("/").filter(Boolean)[0] ?? "",
    );
    if (Number.isFinite(page) && page > 1 && !unpaginated) {
      parts.push("page", String(Math.floor(page)));
    }

    const url = request.nextUrl.clone();
    url.pathname = parts.length
      ? `${pathname.replace(/\/$/, "")}/${parts.join("/")}`
      : pathname;
    url.search = "";
    return NextResponse.redirect(url, 301);
  }

  const segments = pathname.split("/").filter(Boolean);

  if (segments.length >= 3) {
    const params = new URLSearchParams();
    const canonicalSegments = [segments[0]];
    let index = 1;
    let valid = true;
    let redirectCategory = false;

    while (index < segments.length) {
      const key = segments[index]?.toLowerCase();
      const value = segments[index + 1];

      if (!key || !value || !FILTER_KEYS.has(key)) {
        valid = false;
        break;
      }

      if (key === "category") {
        const slug = slugifyCategory(value);
        if (!slug || slug === "all") {
          valid = false;
          break;
        }
        // Thin, retired or unknown categories are not landing pages: send
        // them to the hub in one hop (see config/listing-categories.ts). A
        // hub without an entry has no category pages, so before Dec 2026 any
        // made-up value there answered 200 with a copy of the hub.
        const allowed = INDEXABLE_LISTING_CATEGORIES[`/${segments[0]}`];
        if (!allowed?.includes(slug)) {
          const url = request.nextUrl.clone();
          url.pathname = `/${segments[0]}`;
          url.search = "";
          return NextResponse.redirect(url, 301);
        }
        if (value !== slug) redirectCategory = true;
        params.set(key, slug);
        canonicalSegments.push(key, slug);
      } else {
        let decoded = value;
        try {
          decoded = decodeURIComponent(value);
        } catch {
          decoded = value;
        }
        params.set(key, decoded);
        canonicalSegments.push(key, decoded);
      }

      index += 2;
    }

    if (valid && index === segments.length) {
      const url = request.nextUrl.clone();

      // Page and category filters are static routes (app/<hub>/page/[n],
      // app/<hub>/category/[category]); only send their canonical form
      // there, in one hop: /<hub>[/category/<slug>][/page/<n>], no page 1.
      if (!params.has("letter") && !params.has("search")) {
        const page = params.get("page");
        if (page !== null && !/^\d+$/.test(page)) return NextResponse.next();
        const pageNumber = page === null ? 1 : Number(page);
        const category = params.get("category");
        const canonical = [
          segments[0],
          ...(category ? ["category", category] : []),
          ...(pageNumber > 1 && !UNPAGINATED_LISTINGS.has(segments[0])
            ? ["page", String(pageNumber)]
            : []),
        ].join("/");
        if (`/${canonical}` === pathname) return NextResponse.next();
        url.pathname = `/${canonical}`;
        url.search = "";
        return NextResponse.redirect(url, 301);
      }

      if (redirectCategory) {
        url.pathname = `/${canonicalSegments.join("/")}`;
        url.search = "";
        return NextResponse.redirect(url, 301);
      }

      // Letter and search filters depend on the value: render them on demand
      // through the hub's internal filter route (app/<hub>/filter).
      url.pathname = `/${segments[0]}/filter`;
      url.search = params.toString();
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set(LISTING_REWRITE_HEADER, "1");
      return NextResponse.rewrite(url, {
        request: { headers: requestHeaders },
      });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)",
    // Retired build-time sitemaps (config/gone-urls.json): paths with a dot
    // are otherwise skipped above.
    "/sitemap-blockchain-services.xml",
    "/sitemap-md-services.xml",
    "/sitemap-schemas.xml",
  ],
};
