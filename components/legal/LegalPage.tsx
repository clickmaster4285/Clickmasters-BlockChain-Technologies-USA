import type { ReactNode } from "react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";

export type LegalSection = { id: string; heading: string; body: ReactNode };

/** Plain, readable layout shared by the privacy policy and terms of use. */
export function LegalPage({
  kicker,
  title,
  updated,
  intro,
  sections,
}: {
  kicker: string;
  title: string;
  /** Human-readable date, e.g. "7 December 2026". */
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-32 pb-24">
        <article className="site-container max-w-3xl px-6">
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-primary">
            {kicker}
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
            {title}
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: {updated}
          </p>
          <div className="mt-6 text-lg leading-8 text-muted-foreground">
            {intro}
          </div>

          <nav
            aria-label="Contents"
            className="mt-10 rounded-2xl border border-border bg-card/40 p-6"
          >
            <p className="text-sm font-semibold text-foreground">Contents</p>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-primary">
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {sections.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-12 scroll-mt-28">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {i + 1}. {s.heading}
              </h2>
              <div className="mt-4 space-y-4 leading-7 text-muted-foreground [&_a]:text-primary [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-foreground">
                {s.body}
              </div>
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
