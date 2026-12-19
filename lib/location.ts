// lib/location.ts

import locationsData from "@/data/locations";

/* =========================================================
   Location Content Types
========================================================= */

export type LocationContentBlock = {
  type: "featuredAnswer" | "heading" | "paragraph" | "list" | "table" | "code";

  text?: string;

  level?: 2 | 3 | 4;

  items?: string[];

  headers?: string[];

  rows?: string[][];

  language?: string;
};

/* =========================================================
   FAQ Type
========================================================= */

export type LocationFAQ = {
  question: string;
  answer: string;
};

/* =========================================================
   CTA Type
========================================================= */

export type LocationCTA = {
  title: string;

  description: string;

  primaryText: string;

  primaryLink?: string;

  secondaryText?: string;

  secondaryLink?: string;
};

/* =========================================================
   City-specific service and reading links
========================================================= */

/** A service relevant to this city, with the city-specific reason it fits. */
export type LocationService = {
  label: string;
  href: string;
  reason: string;
};

/** An industry, case study or guide that relates to the city's sectors. */
export type LocationLink = {
  label: string;
  href: string;
  kind: "Industry" | "Illustrative case study" | "Guide" | "Service";
};

/* =========================================================
   Hero Type
========================================================= */

export type LocationHero = {
  badge?: string;

  title?: string;

  description?: string;

  image?: string;
};

/* =========================================================
   Complete Location Entry Type
========================================================= */

export type LocationEntry = {
  dateModified?: string;
  id: number | string;

  slug: string;

  title: string;

  excerpt: string;

  category?: string;

  country?: string;

  city?: string;

  region?: string;

  /** US state (or equivalent), used for regulatory headings and labels. */
  state?: string;

  /** City centre coordinates; related locations are the nearest ones. */
  coordinates?: { lat: number; lng: number };

  services?: LocationService[];

  links?: LocationLink[];

  author?: string;

  date?: string;

  readTime?: string;

  image?: string;

  hero?: LocationHero;

  credibility?: string[];

  content?: LocationContentBlock[];

  faqs?: LocationFAQ[];

  cta?: LocationCTA;
};

const locationImageFallbacks = [
  "/media/hero.webp",
  "/media/hero-bg.webp",
  "/media/services-bg.webp",
  "/media/portfolio-bg.webp",
  "/media/dominate-bg.webp",
  "/media/cta-bg.webp",
  "/media/testimonials-bg.webp",
  "/media/blockchain.webp",
];

const locationImageBySlug: Record<string, string> = {
  "blockchain-development-new-york": "/media/hero.webp",
  "blockchain-development-san-francisco": "/media/portfolio-bg.webp",
  "blockchain-development-chicago": "/media/services-bg.webp",
  "blockchain-development-miami": "/media/cta-bg.webp",
  "blockchain-development-austin": "/media/dominate-bg.webp",
  "blockchain-development-los-angeles": "/media/hero-bg.webp",
  "blockchain-development-seattle": "/media/testimonials-bg.webp",
  "blockchain-development-boston": "/media/blockchain.webp",
  "blockchain-development-denver": "/media/services-bg.webp",
  "blockchain-development-phoenix": "/media/cta-bg.webp",
  "blockchain-development-dallas": "/media/dominate-bg.webp",
  "blockchain-development-atlanta": "/media/portfolio-bg.webp",
  "blockchain-development-houston": "/media/hero.webp",
  "blockchain-development-las-vegas": "/media/hero-bg.webp",
  "blockchain-development-charlotte": "/media/services-bg.webp",
  "blockchain-development-nashville": "/media/testimonials-bg.webp",
  "blockchain-development-portland": "/media/portfolio-bg.webp",
  "blockchain-development-detroit": "/media/dominate-bg.webp",
  "blockchain-development-indianapolis": "/media/blockchain.webp",
  "blockchain-development-san-diego": "/media/cta-bg.webp",
};

function getFallbackImage(slug: string) {
  const hash = slug
    .split("")
    .reduce((total, char) => total + char.charCodeAt(0), 0);

  return locationImageFallbacks[hash % locationImageFallbacks.length];
}

function normalizeLocationImage(image: string | undefined, slug: string) {
  const mappedImage = locationImageBySlug[slug] || getFallbackImage(slug);

  const normalizedImage = typeof image === "string" ? image.trim() : "";

  if (!normalizedImage) {
    return mappedImage;
  }

  if (
    normalizedImage.startsWith("/assets/") &&
    normalizedImage.endsWith("-location.webp")
  ) {
    return mappedImage;
  }

  return normalizedImage;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isLocationEntry(location: unknown): location is LocationEntry {
  if (!isRecord(location)) {
    return false;
  }

  return (
    typeof location.slug === "string" &&
    location.slug.trim().length > 0 &&
    typeof location.title === "string" &&
    location.title.trim().length > 0
  );
}

/* =========================================================
   Normalize Location Data
========================================================= */

const rawLocations: unknown[] = Array.isArray(locationsData)
  ? locationsData
  : [];

const normalizedLocations: LocationEntry[] = rawLocations
  .filter(isLocationEntry)
  .map((location) => ({
    ...location,

    slug: location.slug.trim(),

    title: location.title.trim(),

    excerpt:
      typeof location.excerpt === "string" ? location.excerpt.trim() : "",

    image: normalizeLocationImage(location.image, location.slug.trim()),

    credibility: Array.isArray(location.credibility)
      ? location.credibility.filter(
          (item): item is string =>
            typeof item === "string" && item.trim().length > 0,
        )
      : [],

    content: Array.isArray(location.content) ? location.content : [],

    faqs: Array.isArray(location.faqs)
      ? location.faqs.filter((faq): faq is LocationFAQ =>
          Boolean(
            faq &&
            typeof faq.question === "string" &&
            faq.question.trim().length > 0 &&
            typeof faq.answer === "string" &&
            faq.answer.trim().length > 0,
          ),
        )
      : [],
  }));

/* =========================================================
   Public Functions
========================================================= */

/**
 * Return all valid location entries.
 */
export function getLocations(): LocationEntry[] {
  return normalizedLocations;
}

/**
 * Alias for location cards used by the listing page.
 */
export function getLocationCards(): LocationEntry[] {
  return normalizedLocations;
}

/**
 * Find one location using its slug.
 */
export function getLocationBySlug(slug: string): LocationEntry | undefined {
  const normalizedSlug = decodeURIComponent(slug).trim().toLowerCase();

  return normalizedLocations.find(
    (location) => location.slug.toLowerCase() === normalizedSlug,
  );
}

/**
 * Check whether a location slug exists.
 */
export function locationExists(slug: string): boolean {
  return Boolean(getLocationBySlug(slug));
}

/**
 * Return all slugs for generateStaticParams.
 */
export function getLocationSlugs(): string[] {
  return normalizedLocations.map((location) => location.slug);
}

/**
 * Return related locations.
 *
 * When every location has coordinates: the nearest ones by distance.
 * Otherwise, priority:
 * 1. Same country
 * 2. Same region
 * 3. Same category
 * 4. Remaining locations
 */
export function getRelatedLocations(
  currentSlug: string,
  limit = 3,
): LocationEntry[] {
  const currentLocation = getLocationBySlug(currentSlug);

  if (!currentLocation) {
    return normalizedLocations.slice(0, limit);
  }

  const others = normalizedLocations.filter(
    (location) => location.slug !== currentLocation.slug,
  );

  // Geographic neighbours first: every entry shares the same category, so
  // relevance scoring alone gave every page the same three cards.
  const origin = currentLocation.coordinates;
  if (origin && others.every((location) => location.coordinates)) {
    return others
      .map((location) => ({
        location,
        distance: distanceKm(origin, location.coordinates!),
      }))
      .sort((first, second) => first.distance - second.distance)
      .slice(0, Math.max(0, limit))
      .map(({ location }) => location);
  }

  return others
    .map((location) => {
      let relevanceScore = 0;

      if (
        currentLocation.country &&
        location.country === currentLocation.country
      ) {
        relevanceScore += 4;
      }

      if (
        currentLocation.region &&
        location.region === currentLocation.region
      ) {
        relevanceScore += 3;
      }

      if (
        currentLocation.category &&
        location.category === currentLocation.category
      ) {
        relevanceScore += 2;
      }

      return {
        location,
        relevanceScore,
      };
    })
    .sort((first, second) => second.relevanceScore - first.relevanceScore)
    .slice(0, Math.max(0, limit))
    .map(({ location }) => location);
}

/** Great-circle distance in kilometres. */
function distanceKm(
  a: { lat: number; lng: number },
  b: { lat: number; lng: number },
): number {
  const rad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

/**
 * Return the total number of locations.
 */
export function getLocationsCount(): number {
  return normalizedLocations.length;
}

/**
 * Return all unique countries.
 */
export function getLocationCountries(): string[] {
  return Array.from(
    new Set(
      normalizedLocations
        .map((location) => location.country)
        .filter(
          (country): country is string =>
            typeof country === "string" && country.trim().length > 0,
        ),
    ),
  ).sort((first, second) => first.localeCompare(second));
}

/**
 * Return locations belonging to a country.
 */
export function getLocationsByCountry(country: string): LocationEntry[] {
  const normalizedCountry = country.trim().toLowerCase();

  return normalizedLocations.filter(
    (location) => location.country?.toLowerCase() === normalizedCountry,
  );
}
