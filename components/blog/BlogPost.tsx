// Blog post layout for /blogs/<slug>, built on the site's own design system so
// it matches the service, industry and pillar pages: dark navy hero with the
// grid texture and amber glow, Space Grotesk headings, white cards on #fafafa,
// sticky "On this page" contents. Blog-specific parts (byline, read time,
// "Services in this guide") use the same card and pill styles.
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  Clock3,
} from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import BackToTop from "@/components/ui/BackToTop";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  articleSchema,
  breadcrumbSchema,
  faqPageSchema,
} from "@/lib/structured-data";
import type { Block, ContentPageData, Inline } from "@/data/content-pages";
import type { BlogMeta, BlogReviewer } from "@/data/blogs";
import { Blocks, CtaButtons, Figure, Inlines } from "@/components/content-page/Blocks";
import ScrollReveal from "@/components/content-page/ScrollReveal";
import TableOfContents from "@/components/content-page/TableOfContents";
import { titleAlt } from "@/lib/alt-text";
import { company } from "@/config/company";

const plain = (nodes: Inline[]): string =>
  nodes.map((n) => ("v" in n ? n.v : plain(n.c))).join("");

/** Shortens long H2s for the table of contents ("A: B" → "A"). */
const tocLabel = (title: string) => {
  const short = title.split(/:\s|\s—\s/)[0];
  return short.length > 12 ? short : title;
};

export function formatBlogDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function Hero({
  page,
  meta,
  standfirst,
}: {
  page: ContentPageData;
  meta: BlogMeta;
  standfirst?: Extract<Block, { t: "p" }>;
}) {
  const crumbs = [...page.breadcrumb, { name: page.navLabel, path: page.path }];
  return (
    <section className="relative overflow-hidden bg-[#0a1020] pb-16 pt-32 text-white md:pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:48px_48px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-amber-500/20 blur-[120px]"
      />
      <div className="site-container relative grid items-center gap-12 px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <div>
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
              {crumbs.map((c, i) => (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />}
                  {i < crumbs.length - 1 ? (
                    <Link href={c.path} className="transition-colors hover:text-amber-light">
                      {c.name}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-slate-200">
                      {c.name}
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </nav>

          <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-light" aria-hidden="true" />
            {meta.category}
          </p>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight md:text-5xl">
            <Inlines nodes={page.title} />
          </h1>

          {standfirst && (
            <p className="mt-6 text-lg leading-8 text-slate-200 [&_a]:text-amber-light [&_strong]:font-semibold [&_strong]:text-white">
              <Inlines nodes={standfirst.c} />
            </p>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-300">
            <span className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="grid h-9 w-9 place-items-center rounded-full border border-amber-light/40 bg-amber-light/10 font-mono text-xs font-bold text-amber-light"
              >
                CM
              </span>
              <span className="font-semibold text-white">{meta.author}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4 text-amber-light" aria-hidden="true" />
              <time dateTime={meta.datePublished}>{formatBlogDate(meta.datePublished)}</time>
            </span>
            {meta.dateModified && meta.dateModified > meta.datePublished && (
              <span>
                Updated{" "}
                <time dateTime={meta.dateModified}>{formatBlogDate(meta.dateModified)}</time>
              </span>
            )}
            <span className="flex items-center gap-1.5">
              <Clock3 className="h-4 w-4 text-amber-light" aria-hidden="true" />
              {meta.readMinutes} min read
            </span>
          </div>
        </div>

        <div className="[&_figure]:my-0 [&_figure]:border-white/10">
          <Figure block={page.hero.image} priority />
        </div>
      </div>
    </section>
  );
}

/** The reviewer to show, if any. Sample entries appear in `next dev` only. */
function visibleReviewer(meta: BlogMeta) {
  const r = meta.reviewer;
  return r && (!r.sample || process.env.NODE_ENV === "development") ? r : undefined;
}

function ReviewerCard({ reviewer }: { reviewer: BlogReviewer }) {
  const initials = reviewer.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div
      id="reviewer"
      className="flex scroll-mt-28 items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <span
        aria-hidden="true"
        className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-amber-50 font-mono text-sm font-bold text-amber-700 ring-1 ring-amber-base/25"
      >
        {initials}
      </span>
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
          Reviewed by
        </p>
        <p className="mt-1 font-bold text-text-primary">{reviewer.name}</p>
        <p className="mt-0.5 text-sm text-text-secondary">
          {reviewer.role}
          {reviewer.profileUrl && (
            <>
              {" · "}
              <a
                href={reviewer.profileUrl}
                className="font-semibold text-amber-700 hover:text-amber-800"
                {...(reviewer.profileUrl.startsWith("http")
                  ? { target: "_blank", rel: "noopener" }
                  : {})}
              >
                Profile
              </a>
            </>
          )}
        </p>
        <p className="mt-2 text-sm leading-6 text-text-secondary">{reviewer.bio}</p>
      </div>
    </div>
  );
}

function ServicesCard({ meta }: { meta: BlogMeta }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-700">
        Services in this guide
      </p>
      <ul className="mt-4 space-y-1">
        {meta.services.map((s) => (
          <li key={s.href}>
            <Link
              href={s.href}
              className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-amber-50"
            >
              <span className="min-w-0">
                <span className="block text-sm font-semibold text-text-primary group-hover:text-amber-800">
                  {s.label}
                </span>
                <span className="mt-0.5 block text-xs leading-5 text-text-secondary">
                  {s.desc}
                </span>
              </span>
              <ArrowUpRight
                className="mt-0.5 h-4 w-4 shrink-0 text-silver-base group-hover:text-amber-600"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className="mt-4 flex items-center justify-center gap-2 rounded-full bg-amber-base px-4 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.7)] transition-transform hover:-translate-y-0.5"
      >
        Book a Free Strategy Call
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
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
  more: { meta: BlogMeta; title: string; image: string }[];
}) {
  const reviewer = visibleReviewer(meta);
  const main = page.sections.filter((s) => !s.kind);
  const faq = page.sections.find((s) => s.kind === "faq");
  const cta = page.sections.find((s) => s.kind === "cta");
  const related = page.sections.filter((s) => s.kind === "related");

  // Hero keeps the first paragraph; the "at a glance" quote becomes Key
  // takeaways; hero CTA buttons and short trust chips are left to the closing
  // call to action; anything else opens the article.
  const glance = page.hero.blocks.find((b) => b.t === "quote");
  const standfirst = page.hero.blocks.find(
    (b): b is Extract<Block, { t: "p" }> => b.t === "p",
  );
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
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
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
          // Same crumbs as the visible breadcrumb in <Hero>, so the leaf is
          // the post's navLabel rather than a name guessed from the slug.
          breadcrumbSchema([
            ...page.breadcrumb,
            { name: page.navLabel, path: page.path },
          ]),
          faqPageSchema(page.faq.map((f) => ({ question: f.q, answer: f.text }))),
        ]}
      />

      <main>
        <Hero page={page} meta={meta} standfirst={standfirst} />

        <div className="site-container px-6 py-14 lg:py-20">
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_280px] xl:grid-cols-[minmax(0,1fr)_320px]">
            <div className="min-w-0 w-full">
              {(intro.length > 0 || glance) && (
                <div className="mb-6 grid gap-6">
                  {intro.length > 0 && (
                    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:p-8 [&>*:first-child]:mt-0">
                      <Blocks blocks={intro} />
                    </div>
                  )}
                  {glance && glance.t === "quote" && (
                    <aside
                      id="summary"
                      className="scroll-mt-28 rounded-2xl border border-amber-base/25 bg-gradient-to-br from-amber-50 via-white to-white p-5 shadow-sm md:p-8"
                    >
                      <h2 className="text-xl font-extrabold tracking-tight text-text-primary md:text-2xl">
                        {meta.summaryTitle ?? "Key takeaways"}
                      </h2>
                      <div className="[&>*:first-child]:mt-4">
                        <Blocks blocks={glance.blocks} />
                      </div>
                    </aside>
                  )}
                </div>
              )}

              <details className="mb-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:hidden">
                <summary className="cursor-pointer text-sm font-bold uppercase tracking-[0.14em] text-amber-700">
                  On this page
                </summary>
                <ol className="mt-3 space-y-1.5 text-sm">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="text-text-secondary hover:text-amber-700">
                        {String(i + 1).padStart(2, "0")} · {t.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>

              <article className="space-y-6">
                {main.map((s, i) => (
                  <ScrollReveal
                    key={s.id}
                    id={s.id}
                    className="cp-sec"
                  >
                    <p className="cp-num">
                      {String(i + 1).padStart(2, "0")}
                    </p>
                    <h2 className="cp-h2">
                      <Inlines nodes={s.title} />
                    </h2>
                    <div className="[&>*:first-child]:mt-4">
                      <Blocks blocks={s.blocks} />
                    </div>
                  </ScrollReveal>
                ))}

                {/* Services card in the flow on screens without the sidebar. */}
                <div className="lg:hidden">
                  <ServicesCard meta={meta} />
                </div>

                {faq && (
                  <section id={faq.id} className="scroll-mt-28 border-t border-slate-200 pt-12">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
                      FAQ
                    </p>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-text-primary md:text-4xl">
                      <Inlines nodes={faq.title} />
                    </h2>
                    <div className="mt-8 space-y-3">
                      {page.faq.map((f, i) => (
                        <details
                          key={f.q}
                          className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition-colors open:border-amber-base/40"
                          {...(i === 0 ? { open: true } : {})}
                        >
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 [&::-webkit-details-marker]:hidden">
                            <h3 className="text-base font-semibold leading-6 text-text-primary md:text-lg">
                              {f.q}
                            </h3>
                            <ChevronDown
                              className="h-5 w-5 shrink-0 text-amber-600 transition-transform group-open:rotate-180"
                              aria-hidden="true"
                            />
                          </summary>
                          <div className="border-t border-slate-100 px-5 pb-2 [&>*:first-child]:mt-4">
                            <Blocks blocks={f.a} />
                          </div>
                        </details>
                      ))}
                    </div>
                  </section>
                )}

                {/* Byline */}
                <div className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0a1020] font-mono text-sm font-bold text-amber-light"
                  >
                    CM
                  </span>
                  <div>
                    <p className="font-bold text-text-primary">{meta.author}</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">
                      Engineers and architects at ClickMasters, building blockchain
                      systems since {company.foundingYear.value}. See{" "}
                      <Link
                        href="/services/blockchain-engineering"
                        className="font-semibold text-amber-700 hover:text-amber-800"
                      >
                        how we engineer blockchain products
                      </Link>
                      .
                    </p>
                    {meta.editorialNote && (
                      <p className="mt-3 text-sm leading-6 text-text-secondary">
                        {meta.editorialNote}
                        {!reviewer && " No individual reviewer is credited."} Found something out of date?{" "}
                        <Link
                          href="/contact"
                          className="font-semibold text-amber-700 hover:text-amber-800"
                        >
                          Tell us
                        </Link>{" "}
                        and we will check it.
                      </p>
                    )}
                  </div>
                </div>
                {reviewer && <ReviewerCard reviewer={reviewer} />}
              </article>
            </div>

            <aside className="hidden self-stretch lg:block">
              <div className="sticky top-28 z-20 flex max-h-[calc(100vh-8.5rem)] flex-col gap-5">
                <TableOfContents items={toc} fill />
                <div className="shrink-0">
                  <ServicesCard meta={meta} />
                </div>
              </div>
            </aside>
          </div>

          {cta && (
            <section
              id={cta.id}
              className="relative mt-20 scroll-mt-28 overflow-hidden rounded-[2rem] bg-[#0a1020] px-6 py-12 text-white md:px-14 md:py-16"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-amber-500/20 blur-[110px]"
              />
              <div className="relative max-w-3xl [&_li_a]:text-amber-light [&_p_a]:text-amber-light [&_strong]:text-white [&_li]:text-slate-300 [&_p]:text-slate-300">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-light">
                  Next step
                </p>
                <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
                  <Inlines nodes={cta.title} />
                </h2>
                {cta.blocks.map((b, i) =>
                  b.t === "cta" ? (
                    <div key={i} className="mt-8 flex flex-wrap items-center gap-4">
                      <CtaButtons links={b.links} dark />
                      {b.rest.length > 0 && (
                        <p className="text-sm">
                          <Inlines nodes={b.rest} />
                        </p>
                      )}
                    </div>
                  ) : (
                    <Blocks key={i} blocks={[b]} />
                  ),
                )}
              </div>
            </section>
          )}

          {more.length > 0 && (
            <section className="mt-14 border-t border-slate-200 pt-12">
              <h2 className="text-2xl font-extrabold tracking-tight text-text-primary">
                Keep reading
              </h2>
              <ul className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {more.map((m) => (
                  <li key={m.meta.slug}>
                    <BlogCard meta={m.meta} title={m.title} image={m.image} />
                  </li>
                ))}
              </ul>
            </section>
          )}

          {relatedLinks.length > 0 && (
            <section className="mt-14 border-t border-slate-200 pt-12">
              <h2 className="text-2xl font-extrabold tracking-tight text-text-primary">
                Related services and guides
              </h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {relatedLinks.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="group flex h-full items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-semibold text-text-primary shadow-sm transition-colors hover:border-amber-base/50 hover:text-amber-800"
                    >
                      {l.label}
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-silver-base group-hover:text-amber-600"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>

      <BackToTop />
      <Footer />
    </div>
  );
}

/** Post card used on /blogs and in "Keep reading". */
export function BlogCard({
  meta,
  title,
  image,
  featured = false,
}: {
  meta: BlogMeta;
  title: string;
  image: string;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blogs/${meta.slug}`}
      className={`group flex h-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md ${
        featured ? "flex-col lg:flex-row" : "flex-col"
      }`}
    >
      <div className={`bg-[#0a1020] ${featured ? "lg:w-[55%]" : ""}`}>
        {/* Hero diagrams ship as -1280/-1920 AVIF and -1280/-1920 WebP. A card is
            at most about 700px wide, so it no longer downloads the 1920px
            WebP (about 5 MB on /blogs before, Dec 2026 audit PF-06). Browsers
            without AVIF get the 1280px WebP only: the 1920px WebP is often over
            100 KB (Dec 2026 audit BCT-03). */}
        <picture>
          <source
            type="image/avif"
            srcSet={`${image.replace(/\.webp$/, "-1280.avif")} 1280w, ${image.replace(/\.webp$/, "-1920.avif")} 1920w`}
            sizes={
              featured
                ? "(min-width: 1024px) 55vw, 100vw"
                : "(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            }
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={image.replace(/\.webp$/, "-1280.webp")}
            alt={titleAlt(title, "cover image")}
            width={1920}
            height={1080}
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : undefined}
            decoding="async"
            className="aspect-[16/9] h-full w-full object-cover"
          />
        </picture>
      </div>
      <div className={`flex flex-1 flex-col p-6 ${featured ? "lg:justify-center lg:p-10" : ""}`}>
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-amber-700">
          {meta.category}
          <span className="h-1 w-1 rounded-full bg-amber-500" aria-hidden="true" />
          <span className="text-text-secondary">{meta.readMinutes} min read</span>
        </p>
        <h3
          className={`mt-3 font-extrabold leading-tight tracking-tight text-text-primary group-hover:text-amber-800 ${
            featured ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-text-secondary">{meta.excerpt}</p>
        <p className="mt-auto flex items-center gap-2 pt-5 text-sm font-semibold text-text-primary">
          Read the guide
          <ArrowRight
            className="h-4 w-4 text-amber-600 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </p>
      </div>
    </Link>
  );
}
