import type { Metadata } from "next";

import { siteConfig } from "@/config/site";
import { TITLE_OVERRIDES } from "@/config/title-overrides";
import { TITLE_OVERRIDES_2026 } from "@/config/title-overrides-2026";
import { buildKeywords } from "@/config/keywords";
import { resolveSiteImage } from "@/lib/site-image";
import OG_CARDS from "@/data/og-cards.generated.json";
import { DESCRIPTION_OVERRIDES_2026 } from "@/config/description-overrides";
import { INDEXABLE_LISTING_CATEGORIES } from "@/config/listing-categories";
import { DESCRIPTION_MAX, fitDescription } from "@/lib/meta-description";

type MetadataType = "website" | "article";

/**
 * Site-wide images that many pages fall back to. A page whose share image is
 * one of these gets its own title card instead (scripts/og-cards/generate.mjs),
 * so share previews differ per page. Keep in step with GENERIC in that script.
 */
const GENERIC_SHARE_IMAGES = [
  /\/media\/hero\.(webp|jpe?g|png)$/,
  /\/media\/cta-bg\./,
  /\/media\/services-bg\./,
];
const OG_CARD_BY_PATH = OG_CARDS as Record<string, string>;

function resolveShareImage(image: string | undefined, path: string) {
  const resolved = resolveSiteImage(image);
  const card = OG_CARD_BY_PATH[normalizePath(path)];
  if (card && GENERIC_SHARE_IMAGES.some((re) => re.test(resolved.path))) {
    return { path: card, width: 1200, height: 630, isFallback: false };
  }
  return resolved;
}

type CreateMetadataOptions = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  type?: MetadataType;
  publishedTime?: string;
  authors?: string[];
  keywords?: string[];
  noIndex?: boolean;
};

const DESCRIPTION_MIN_LENGTH = 70;
const DESCRIPTION_EXTENSION =
  " Explore practical details, options, and key considerations.";

/* -------------------------------------------------------------------------
 * Page titles
 * ----------------------------------------------------------------------- */

const TITLE_BRAND = " | ClickMasters";
/**
 * ~600px — roughly what Google shows before truncating a title. A hard limit:
 * a title that only fits by running over it gets a TITLE_OVERRIDES entry.
 */
const TITLE_MAX = 60;
/** Shorter leading phrases ("Case Study") are too generic to stand alone. */
const TITLE_MIN_PREFIX = 18;
/** Max characters of title text given up in order to keep the brand suffix. */
const TITLE_BRAND_TRADE = 6;
/** Natural breakpoints: "A — B", "A: B", "A | B", "A - B". */
const TITLE_BREAK = /(\s[—–|]\s|:\s|\s-\s)/;
/** Weaker breakpoint (list commas), only used when no natural one fits. */
const TITLE_SOFT_BREAK = /(\s[—–|]\s|:\s|\s-\s|,\s)/;
/** Words a shortened title must not end on. */
const TITLE_DANGLING =
  /\s+(?:and|or|for|the|of|in|to|with|a|an|on|at|by|from|vs\.?|while|which|that|where|when|how|why|&|—|–|-|:|\|)$/i;

// Listing filter / pagination URLs, e.g. /tools/category/checklist,
// /glossary/letter/a or /services/page/3.
const LISTING_FILTER_PATH = /^\/[^/]+\/(?:category|letter|search|page)\/[^/]+/i;

export function isListingFilterPath(path: string) {
  return LISTING_FILTER_PATH.test(normalizePath(path));
}

/**
 * Whether a listing filter / pagination URL may be indexed.
 * - Plain pagination (/x/page/N) is indexable with a self-referencing
 *   canonical, as Google recommends for paginated series.
 * - Category pages are indexable only for the real categories listed in
 *   config/listing-categories.ts (optionally paginated).
 * - Letter and search views stay noindex (links on them are still followed).
 */
export function isIndexableListingPath(path: string) {
  const segments = normalizePath(path).split("/").filter(Boolean);
  const [base, ...rest] = segments;
  let category: string | undefined;
  for (let i = 0; i < rest.length; i += 2) {
    const key = rest[i]?.toLowerCase();
    if (key === "page") continue;
    if (key !== "category") return false;
    category = rest[i + 1]?.toLowerCase();
  }
  if (!category) return true;
  return (INDEXABLE_LISTING_CATEGORIES[`/${base}`] ?? []).includes(category);
}

function normalizePath(path: string) {
  if (!path || path === "/") return "/";

  return path.startsWith("/") ? path : `/${path}`;
}

function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }

  return new URL(normalizePath(pathOrUrl), siteConfig.url).toString();
}

/** Leading prefixes of `topic` that end at a `breakpoint`, longest first. */
function titlePrefixes(topic: string, breakpoint: RegExp) {
  const parts = topic.split(breakpoint);
  const prefixes: string[] = [];
  let accumulated = "";
  for (let i = 0; i < parts.length - 2; i += 2) {
    accumulated += (i ? parts[i - 1] : "") + parts[i];
    prefixes.unshift(accumulated.trim());
  }
  return prefixes;
}

/**
 * Builds the <title> for a page from its own (often long) title.
 *
 * Long titles are shortened at natural breakpoints ("Ethereum Gas Cost
 * Calculator — Estimate Transaction Fees…" → "Ethereum Gas Cost Calculator"),
 * never mid-word and never with an ellipsis. The " | ClickMasters" suffix is
 * kept when it costs little of the title; otherwise the title text wins.
 * Pagination context (" | Page 2 of 6") is always preserved. Pages whose
 * automatic title would collide with another page's use TITLE_OVERRIDES.
 */
export function buildPageTitle(title: string, path: string) {
  const override =
    TITLE_OVERRIDES_2026[normalizePath(path)] ??
    TITLE_OVERRIDES[normalizePath(path)];
  if (override) return override;

  let topic = title
    .trim()
    .replace(/^H1:\s*/i, "")
    .replace(
      /\s*(?:\||—|-)\s*clickmasters(?: blockchain technologies)?\s*$/i,
      "",
    )
    .trim();
  const page = topic.match(/\s+\|\s+Page \d+ of \d+$/i)?.[0] ?? "";
  if (page) topic = topic.slice(0, -page.length).trimEnd();

  // FAQ-section pages are FAQ pages even when their source title does not say
  // so; labelling them also keeps them distinct from same-topic service pages.
  if (/^\/faqs\/./.test(normalizePath(path)) && !/\bFAQs?\b/i.test(topic)) {
    const [head, ...rest] = topic.split(TITLE_BREAK);
    topic = `${head} FAQ${rest.join("")}`;
  }

  const room = (withBrand: boolean) =>
    TITLE_MAX - page.length - (withBrand ? TITLE_BRAND.length : 0);
  if (topic.length <= room(true)) return `${topic}${page}${TITLE_BRAND}`;

  const hard = titlePrefixes(topic, TITLE_BREAK);
  const soft = titlePrefixes(topic, TITLE_SOFT_BREAK);
  const pick = (list: string[], limit: number) =>
    list.find((p) => p.length >= TITLE_MIN_PREFIX && p.length <= limit);
  const prefixFor = (limit: number) => pick(hard, limit) ?? pick(soft, limit);

  const branded = prefixFor(room(true));

  // Best brand-free option: the complete title, a breakpoint prefix, the
  // specific part after a generic lead-in ("Blockchain News: …"), or as a last
  // resort a cut at a word boundary.
  let bare = topic.length <= room(false) ? topic : prefixFor(room(false));
  if (!bare) {
    const [head, separator, ...rest] = topic.split(TITLE_BREAK);
    const tail = rest.join("").trim();
    if (separator && head.length <= 20 && tail.length >= TITLE_MIN_PREFIX) {
      if (tail.length <= room(true)) return `${tail}${page}${TITLE_BRAND}`;
      if (tail.length <= room(false)) bare = tail;
    }
  }
  if (!bare) {
    bare = topic.slice(0, room(false) + 1).replace(/\s+\S*$/, "");
    while (TITLE_DANGLING.test(bare)) bare = bare.replace(TITLE_DANGLING, "");
    bare = bare.replace(/[,;:\s]+$/, "");
  }

  if (branded && bare.length - branded.length <= TITLE_BRAND_TRADE) {
    return `${branded}${page}${TITLE_BRAND}`;
  }
  return `${bare}${page}`;
}

/**
 * Approved meta descriptions used verbatim (no length normalisation), keyed by
 * path. Only for copy supplied in an approved content handoff.
 */
const DESCRIPTION_OVERRIDES: Record<string, string> = {
  // Blockchain consulting journey (handoff 11 Nov 2026, section 7).
  "/faqs/blockchain-development-consulting-enterprise":
    "Enterprise blockchain consulting: feasibility, platform selection, vendor evaluation and business cases. See deliverables and discuss your requirements.",
  // Handoff copy, trimmed to stay within 155 characters (audit fix, Dec 2026).
  "/services/blockchain-consulting":
    "Blockchain consulting services for feasibility, platform selection, architecture and vendor evaluation, with written deliverables your team can act on.",
};

/**
 * Normalises page copy into a meta description: whole sentences that fit, or
 * a natural clause boundary ending in a full stop. Never an ellipsis (that
 * produced ~230 visibly truncated snippets — December 2026 SEO fix).
 */
function normalizeDescription(description: string) {
  const normalized = description.trim().replace(/\s+/g, " ");
  const pageContextMatch = normalized.match(/\s+Page \d+ of \d+\.$/i);
  const pageContext = pageContextMatch?.[0] ?? "";
  let body = pageContext
    ? normalized.slice(0, -pageContext.length).trimEnd()
    : normalized;

  if (!body) {
    body =
      "Explore blockchain development topics, practical options, and key considerations for planning a project.";
  }

  if (body.length < DESCRIPTION_MIN_LENGTH) {
    body += DESCRIPTION_EXTENSION;
  }

  const max = DESCRIPTION_MAX - pageContext.length;
  const fitted =
    fitDescription(body, max) ??
    // Last resort: end at a word boundary with a full stop (no ellipsis).
    `${body
      .slice(0, max - 1)
      .replace(/\s+\S*$/, "")
      .replace(/[\s,;:—–-]+$/, "")}.`;

  return `${fitted}${pageContext}`;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  type = "website",
  publishedTime,
  authors,
  keywords,
  noIndex = false,
}: CreateMetadataOptions): Metadata {
  const fullTitle = buildPageTitle(title, path);
  const metaDescription =
    DESCRIPTION_OVERRIDES[normalizePath(path)] ??
    DESCRIPTION_OVERRIDES_2026[normalizePath(path)] ??
    normalizeDescription(description);
  const canonicalUrl = absoluteUrl(path);
  const resolvedImage = resolveShareImage(image, path);
  const imageUrl = absoluteUrl(resolvedImage.path);
  const index =
    !noIndex && (!isListingFilterPath(path) || isIndexableListingPath(path));
  const follow = !noIndex;

  return {
    title: fullTitle,
    description: metaDescription,
    keywords: buildKeywords({ title, path, keywords }),
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      siteName: siteConfig.name,
      title: fullTitle,
      description: metaDescription,
      ...(type === "article" ? { publishedTime, authors } : {}),
      images: [
        {
          url: imageUrl,
          // Only declare dimensions we actually know (the default share image).
          ...(resolvedImage.width && resolvedImage.height
            ? { width: resolvedImage.width, height: resolvedImage.height }
            : {}),
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [imageUrl],
    },
    robots: {
      index,
      follow,
      googleBot: {
        index,
        follow,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}
