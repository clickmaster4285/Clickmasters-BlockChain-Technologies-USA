// components/hub/HubHero.tsx
// Shared look for the Insights hub pages (Blog, Guides, Comparisons, News,
// Cost, Tools, FAQs, ...): navy hero with a faint grid and amber glow, then a
// light #fafafa body with white cards. Use HubHero at the top of the page and
// HubCTA as the closing bar so every hub in the Insights menu matches.
import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight } from "lucide-react";

export type HubCrumb = { label: string; href?: string };

export type HubHeroProps = {
  /** Trail after "Home"; the last item is the current page. */
  breadcrumbs: HubCrumb[];
  pill: string;
  title: ReactNode;
  lead: ReactNode;
  stats?: { value: string; label: string }[];
  /** In-page jump links shown as chips under the lead. */
  sections?: { href: string; label: string }[];
  /** Extra hero content (search box, buttons) rendered under the chips. */
  children?: ReactNode;
};

/** Page wrapper class for hub pages: light body, dark text. */
export const HUB_PAGE_CLASS = "min-h-screen bg-[#fafafa] text-text-primary";

/** Standard white card used across hub pages. */
export const HUB_CARD_CLASS =
  "group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-amber-base/40 hover:shadow-md";

/** Section heading / intro classes used across hub pages. */
export const HUB_H2_CLASS =
  "text-2xl font-extrabold tracking-tight md:text-3xl";
export const HUB_INTRO_CLASS = "mt-3 max-w-3xl leading-7 text-text-secondary";
export const HUB_KICKER_CLASS =
  "text-xs font-bold uppercase tracking-[0.14em] text-amber-700";

export default function HubHero({
  breadcrumbs,
  pill,
  title,
  lead,
  stats,
  sections,
  children,
}: HubHeroProps) {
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
      <div className="site-container relative px-6">
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-400">
            <li>
              <Link
                href="/"
                prefetch={false}
                className="transition-colors hover:text-amber-light"
              >
                Home
              </Link>
            </li>
            {breadcrumbs.map((c, i) => {
              const last = i === breadcrumbs.length - 1;
              return (
                <li
                  key={`${c.label}-${i}`}
                  className="flex items-center gap-1.5"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                  {last || !c.href ? (
                    <span
                      aria-current={last ? "page" : undefined}
                      className={last ? "text-slate-200" : undefined}
                    >
                      {c.label}
                    </span>
                  ) : (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-amber-light"
                    >
                      {c.label}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <p className="inline-flex items-center gap-2 rounded-full border border-amber-light/30 bg-amber-light/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-light">
          <span
            className="h-1.5 w-1.5 rounded-full bg-amber-light"
            aria-hidden="true"
          />
          {pill}
        </p>
        <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
          {title}
        </h1>
        <div className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
          {lead}
        </div>

        {stats && stats.length > 0 && (
          <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="text-sm text-slate-400">{s.label}</dt>
                <dd className="text-3xl font-extrabold text-amber-light">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {sections && sections.length > 0 && (
          <nav aria-label="Sections on this page" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {sections.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="inline-flex rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1.5 text-sm text-slate-200 transition-colors hover:border-amber-light/50 hover:text-amber-light"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}

/** Dark closing bar with the strategy-call button. */
export function HubCTA({
  text = "Have a project in mind? Talk it through with an engineer.",
  href = "/contact",
  button = "Book a Free Strategy Call",
  className = "",
}: {
  text?: string;
  href?: string;
  button?: string;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col items-start gap-4 rounded-2xl bg-[#0a1020] p-6 text-white sm:flex-row sm:items-center sm:justify-between md:p-8 ${className}`}
    >
      <p className="text-lg font-semibold">{text}</p>
      <Link
        href={href}
        className="inline-flex shrink-0 items-center gap-2 rounded-full bg-amber-base px-5 py-2.5 font-semibold text-[#0a1020] transition-colors hover:bg-amber-light"
      >
        {button}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </div>
  );
}
