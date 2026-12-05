// app/blogs/page.tsx
// Blog index in the same editorial style as the posts: the newest post as a
// cover story, the rest as a grid.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { Newsreader } from "next/font/google";
import { ArrowRight } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { formatBlogDate } from "@/components/blog/BlogPost";
import { getContentPage } from "@/data/content-pages";
import { getAllBlogs } from "@/data/blogs";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-blog-serif",
  display: "swap",
});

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
  const [cover, ...rest] = posts;

  return (
    <div className={`${serif.variable} min-h-screen bg-[#faf7f2] text-stone-900`}>
      <Navbar />
      <main className="pt-28 md:pt-32">
        <header className="site-container px-6">
          <div className="mx-auto max-w-6xl border-b border-stone-300 pb-10">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-700">
              The Clickmasters Blog
            </p>
            <h1 className="mt-4 font-(family-name:--font-blog-serif) text-5xl font-medium tracking-[-0.01em] text-stone-950 md:text-7xl">
              Notes on building blockchain
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
              Plain-language guides from our engineers on how blockchain
              products are designed, built, secured and run.
            </p>
          </div>
        </header>

        <div className="site-container px-6 py-14">
          <div className="mx-auto max-w-6xl">
            {cover && (
              <Link
                href={cover.page.path}
                className="group grid items-center gap-10 lg:grid-cols-[1.15fr_1fr]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cover.page.hero.image.src.replace(/\.webp$/, "-1920.webp")}
                  alt={cover.page.hero.image.alt}
                  width={cover.page.hero.image.w}
                  height={cover.page.hero.image.h}
                  className="h-auto w-full rounded-[1.75rem] border border-stone-200 shadow-[0_30px_60px_-30px_rgba(28,25,23,0.45)]"
                />
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-700">
                    {cover.meta.category} · {cover.meta.readMinutes} min read
                  </p>
                  <h2 className="mt-4 font-(family-name:--font-blog-serif) text-3xl font-medium leading-tight text-stone-950 group-hover:text-amber-800 md:text-[2.6rem]">
                    {cover.page.titleText}
                  </h2>
                  <p className="mt-4 text-lg leading-8 text-stone-600">
                    {cover.meta.excerpt}
                  </p>
                  <p className="mt-6 flex items-center gap-2 text-sm text-stone-500">
                    {cover.meta.author} ·{" "}
                    <time dateTime={cover.meta.datePublished}>
                      {formatBlogDate(cover.meta.datePublished)}
                    </time>
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-stone-900">
                    Read the guide
                    <ArrowRight
                      aria-hidden="true"
                      className="h-4 w-4 text-amber-700 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            )}

            {rest.length > 0 && (
              <ul className="mt-16 grid gap-x-8 gap-y-12 border-t border-stone-300 pt-12 md:grid-cols-2 lg:grid-cols-3">
                {rest.map(({ meta, page }) => (
                  <li key={meta.slug}>
                    <Link href={page.path} className="group block">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={page.hero.image.src.replace(/\.webp$/, "-1920.webp")}
                        alt=""
                        width={page.hero.image.w}
                        height={page.hero.image.h}
                        loading="lazy"
                        className="h-auto w-full rounded-2xl border border-stone-200"
                      />
                      <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-700">
                        {meta.category} · {meta.readMinutes} min
                      </p>
                      <h2 className="mt-2 font-(family-name:--font-blog-serif) text-2xl leading-snug text-stone-950 group-hover:text-amber-800">
                        {page.titleText}
                      </h2>
                      <p className="mt-2 text-sm leading-6 text-stone-600">
                        {meta.excerpt}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {posts.length === 0 && (
              <p className="text-stone-600">New articles are on the way.</p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
