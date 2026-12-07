import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { slugifyCategory } from "@/lib/pagination";
import contentRedirects from "@/config/content-redirects.json";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";

/** Consolidated / moved content (see config/content-redirects.json). */
const CONTENT_REDIRECTS: Record<string, string> = contentRedirects.redirects;

const FILTER_KEYS = new Set(["category", "letter", "search", "page"]);
const QUERY_KEYS = ["page", "category", "letter", "search"] as const;
const LISTING_REWRITE_HEADER = "x-listing-path-rewrite";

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
  const movedTo =
    CONTENT_REDIRECTS[
      lowerPath.length > 1 ? lowerPath.replace(/\/+$/, "") : lowerPath
    ];

  if (movedTo || pathname !== lowerPath) {
    const url = request.nextUrl.clone();
    url.pathname = movedTo || lowerPath;
    if (movedTo) url.search = "";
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
      if (key === "category" && allowed && !allowed.includes(segment)) continue;
      parts.push(key, segment);
    }

    const page = Number(searchParams.get("page"));
    if (Number.isFinite(page) && page > 1) {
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
        // Thin or retired categories are not landing pages: send them to
        // the hub in one hop (see config/listing-categories.ts).
        const allowed = INDEXABLE_LISTING_CATEGORIES[`/${segments[0]}`];
        if (allowed && !allowed.includes(slug)) {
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

      if (redirectCategory) {
        url.pathname = `/${canonicalSegments.join("/")}`;
        url.search = "";
        return NextResponse.redirect(url, 301);
      }

      url.pathname = `/${segments[0]}`;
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
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
