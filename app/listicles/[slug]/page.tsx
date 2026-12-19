import { createPageMetadata } from "@/lib/cms/page-metadata";
import { withReviewedDate } from "@/lib/reviewed-date";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import ListicleHero from "@/components/listicles/ListicleHero";
import ListicleContent from "@/components/listicles/ListicleContent";
import ListicleFAQ from "@/components/listicles/ListicleFAQ";
import ListicleCTA from "@/components/listicles/ListicleCTA";
import ListicleSidebar from "@/components/listicles/ListicleSidebar";
import { createMetadata } from "@/config/metadata";
import {
  estimateListicleReadTime,
  getAllListicles,
  getListicleBySlug,
  getListicleCta,
  getRelatedListicles,
} from "@/lib/listicles";
import RelatedLinks from "@/components/RelatedLinks";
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
  return getAllListicles().map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = withReviewedDate(getListicleBySlug(slug), `/listicles/${slug}`);

  if (!item) return {};

  // Listicles rebuilt as content pages (from /content) use the content-page
  // metadata (same pattern as /tools and /howto).
  const contentPage = getContentPage(`/listicles/${slug}`);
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
    title: item.title,
    description: item.excerpt || item.hero?.description || item.title,
    path: `/listicles/${item.slug || slug}`,
    type: "article",
  });
}

export default async function SingleListiclePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const item = withReviewedDate(getListicleBySlug(slug), `/listicles/${slug}`);

  if (!item) return notFound();

  // A content page registered at this path takes precedence over the legacy
  // listicle template.
  const contentPage = getContentPage(`/listicles/${slug}`);
  if (contentPage) {
    return (
      <ContentPage
        page={contentPage}
        relatedType="listicles"
        relatedSlug={slug}
      />
    );
  }

  const readTime = estimateListicleReadTime(item);
  const related = getRelatedListicles(slug, 4);
  const cta = getListicleCta(item);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <JsonLd
        data={[
          articleSchema({
            headline: item.title,
            description: item.excerpt || item.hero?.description,
            path: `/listicles/${item.slug || slug}`,
            image: item.image,
            datePublished: item.date,
            dateModified: item.dateModified || item.date,
            author: item.author,
          }),
          faqPageSchema(withSupplementFaqs(item.faqs, `/listicles/${slug}`)),
        ]}
      />

      <main className="relative overflow-clip bg-gradient-to-b from-bg-base via-surface/40 to-bg-base pt-32 pb-24">
        <div className="pointer-events-none absolute left-[-14rem] top-[-10rem] h-[32rem] w-[32rem] rounded-full bg-amber-base/10 blur-3xl" />
        <div className="pointer-events-none absolute right-[-12rem] top-80 h-[28rem] w-[28rem] rounded-full bg-amber-base/10 blur-3xl" />

        <section className="container relative mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-silver">
            <Link href="/" prefetch={false} className="hover:text-amber-base">
              Home
            </Link>
            <span>/</span>
            <Link href="/listicles" className="hover:text-amber-base">
              Listicles
            </Link>
            <span>/</span>
            <span className="text-silver-light">{item.title}</span>
          </nav>

          <ListicleHero item={item} readTime={readTime} />

          <section className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="min-w-0 space-y-8">
              <ListicleContent item={item} cta={cta} />
              <KeywordSupplement path={`/listicles/${slug}`} />
            </div>

            <ListicleSidebar
              item={item}
              related={related}
              readTime={readTime}
            />
          </section>

          <ListicleFAQ item={item} />

          <div className="mt-6">
            <ListicleCTA
              cta={cta}
              title={cta.title}
              description={cta.description}
            />
          </div>
        </section>
        <RelatedLinks type="listicles" slug={slug} />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
