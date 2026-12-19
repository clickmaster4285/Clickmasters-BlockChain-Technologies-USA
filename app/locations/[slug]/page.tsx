// app/locations/[slug]/page.tsx

import { createPageMetadata } from "@/lib/cms/page-metadata";
import { withReviewedDate } from "@/lib/reviewed-date";
import type { Metadata } from "next";

import { notFound } from "next/navigation";

import LocationDetailPage from "@/components/locations/LocationDetailPage";
import RelatedLinks from "@/components/RelatedLinks";
import { getListingHref } from "@/lib/listing-pagination";
import { createMetadata } from "@/config/metadata";
import JsonLd from "@/components/seo/JsonLd";
import { faqPageSchema, serviceSchema } from "@/lib/structured-data";

import {
  getLocationBySlug,
  getLocationSlugs,
  getRelatedLocations,
} from "@/lib/location";

/* =========================================================
   Types
========================================================= */

type LocationSlugPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

/* =========================================================
   Static Params
========================================================= */

export function generateStaticParams() {
  return getLocationSlugs().map((slug) => ({
    slug,
  }));
}

/* =========================================================
   Dynamic Metadata
========================================================= */

export async function generateMetadata({
  params,
}: LocationSlugPageProps): Promise<Metadata> {
  const { slug } = await params;

  const location = withReviewedDate(getLocationBySlug(slug), `/locations/${slug}`);

  if (!location) {
    return {
      title: "Location Not Found | ClickMasters",

      description:
        "The requested blockchain development location page could not be found.",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const pageTitle = location.title || "Blockchain Development Services";

  const pageDescription =
    location.excerpt ||
    `Explore blockchain development services, enterprise solutions, technical expertise, and regional delivery capabilities in ${
      location.city || location.country || location.region || "this location"
    }.`;

  const canonicalPath = `/locations/${location.slug}`;

  const socialImage =
    location.hero?.image || location.image || "/media/blockchain.webp";

  return createPageMetadata({
    title: pageTitle,
    description: pageDescription,
    path: canonicalPath,
    image: socialImage,
    // A location page describes a service area, not a dated article.
    type: "website",
  });
}

/* =========================================================
   Page
========================================================= */

export default async function LocationSlugPage({
  params,
}: LocationSlugPageProps) {
  const { slug } = await params;

  const location = withReviewedDate(getLocationBySlug(slug), `/locations/${slug}`);

  if (!location) {
    notFound();
  }

  const relatedLocations = getRelatedLocations(location.slug, 3);

  const city = location.city?.trim();
  const state = location.state?.trim();
  const schemas = [
    serviceSchema({
      name: location.title,
      description: location.excerpt,
      path: `/locations/${location.slug}`,
      serviceType: "Blockchain development",
      ...(city
        ? {
            areaServed: {
              "@type": "City",
              name: city,
              ...(state
                ? {
                    containedInPlace: {
                      "@type": "State",
                      name: state,
                      containedInPlace: {
                        "@type": "Country",
                        name: "United States",
                      },
                    },
                  }
                : {}),
            },
          }
        : {}),
    }),
    // Same questions and answers as the visible FAQ section.
    faqPageSchema(location.faqs),
  ];

  return (
    <>
      <JsonLd data={schemas} />
      <LocationDetailPage
        location={location}
        relatedLocations={relatedLocations}
        relatedLinks={<RelatedLinks type="locations" slug={location.slug} />}
        listingHref={getListingHref("locations", location.slug)}
      />
    </>
  );
}
