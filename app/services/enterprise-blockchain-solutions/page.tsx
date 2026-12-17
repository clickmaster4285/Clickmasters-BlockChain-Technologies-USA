import { notFound } from "next/navigation";
import ContentPage from "@/components/content-page/ContentPage";
import { getContentPage } from "@/data/content-pages";
import { createPageMetadata } from "@/lib/cms/page-metadata";

// Moved from /service/enterprise-blockchain-solutions (301, see
// config/content-redirects.json and lib/moved-service-urls.ts).
const SLUG = "enterprise-blockchain-solutions";
const PATH = `/services/${SLUG}`;

export function generateMetadata() {
  const page = getContentPage(PATH);
  if (!page) return {};
  return createPageMetadata({
    title: page.meta.title,
    description: page.meta.description,
    path: page.path,
    image: page.ogImage?.src ?? page.hero.image.src,
    type: "website",
  });
}

export default function EnterpriseBlockchainSolutionsPage() {
  const page = getContentPage(PATH);
  if (!page) return notFound();
  return <ContentPage page={page} relatedType="service" relatedSlug={SLUG} />;
}
