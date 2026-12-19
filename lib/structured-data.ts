import { siteConfig } from "@/config/site";
import { company } from "@/config/company";
import {
  absoluteUrl,
  toPlainText,
  type JsonLdObject,
} from "@/lib/schema-primitives";
import { resolveSiteImage } from "@/lib/site-image";

/**
 * Server-side JSON-LD helpers (schema.org).
 *
 * Every schema here is emitted as a <script type="application/ld+json"> tag in
 * the server-rendered HTML, so crawlers see it without executing JavaScript.
 *
 * Server-only (images are verified against /public). Client components must
 * import from lib/schema-primitives instead.
 */

export {
  absoluteUrl,
  breadcrumbSchema,
  faqPageSchema,
  toPlainText,
  type BreadcrumbItem,
} from "@/lib/schema-primitives";

export const ORGANIZATION_ID = `${siteConfig.url}/#organization`;
export const WEBSITE_ID = `${siteConfig.url}/#website`;

const organizationLogo = {
  "@type": "ImageObject",
  url: absoluteUrl(siteConfig.logo),
  width: 256,
  height: 51,
};

const sameAs = siteConfig.sameAs.filter((url) => /^https:\/\//i.test(url));

/**
 * Reference to the one Organization node. The full node is emitted once per
 * page by the root layout (organizationSchema), so publisher / provider /
 * author point at it by @id instead of repeating a partial copy.
 */
const organizationReference = { "@id": ORGANIZATION_ID };

/**
 * Organization facts.
 *
 * The telephone is the sales line shared with the ClickMasters sister sites.
 * Legal name and office address are owner-confirmed (config/company.ts).
 * Official profile URLs (`siteConfig.sameAs`) are not in the repo yet; add
 * them only once the business confirms them.
 * Company facts come from config/company.ts and are emitted only once their
 * status is "verified" (the founding year is owner-stated, not verified).
 */
export function organizationSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: siteConfig.name,
    // The site's own name (domain and copy).
    alternateName: "ClickMasters Blockchain Technologies",
    ...(company.legalName ? { legalName: company.legalName } : {}),
    ...(company.officeAddress.status === "verified"
      ? {
          address: {
            "@type": "PostalAddress",
            streetAddress: company.officeAddress.value.streetAddress,
            addressLocality: company.officeAddress.value.addressLocality,
            addressRegion: company.officeAddress.value.addressRegion,
            postalCode: company.officeAddress.value.postalCode,
            addressCountry: company.officeAddress.value.addressCountry,
          },
        }
      : {}),
    url: `${siteConfig.url}/`,
    logo: organizationLogo,
    image: absoluteUrl(siteConfig.shareImage.path),
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: siteConfig.phone.e164,
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: siteConfig.phone.e164,
        email: siteConfig.email,
        url: `${siteConfig.url}/contact`,
        areaServed: "US",
        availableLanguage: ["English"],
      },
    ],
    ...(company.foundingYear.status === "verified"
      ? { foundingDate: String(company.foundingYear.value) }
      : {}),
    ...(company.parentOrganization.status === "verified"
      ? {
          parentOrganization: {
            "@type": "Organization",
            "@id": company.parentOrganization.value.id,
            name: company.parentOrganization.value.name,
            url: company.parentOrganization.value.url,
            founder: {
              "@type": "Person",
              name: company.parentOrganization.value.founder,
            },
            sameAs: company.parentOrganization.value.sameAs,
            address: {
              "@type": "PostalAddress",
              ...company.parentOrganization.value.address,
            },
            subOrganization: company.sisterPractices.map((p) => ({
              "@type": "Organization",
              "@id": p.id,
              name: p.name,
              url: p.url,
            })),
          },
        }
      : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function websiteSchema(): JsonLdObject {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: siteConfig.name,
    url: `${siteConfig.url}/`,
    description: siteConfig.description,
    inLanguage: "en-US",
    publisher: { "@id": ORGANIZATION_ID },
  };
}

export function serviceSchema({
  name,
  description,
  path,
  serviceType,
  image,
  areaServed,
}: {
  name: string;
  description?: string;
  path: string;
  serviceType?: string;
  image?: string;
  /** Defaults to the United States; location pages pass their city. */
  areaServed?: JsonLdObject;
}): JsonLdObject {
  const url = absoluteUrl(path);
  const resolvedImage = resolveSiteImage(image);

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name: toPlainText(name),
    ...(description ? { description: toPlainText(description) } : {}),
    url,
    ...(serviceType ? { serviceType } : {}),
    // Only a page-specific image is meaningful here; skip the generic fallback.
    ...(!resolvedImage.isFallback
      ? { image: absoluteUrl(resolvedImage.path) }
      : {}),
    provider: organizationReference,
    areaServed: areaServed ?? { "@type": "Country", name: "United States" },
  };
}

function toIsoDate(value: unknown) {
  if (typeof value !== "string" || !value.trim()) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

export function articleSchema({
  type = "Article",
  headline,
  description,
  path,
  image,
  datePublished,
  dateModified,
  author,
}: {
  type?: "Article" | "NewsArticle" | "BlogPosting";
  headline: string;
  description?: string;
  path: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  author?: string;
}): JsonLdObject {
  const url = absoluteUrl(path);
  const published = toIsoDate(datePublished);
  const modified = toIsoDate(dateModified) ?? published;
  const authorName = author?.trim();

  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#article`,
    // Google truncates headlines over 110 characters.
    headline: toPlainText(headline).slice(0, 110),
    ...(description ? { description: toPlainText(description) } : {}),
    url,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    image: [absoluteUrl(resolveSiteImage(image).path)],
    ...(published ? { datePublished: published } : {}),
    ...(modified ? { dateModified: modified } : {}),
    // Bylines on this site are team/company bylines, so the author is an
    // Organization rather than a Person.
    author:
      !authorName || /clickmasters/i.test(authorName)
        ? organizationReference
        : { "@type": "Person", name: authorName },
    publisher: organizationReference,
    inLanguage: "en-US",
  };
}
