import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { primaryNav } from "@/components/landing/nav-config";
import { getContentPage } from "@/data/content-pages";

type Parent = {
  href: string;
  label: string;
  /** e.g. "Who We Serve · By Business Type" */
  group: string;
  siblings: { label: string; href: string }[];
};

/** Pillar groups (nav groups with an href) that list this path as a child. */
export function parentPillars(path: string): Parent[] {
  const out: Parent[] = [];
  for (const section of primaryNav) {
    for (const g of section.groups) {
      if (!g.href || g.href === path) continue;
      if (!g.links.some((l) => l.href === path)) continue;
      out.push({
        href: g.href,
        label: getContentPage(g.href)?.navLabel ?? g.heading,
        group: `${section.label} · ${g.heading}`,
        siblings: g.links
          .filter((l) => l.href !== path)
          .map((l) => ({ label: l.label, href: l.href })),
      });
    }
  }
  return out;
}

/**
 * "Part of" band linking a child page up to its pillar hub(s) and across to
 * the other pages in the same nav group. Driven entirely by nav-config, so a
 * new pillar is mapped as soon as its group gets an href.
 */
export default function PillarLinks({ path }: { path: string }) {
  const parents = parentPillars(path);
  if (!parents.length) return null;
  return (
    <div className="space-y-4">
      {parents.map((p) => (
        <section
          key={p.href}
          aria-label={`Part of ${p.label}`}
          className="rounded-3xl border border-amber-base/25 bg-gradient-to-br from-amber-50 via-white to-white p-6 shadow-sm md:p-8"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">
            {p.group}
          </p>
          <Link
            href={p.href}
            className="group mt-2 inline-flex items-center gap-2 text-xl font-extrabold tracking-tight text-text-primary hover:text-amber-700 md:text-2xl"
          >
            {p.label}: the full overview
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <ul className="mt-5 flex flex-wrap gap-2">
            {p.siblings.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="inline-flex rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-text-secondary transition-colors hover:border-amber-base/40 hover:text-amber-700"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
