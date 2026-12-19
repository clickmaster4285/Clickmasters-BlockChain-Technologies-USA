// app/blogs/page.tsx
// Blog index in the site's standard style: dark hero, then the newest post as
// a featured card and the rest in a grid. Below the grid: a reading guide by
// goal, the topic pillars the posts support, and a short FAQ.
import { createPageMetadata } from "@/lib/cms/page-metadata";
import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";

import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogCard } from "@/components/blog/BlogPost";
import { JsonLd } from "@/components/seo/JsonLd";
import { getContentPage } from "@/data/content-pages";
import { getAllBlogs } from "@/data/blogs";
import { faqPageSchema } from "@/lib/schema-primitives";

/** Reader goal → the post that answers it. Posts missing from data are skipped. */
const READING_GUIDE = [
  {
    goal: "New to blockchain development",
    slug: "what-is-blockchain-development",
    why: "What the work involves, the main types of blockchain development and who builds it.",
  },
  {
    goal: "Choosing a network",
    slug: "how-to-choose-the-right-blockchain",
    why: "Five decisions, nine selection criteria and a scoring matrix you can reuse.",
  },
  {
    goal: "Setting a budget",
    slug: "blockchain-development-cost-factors",
    why: "Where a budget goes, what moves the price and three sample budgets, line by line.",
  },
  {
    goal: "Deciding if blockchain fits",
    slug: "blockchain-vs-traditional-software-development",
    why: "Where blockchain projects differ from normal software, and when traditional software is the better choice.",
  },
  {
    goal: "Looking for use cases in your sector",
    slug: "how-blockchain-is-transforming-industries",
    why: "Sector by sector: where blockchain is working, where it is still a pilot and where it failed.",
  },
  {
    goal: "Ready to build",
    slug: "how-to-build-a-blockchain-application",
    why: "One stablecoin escrow app taken from idea to mainnet in ten steps, with working code.",
  },
];

const TOPICS = [
  {
    label: "Blockchain Engineering",
    href: "/services/blockchain-engineering",
    desc: "Smart contracts, dApps, custom chains and integrations.",
  },
  {
    label: "Web3 and Digital Assets",
    href: "/services/web3-digital-assets",
    desc: "Tokens, NFTs, wallets, exchanges and DeFi products.",
  },
  {
    label: "Advisory and Security",
    href: "/services/blockchain-advisory-security",
    desc: "Consulting, audits and security reviews.",
  },
  {
    label: "Project Planning",
    href: "/services/blockchain-project-planning",
    desc: "Scoping, architecture and roadmap decisions.",
  },
];

const FAQS = [
  {
    q: "Who writes the ClickMasters blog?",
    a: "Posts are written by the ClickMasters blockchain team. Each post shows its publish date, its reading time and, when it changes, the date of its last update.",
  },
  {
    q: "Which article should I read first?",
    a: "If you are new to the topic, start with What Is Blockchain Development. If you already have a project in mind, read How to Choose the Right Blockchain and then the cost factors article before you talk to vendors.",
  },
  {
    q: "Is the code in the tutorials tested?",
    a: "Yes. The Solidity code in How to Build a Blockchain Application was compiled and its tests were run before the post was published, so you can follow along without fixing broken snippets.",
  },
  {
    q: "How is the blog different from the guides and research pages?",
    a: "The blog explains concepts and decisions in long-form articles. Blockchain Guides collects checklists and playbooks you can work through, and Research & Reports covers market, regulation and protocol analysis.",
  },
  {
    q: "Can I get advice on my own project?",
    a: "Yes. Book a free strategy call and we will talk through your idea, the right network and a realistic scope. There is no commitment.",
  },
];

export function generateMetadata() {
  return createPageMetadata({
    title: "Blockchain Development Blog",
    description:
      "Guides and explainers from ClickMasters engineers on blockchain development, smart contracts, Web3 products and enterprise blockchain.",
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
  const guide = READING_GUIDE.flatMap((g) => {
    const post = posts.find((p) => p.meta.slug === g.slug);
    return post ? [{ ...g, title: post.page.titleText }] : [];
  });
  const faqSchema = faqPageSchema(FAQS);

  return (
    <div className="min-h-screen bg-[#fafafa] text-text-primary">
      <Navbar />
      {faqSchema && <JsonLd data={faqSchema} />}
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
                  <Link href="/" prefetch={false} className="transition-colors hover:text-amber-light">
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
              ClickMasters Blog
            </p>
            <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
              Blockchain Development Blog
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              Plain-language guides from our engineers on how blockchain
              products are designed, built, secured and run. Each article
              answers one decision a business faces, from whether blockchain
              fits at all to what a build costs and how it ships.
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

        <section
          aria-labelledby="blog-reading-guide"
          className="border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container px-6">
            <h2
              id="blog-reading-guide"
              className="text-2xl font-extrabold tracking-tight md:text-3xl"
            >
              Where to Start: Read by Goal
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
              Not sure which article to open first? Pick the line that matches
              where you are in your project.
            </p>
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {guide.map((g, i) => (
                <li key={g.slug}>
                  <Link
                    href={`/blogs/${g.slug}`}
                    className="group flex h-full gap-4 rounded-2xl border border-slate-200 bg-[#fafafa] p-5 transition-colors hover:border-amber-base/50"
                  >
                    <span
                      aria-hidden="true"
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#0a1020] text-sm font-bold text-amber-light"
                    >
                      {i + 1}
                    </span>
                    <span>
                      <span className="block text-xs font-bold uppercase tracking-[0.14em] text-amber-700">
                        {g.goal}
                      </span>
                      <span className="mt-1.5 block font-bold leading-snug text-text-primary group-hover:text-amber-700">
                        {g.title}
                      </span>
                      <span className="mt-1.5 block text-sm leading-6 text-text-secondary">
                        {g.why}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="blog-topics" className="py-14 lg:py-20">
          <div className="site-container px-6">
            <h2
              id="blog-topics"
              className="text-2xl font-extrabold tracking-tight md:text-3xl"
            >
              Topics the Blog Covers
            </h2>
            <p className="mt-3 max-w-3xl leading-7 text-text-secondary">
              Every article links to the services it explains. Go straight to
              the service area if you already know what you need.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {TOPICS.map((t) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    className="group block h-full rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors hover:border-amber-base/50"
                  >
                    <span className="flex items-center justify-between font-bold text-text-primary group-hover:text-amber-700">
                      {t.label}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="mt-2 block text-sm leading-6 text-text-secondary">
                      {t.desc}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-text-secondary">
              Prefer checklists or analysis? See{" "}
              <Link
                href="/resources/blockchain-guides"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                blockchain guides and playbooks
              </Link>{" "}
              or{" "}
              <Link
                href="/resources/blockchain-research-reports"
                className="font-semibold text-text-primary underline decoration-amber-base underline-offset-4"
              >
                blockchain research and reports
              </Link>
              .
            </p>
          </div>
        </section>

        <section
          aria-labelledby="blog-faq"
          className="border-t border-slate-200 bg-white py-14 lg:py-20"
        >
          <div className="site-container max-w-4xl px-6">
            <h2
              id="blog-faq"
              className="text-2xl font-extrabold tracking-tight md:text-3xl"
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-8 divide-y divide-slate-200 rounded-2xl border border-slate-200">
              {FAQS.map((f) => (
                <details key={f.q} className="group p-5">
                  <summary className="cursor-pointer list-none font-bold text-text-primary marker:hidden">
                    <h3 className="inline text-base">{f.q}</h3>
                  </summary>
                  <p className="mt-3 leading-7 text-text-secondary">{f.a}</p>
                </details>
              ))}
            </div>
            <div className="mt-10 flex flex-col items-start gap-4 rounded-2xl bg-[#0a1020] p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8">
              <p className="text-lg font-semibold">
                Have a project in mind? Talk it through with an engineer.
              </p>
              <Link
                href="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
              >
                Book a Free Strategy Call
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
