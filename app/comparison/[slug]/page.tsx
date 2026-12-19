import { createPageMetadata } from "@/lib/cms/page-metadata";
import { withReviewedDate } from "@/lib/reviewed-date";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import ComparisonHero from "@/components/comparison/ComparisonHero";
import ComparisonArticle from "@/components/comparison/ComparisonArticle";
import ComparisonSidebar from "@/components/comparison/ComparisonSidebar";
import ComparisonCTA from "@/components/comparison/ComparisonCTA";
import ComparisonFAQ from "@/components/comparison/ComparisonFAQ";
import { createMetadata } from "@/config/metadata";
import {
  estimateReadTime,
  getAllComparisonArticles,
  getComparisonArticleBySlug,
  getRelatedComparisons,
} from "@/lib/comparison";
import RelatedLinks from "@/components/RelatedLinks";
import { getListingHref } from "@/lib/listing-pagination";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, faqPageSchema } from "@/lib/structured-data";
import KeywordSupplement from "@/components/keyword-supplement/KeywordSupplement";
import { withSupplementFaqs } from "@/lib/keyword-supplement";
import ContentPage from "@/components/content-page/ContentPage";
import { getContentPage } from "@/data/content-pages";

// Every slug comes from the data file and is pre-rendered at build time;
// unknown slugs 404 without rendering. Pages refresh in the background once a
// day (matches CMS_REVALIDATE_SECONDS, the ERP/CMS overlay cache; segment
// config must be a literal), never per request. ERP edits revalidate by tag.
export const dynamicParams = false;
export const revalidate = 86400;

export async function generateStaticParams() {
  return getAllComparisonArticles().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = withReviewedDate(getComparisonArticleBySlug(slug), `/comparison/${slug}`);

  if (!article) return {};

  // Comparisons rebuilt as content pages (from /content) use the content-page
  // metadata (same pattern as /tools, /howto, /listicles and /resources).
  const contentPage = getContentPage(`/comparison/${slug}`);
  if (contentPage) {
    return createPageMetadata({
      title: contentPage.meta.title,
      description: contentPage.meta.description,
      path: contentPage.path,
      image: contentPage.ogImage?.src ?? contentPage.hero.image.src,
      type: "article",
    });
  }

  return createPageMetadata({
    title: article.title,
    description:
      article.excerpt ||
      article.hero?.description ||
      "Blockchain comparison and decision guide.",
    path: `/comparison/${article.slug || slug}`,
    type: "article",
  });
}

export default async function SingleComparisonPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const article = withReviewedDate(getComparisonArticleBySlug(slug), `/comparison/${slug}`);

  if (!article) return notFound();

  // A content page registered at this path takes precedence over the legacy
  // comparison template.
  const contentPage = getContentPage(`/comparison/${slug}`);
  if (contentPage) {
    return (
      <ContentPage
        page={contentPage}
        relatedType="comparison"
        relatedSlug={slug}
      />
    );
  }

  const readTime = estimateReadTime(article.content);
  const related = getRelatedComparisons(slug, 4);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        data={[
          // Article schema with the same dates the hero shows (Dec 2026
          // audit PF-07: only the content-page comparison had it).
          articleSchema({
            headline: article.title,
            description: article.excerpt || article.hero?.description,
            path: `/comparison/${article.slug || slug}`,
            image: article.image,
            datePublished: article.date,
            dateModified: article.dateModified || article.date,
            author: article.author,
          }),
          faqPageSchema(
            withSupplementFaqs(article.faqs, `/comparison/${slug}`),
          ),
        ]}
      />

      <main className="relative overflow-clip bg-gradient-to-b from-bg-base via-surface/40 to-bg-base pt-32 pb-24">
        <div className="pointer-events-none absolute left-[-14rem] top-[-10rem] h-[32rem] w-[32rem] rounded-full bg-amber-base/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[-12rem] top-80 h-[28rem] w-[28rem] rounded-full bg-amber-base/10 blur-3xl" />

        <section className="site-container relative px-6">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-silver">
            <Link href="/" prefetch={false} className="hover:text-amber-base">
              Home
            </Link>
            <span>/</span>
            <Link href="/comparison" className="hover:text-amber-base">
              Comparisons
            </Link>
            <span>/</span>
            <span className="text-silver-light">{article.title}</span>
            <Link
              href={getListingHref("comparison", article.slug)}
              className="ml-auto hover:text-amber-base"
            >
              ← Back to the comparison list
            </Link>
          </nav>

          <ComparisonHero article={article} readTime={readTime} />

          <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 space-y-8">
              <ComparisonArticle
                article={article}
                showFaq={false}
                showBottomCta={false}
              />
              <KeywordSupplement path={`/comparison/${slug}`} />
            </div>

            <ComparisonSidebar
              article={article}
              related={related}
              readTime={readTime}
            />
          </section>
          <ComparisonFAQ article={article} />

          <div className="mt-8">
            {" "}
            {/* mt-8 ka matlab hai margin-top: 2rem */}
            <ComparisonCTA
              cta={{
                text: article.cta?.primaryText || "Book a Free Strategy Call",
                href: "/contact",
                primary: true,
              }}
              title={
                article.cta?.title ||
                "Ready to make the right technical decision?"
              }
              description={
                article.cta?.description ||
                "We can help you choose the right chain, architecture, smart contract strategy, and launch plan."
              }
            />
          </div>
        </section>
        <RelatedLinks type="comparison" slug={slug} />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
