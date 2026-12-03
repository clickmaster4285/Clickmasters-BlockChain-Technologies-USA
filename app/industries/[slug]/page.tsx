// app/industries/[slug]/page.tsx

import { createPageMetadata } from "@/lib/cms/page-metadata";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import industriesData from "@/data/industries";
import IndustryDetailPage from "@/components/industries/IndustryDetailPage";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageSchema } from "@/lib/structured-data";
import RelatedLinks from "@/components/RelatedLinks";
import { createMetadata } from "@/config/metadata";
import ContentPage from "@/components/content-page/ContentPage";
import { getContentPage } from "@/data/content-pages";

type ContentBlock =
  | {
      type: "featuredAnswer";
      text: string;
    }
  | {
      type: "heading";
      text: string;
    }
  | {
      type: "subheading";
      text: string;
    }
  | {
      type: "paragraph";
      text: string;
    }
  | {
      type: "list";
      items: string[];
    }
  | {
      type: "table";
      headers: string[];
      rows: string[][];
    }
  | {
      type: "code";
      text: string;
    };

export type IndustryData = {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  hero: {
    badge: string;
    title: string;
    description: string;
  };
  credibility: string[];
  content: ContentBlock[];
  faqs: {
    question: string;
    answer: string;
  }[];
  cta: {
    title: string;
    description: string;
    primaryText: string;
    secondaryText: string;
  };
};

const industries = industriesData as IndustryData[];

/** "[anchor](/path)" -> "anchor", for plain-text contexts such as JSON-LD. */
function stripInlineLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");
}

type PageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return industries.map((industry) => ({
    slug: industry.slug,
  }));
}

// Every industry page is generated above. Unknown slugs must return a real
// 404: with loading.tsx streaming, a notFound() at request time would otherwise
// be sent as a soft 404 (HTTP 200 + noindex).
export const dynamicParams = false;

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  // Industries rebuilt from /content use the shared content-page layout.
  const contentPage = getContentPage(`/industries/${slug}`);
  if (contentPage) {
    return createPageMetadata({
      title: contentPage.meta.title,
      description: contentPage.meta.description,
      path: contentPage.path,
      image: contentPage.ogImage?.src ?? contentPage.hero.image.src,
      type: "website",
    });
  }

  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    return {
      title: "Industry Not Found",
    };
  }

  return createPageMetadata({
    title: industry.title,
    description: industry.excerpt,
    path: `/industries/${industry.slug}`,
    image: industry.image,
    type: "article",
  });
}

export default async function IndustrySlugPage({ params }: PageProps) {
  const { slug } = await params;

  const contentPage = getContentPage(`/industries/${slug}`);
  if (contentPage) {
    return (
      <ContentPage
        page={contentPage}
        relatedType="industries"
        relatedSlug={slug}
      />
    );
  }

  const industry = industries.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  const relatedIndustries = industries
    .filter(
      (item) =>
        item.slug !== industry.slug && item.category === industry.category,
    )
    .slice(0, 3);

  const fallbackRelated = industries
    .filter((item) => item.slug !== industry.slug)
    .slice(0, 3);

  return (
    <>
      <JsonLd
        data={faqPageSchema(
          industry.faqs.map((faq) => ({
            question: faq.question,
            answer: stripInlineLinks(faq.answer),
          })),
        )}
      />
      <IndustryDetailPage
        industry={industry}
        relatedIndustries={
          relatedIndustries.length > 0 ? relatedIndustries : fallbackRelated
        }
        relatedLinks={<RelatedLinks type="industries" slug={industry.slug} />}
      />
    </>
  );
}
