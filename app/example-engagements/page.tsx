// app/example-engagements/page.tsx
// Content-driven page: copy lives in content/blockchain-example-engagements-seo/11-page-content.md.

import { notFound } from "next/navigation";

import ContentPage from "@/components/content-page/ContentPage";
import { getContentPage } from "@/data/content-pages";
import { createPageMetadata } from "@/lib/cms/page-metadata";

const PATH = "/example-engagements";

export async function generateMetadata() {
  const contentPage = getContentPage(PATH);
  if (!contentPage) return {};
  return createPageMetadata({
    title: contentPage.meta.title,
    description: contentPage.meta.description,
    path: PATH,
    image: contentPage.ogImage?.src ?? contentPage.hero.image.src,
  });
}

export default function Page() {
  const contentPage = getContentPage(PATH);
  if (!contentPage) notFound();
  return (
    <ContentPage page={contentPage} relatedType="case-studies" relatedSlug="" />
  );
}
