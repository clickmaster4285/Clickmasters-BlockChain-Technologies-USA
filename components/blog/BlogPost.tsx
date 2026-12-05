// Editorial "magazine" layout for /blogs/<slug>, deliberately distinct from the
// card-based ContentPage used by service, industry and pillar pages: warm paper
// background, serif headlines, a narrow reading column, a hairline table of
// contents on the left and a sticky "Services in this guide" rail on the right
// that links the post to the service pages it supports.
import Link from "next/link";
import { Newsreader } from "next/font/google";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import { articleSchema, breadcrumbSchema, faqPageSchema } from "@/lib/structured-data";
import type { Block, ContentPageData, Inline } from "@/data/content-pages";
import type { BlogMeta } from "@/data/blogs";
import { Blocks, CtaButtons, Figure, Inlines } from "@/components/content-page/Blocks";

import BlogToc from "./BlogToc";

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-blog-serif",
  display: "swap",
});

const plain = (nodes: Inline[]): string =>
  nodes.map((n) => ("v" in n ? n.v : plain(n.c))).join("");

const tocLabel = (title: string) => {
  const short = title.split(/:\s|\s—\s|\?\s/)[0];
  return short.length > 12 ? short.replace(/\?$/, "") : title;
};

export function formatBlogDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Prose styling for the reading column (applies to the shared Blocks output). */
const prose =
  "[&_p]:text-[1.1rem] [&_p]:leading-[1.85] [&_p]:text-stone-700 " +
  "[&_li]:text-[1.05rem] [&_li]:leading-8 [&_li]:text-stone-700 " +
  "[&_h3]:font-(family-name:--font-blog-serif) [&_h3]:font-semibold [&_h3]:text-[1.45rem] [&_h3]:tracking-normal [&_h3]:text-stone-900 " +
  "[&_h4]:text-stone-900 " +
  "[&_p_a]:text-amber-800 [&_p_a]:underline [&_p_a]:decoration-amber-600/40 [&_p_a]:underline-offset-4 hover:[&_p_a]:decoration-amber-600 " +
  "[&_li_a]:text-amber-800 [&_li_a]:underline [&_li_a]:decoration-amber-600/40 [&_li_a]:underline-offset-4 " +
  "[&_td_a]:text-amber-800 [&_td_a]:underline [&_td_a]:underline-offset-4 " +
  "[&_figure]:my-10";

const dropCap =
  "[&>p:first-of-type]:first-letter:float-left [&>p:first-of-type]:first-letter:mr-3 [&>p:first-of-type]:first-letter:mt-1 " +
  "[&>p:first-of-type]:first-letter:font-(family-name:--font-blog-serif) [&>p:first-of-type]:first-letter:text-[4.4rem] " +
  "[&>p:first-of-type]:first-letter:font-semibold [&>p:first-of-type]:first-letter:leading-[0.8] [&>p:first-of-type]:first-letter:text-amber-700";

function ServicesRail({ meta }: { meta: BlogMeta }) {
  return (
    <div className="rounded-2xl border border-stone-200 bg-white/80 p-5 shadow-[0_1px_0_rgba(0,0,0,0.03)]">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-stone-500">
        Services in this guide
      </p>
      <ol className="mt-4 divide-y divide-stone-200">
        {meta.services.map((s, i) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="group flex gap-3 py-3 outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60"
            >
              <span className="font-(family-name:--font-blog-serif) text-lg italic leading-6 text-amber-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-1 text-sm font-semibold text-stone-900 group-hover:text-amber-800">
                  {s.label}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </span>
                <span className="mt-0.5 block text-xs leading-5 text-stone-500">
                  {s.desc}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ol>
      <Link
        href="/contact"
        className="mt-4 flex items-center justify-between rounded-xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-stone-800"
      >
        Talk to an engineer
        <ArrowRight aria-hidden="true" className="h-4 w-4 text-amber-400" />
      </Link>
    </div>
  );
}

function KeyTakeaways({ blocks }: { blocks: Block[] }) {
  return (
    <aside className="my-12 rounded-r-2xl border-l-4 border-amber-600 bg-amber-50/70 px-6 py-6 md:px-8">
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-amber-800">
        Key takeaways
      </p>
      <div className={`[&>*:first-child]:mt-3 ${prose}`}>
        <Blocks blocks={blocks} />
      </div>
    </aside>
  );
}

export default function BlogPost({
  page,
  meta,
  more,
}: {
  page: ContentPageData;
  meta: BlogMeta;
  /** Other posts for "Keep reading". */
  more: { meta: BlogMeta; title: string }[];
}) {
  const main = page.sections.filter((s) => !s.kind);
  const faq = page.sections.find((s) => s.kind === "faq");
  const cta = page.sections.find((s) => s.kind === "cta");
  const related = page.sections.filter((s) => s.kind === "related");

  // Hero: the first paragraph is the standfirst; the "at a glance" quote
  // becomes Key takeaways; CTA buttons and short trust chips are left to the
  // closing call to action; anything else opens the article.
  const glance = page.hero.blocks.find((b) => b.t === "quote");
  const standfirst = page.hero.blocks.find((b) => b.t === "p");
  const intro = page.hero.blocks.filter(
    (b) =>
      b !== standfirst &&
      b.t !== "quote" &&
      b.t !== "cta" &&
      !(b.t === "ul" && b.items.every((it) => plain(it.c).length <= 40)),
  );

  const toc = [
    ...main.map((s) => ({ id: s.id, label: tocLabel(plain(s.title)) })),
    ...(faq ? [{ id: faq.id, label: "FAQ" }] : []),
  ];
  const crumbs = [...page.breadcrumb, { name: page.navLabel, path: page.path }];

  const relatedLinks = related.flatMap((r) =>
    r.blocks.flatMap((b) =>
      b.t === "ul"
        ? b.items.flatMap((it) => {
            const a = it.c.find((n) => n.t === "a");
            return a && a.t === "a" ? [{ label: plain(a.c), href: a.href }] : [];
          })
        : [],
    ),
  );

  return (
    <div className={`${serif.variable} min-h-screen bg-[#faf7f2] text-stone-900`}>
      <Navbar />
      <JsonLd
        data={[
          articleSchema({
            type: "BlogPosting",
            headline: page.titleText,
            description: page.meta.description,
            path: page.path,
            image: page.ogImage?.src ?? page.hero.image.src,
            datePublished: meta.datePublished,
            dateModified: meta.dateModified,
            author: meta.author,
          }),
          breadcrumbSchema(crumbs),
          faqPageSchema(page.faq.map((f) => ({ question: f.q, answer: f.text }))),
        ]}
      />

      <main className="pt-28 md:pt-32">
        {/* Masthead */}
        <header className="site-container px-6">
          <nav aria-label="Breadcrumb" className="mx-auto max-w-4xl">
            <ol className="flex flex-wrap items-center justify-center gap-2 text-xs text-stone-500">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden="true">/</span>}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="hover:text-amber-800">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-stone-700">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <div className="mx-auto mt-8 max-w-4xl text-center">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-700">
              {meta.category}
              <span className="mx-2 text-stone-400">·</span>
              <span className="text-stone-500">{meta.readMinutes} min read</span>
            </p>
            <h1 className="mt-5 font-(family-name:--font-blog-serif) text-[2.4rem] font-medium leading-[1.08] tracking-[-0.01em] text-stone-950 md:text-6xl">
              <Inlines nodes={page.title} />
            </h1>
            {standfirst && standfirst.t === "p" && (
              <p className="mx-auto mt-6 max-w-3xl font-(family-name:--font-blog-serif) text-xl leading-relaxed text-stone-600 md:text-[1.4rem] [&_a]:text-amber-800 [&_a]:underline [&_a]:underline-offset-4">
                <Inlines nodes={standfirst.c} />
              </p>
            )}
            <div className="mt-8 flex items-center justify-center gap-3 text-sm text-stone-600">
              <span
                aria-hidden="true"
                className="grid h-10 w-10 place-items-center rounded-full bg-stone-900 font-mono text-xs font-semibold text-amber-400"
              >
                CM
              </span>
              <span className="text-left leading-5">
                <span className="block font-semibold text-stone-900">
                  {meta.author}
                </span>
                <span>
                  <time dateTime={meta.datePublished}>
                    {formatBlogDate(meta.datePublished)}
                  </time>
                  {meta.dateModified && meta.dateModified !== meta.datePublished && (
                    <>
                      {" · Updated "}
                      <time dateTime={meta.dateModified}>
                        {formatBlogDate(meta.dateModified)}
                      </time>
                    </>
                  )}
                </span>
              </span>
            </div>
          </div>

          <div className="mx-auto mt-12 max-w-6xl [&_figure]:my-0 [&_figure]:rounded-[1.75rem]">
            <Figure block={page.hero.image} priority />
          </div>
        </header>

        {/* Body */}
        <div className="site-container grid items-start gap-12 px-6 py-16 lg:grid-cols-[200px_minmax(0,1fr)] lg:py-20 xl:grid-cols-[200px_minmax(0,1fr)_270px]">
          <aside className="hidden self-stretch lg:block">
            <div className="sticky top-28">
              <BlogToc items={toc} />
            </div>
          </aside>

          <article className="mx-auto w-full min-w-0 max-w-[46rem]">
            {intro.length > 0 && (
              <div className={`[&>*:first-child]:mt-0 ${prose} ${dropCap}`}>
                <Blocks blocks={intro} />
              </div>
            )}

            {glance && glance.t === "quote" && <KeyTakeaways blocks={glance.blocks} />}

            {/* On smaller screens the services rail sits in the flow. */}
            <div className="my-10 xl:hidden">
              <ServicesRail meta={meta} />
            </div>

            {main.map((s, i) => (
              <section
                key={s.id}
                id={s.id}
                className={`scroll-mt-28 ${i === 0 && intro.length === 0 ? "" : "mt-16"}`}
              >
                <h2 className="border-t border-stone-300 pt-10 font-(family-name:--font-blog-serif) text-[2rem] font-medium leading-tight tracking-[-0.01em] text-stone-950 md:text-[2.4rem]">
                  <Inlines nodes={s.title} />
                </h2>
                <div
                  className={`[&>*:first-child]:mt-5 ${prose} ${
                    i === 0 && intro.length === 0 ? dropCap : ""
                  }`}
                >
                  <Blocks blocks={s.blocks} />
                </div>
              </section>
            ))}

            {faq && (
              <section id={faq.id} className="mt-20 scroll-mt-28">
                <h2 className="border-t border-stone-300 pt-10 font-(family-name:--font-blog-serif) text-[2rem] font-medium leading-tight text-stone-950 md:text-[2.4rem]">
                  <Inlines nodes={faq.title} />
                </h2>
                <div className="mt-6 divide-y divide-stone-300 border-y border-stone-300">
                  {page.faq.map((f) => (
                    <details key={f.q} className="group py-1">
                      <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-4 [&::-webkit-details-marker]:hidden">
                        <h3 className="font-(family-name:--font-blog-serif) text-xl leading-snug text-stone-900">
                          {f.q}
                        </h3>
                        <Plus
                          aria-hidden="true"
                          className="mt-1 h-5 w-5 shrink-0 text-amber-700 transition-transform group-open:rotate-45"
                        />
                      </summary>
                      <div className={`pb-4 [&>*:first-child]:mt-0 ${prose}`}>
                        <Blocks blocks={f.a} />
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Byline card */}
            <div className="mt-16 flex items-start gap-4 rounded-2xl border border-stone-200 bg-white/70 p-6">
              <span
                aria-hidden="true"
                className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-stone-900 font-mono text-sm font-semibold text-amber-400"
              >
                CM
              </span>
              <div>
                <p className="font-semibold text-stone-900">{meta.author}</p>
                <p className="mt-1 text-sm leading-6 text-stone-600">
                  Engineers and architects at Clickmasters, building blockchain
                  systems since 2014. Read more about{" "}
                  <Link
                    href="/service/blockchain-engineering"
                    className="text-amber-800 underline underline-offset-4"
                  >
                    how we engineer blockchain products
                  </Link>
                  .
                </p>
              </div>
            </div>
          </article>

          <aside className="hidden self-stretch xl:block">
            <div className="sticky top-28">
              <ServicesRail meta={meta} />
            </div>
          </aside>
        </div>

        {/* Closing call to action */}
        {cta && (
          <section id={cta.id} className="bg-stone-950 text-white">
            <div className="site-container px-6 py-16 md:py-20">
              <div className="mx-auto max-w-3xl text-center [&_p]:text-stone-300 [&_li]:text-stone-300 [&_a]:text-amber-400 [&_strong]:text-white">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-amber-400">
                  Next step
                </p>
                <h2 className="mt-4 font-(family-name:--font-blog-serif) text-3xl font-medium leading-tight md:text-5xl">
                  <Inlines nodes={cta.title} />
                </h2>
                {cta.blocks.map((b, i) =>
                  b.t === "cta" ? (
                    <div key={i} className="mt-8 flex flex-col items-center gap-4">
                      <CtaButtons links={b.links} dark />
                      {b.rest.length > 0 && (
                        <p className="text-sm">
                          <Inlines nodes={b.rest} />
                        </p>
                      )}
                    </div>
                  ) : (
                    <div key={i} className="text-left md:text-center">
                      <Blocks blocks={[b]} />
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>
        )}

        {/* Keep reading */}
        {(relatedLinks.length > 0 || more.length > 0) && (
          <section className="site-container px-6 py-16 md:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="font-(family-name:--font-blog-serif) text-3xl font-medium text-stone-950 md:text-4xl">
                Keep reading
              </h2>
              {more.length > 0 && (
                <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {more.map((m) => (
                    <li key={m.meta.slug}>
                      <Link
                        href={`/blogs/${m.meta.slug}`}
                        className="group block h-full rounded-2xl border border-stone-200 bg-white p-6 transition-shadow hover:shadow-md"
                      >
                        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-amber-700">
                          {m.meta.category} · {m.meta.readMinutes} min
                        </p>
                        <p className="mt-3 font-(family-name:--font-blog-serif) text-xl leading-snug text-stone-900 group-hover:text-amber-800">
                          {m.title}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-stone-600">
                          {m.meta.excerpt}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {relatedLinks.length > 0 && (
                <ul className="mt-8 grid gap-x-10 border-t border-stone-300 sm:grid-cols-2 lg:grid-cols-3">
                  {relatedLinks.map((l) => (
                    <li key={l.href} className="border-b border-stone-300">
                      <Link
                        href={l.href}
                        className="group flex items-center justify-between gap-3 py-4 text-[15px] font-medium text-stone-800 hover:text-amber-800"
                      >
                        {l.label}
                        <ArrowUpRight
                          aria-hidden="true"
                          className="h-4 w-4 shrink-0 text-stone-400 group-hover:text-amber-700"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        )}
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}
