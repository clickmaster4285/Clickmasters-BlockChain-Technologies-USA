// app/blogs/page.tsx
// Blog index in the site's standard style: dark hero, then the newest post as
// a featured card and the rest in a grid.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogCard } from "@/components/blog/BlogPost";
import { getContentPage } from "@/data/content-pages";
import { getAllBlogs } from "@/data/blogs";

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Development Blog",
    description:
      "Guides and explainers from Clickmasters engineers on blockchain development, smart contracts, Web3 products and enterprise blockchain.",
    path: "/blogs",
    type: "website",
  });
}

export default function BlogIndexPage() {
  const posts = getAllBlogs().flatMap((meta) => {
    const page = getContentPage(`/blogs/${meta.slug}`);
    return page ? [{ meta, page }] : [];
  });
  const [featured, ...rest] = posts;

  return (
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
      <Navbar />
      <main>
        <section className="relative overflow-hidden bg-[#0a1020] pb-16 pt-32 text-white md:pb-20 md:pt-36">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-amber-500/20 blur-[120px]"
          />
          <div className="site-container relative px-6">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex items-center gap-1.5 text-sm text-slate-400">
                <li>
                  <Link href="/" className="transition-colors hover:text-amber-light">
                    Home
                  </Link>
                </li>
                <li className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span aria-current="page" className="text-slate-200">
                    Blog
                  </span>
                </li>
              </ol>
            </nav>
            <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-light" aria-hidden="true" />
              Clickmasters Blog
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              Blockchain Development Blog
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Plain-language guides from our engineers on how blockchain
              products are designed, built, secured and run.
            </p>
          </div>
        </section>

        <div className="site-container px-6 py-14 lg:py-20">
          <h2 className="sr-only">All blockchain development articles</h2>
          {featured && (
            <BlogCard
              meta={featured.meta}
              title={featured.page.titleText}
              image={featured.page.hero.image.src}
              featured
            />
          )}

          {rest.length > 0 && (
            <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {rest.map(({ meta, page }) => (
                <li key={meta.slug}>
                  <BlogCard meta={meta} title={page.titleText} image={page.hero.image.src} />
                </li>
              ))}
            </ul>
          )}

          {posts.length === 0 && (
            <p className="text-text-secondary">New articles are on the way.</p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
