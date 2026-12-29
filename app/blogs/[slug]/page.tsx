// app/blogs/[slug]/page.tsx
// Blog post: content-page body (built from /content) in the editorial blog
// layout. A post exists when it has both a data/blogs.ts entry and a content
// page registered at /blogs/<slug>.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import { notFound } from "next/navigation";

import BlogPost from "@/components/blog/BlogPost";
import { getContentPage } from "@/data/content-pages";
import { getAllBlogs, getBlogBySlug } from "@/data/blogs";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getAllBlogs()
    .filter((b) => getContentPage(`/blogs/${b.slug}`))
    .map((b) => ({ slug: b.slug }));
}

// Unknown slugs return a real 404 (see app/industries/[slug]/page.tsx).
export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const page = getContentPage(`/blogs/${slug}`);
  if (!page || !getBlogBySlug(slug)) return {};
  return createPageMetadata({
    title: page.meta.title,
    description: page.meta.description,
    path: page.path,
    image: page.ogImage?.src ?? page.hero.image.src,
    type: "article",
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const page = getContentPage(`/blogs/${slug}`);
  const meta = getBlogBySlug(slug);
  if (!page || !meta) return notFound();

  // Hand-picked related posts when the entry lists them, else the first posts.
  const candidates = meta.related
    ? meta.related.flatMap((s) => getBlogBySlug(s) ?? [])
    : getAllBlogs();
  const more = candidates
    .filter((b) => b.slug !== slug)
    .flatMap((b) => {
      const p = getContentPage(`/blogs/${b.slug}`);
      return p
        ? [{ meta: b, title: p.titleText, image: p.hero.image.src }]
        : [];
    })
    .slice(0, 3);

  return <BlogPost page={page} meta={meta} more={more} />;
}
