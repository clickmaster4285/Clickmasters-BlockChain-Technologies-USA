import Link from "next/link";
import { getSectionLinks, type ContentType } from "@/lib/related-links";

type SectionIndexProps = {
  type: ContentType;
  /** Plural noun for the heading, e.g. "comparisons". */
  noun: string;
};

/**
 * Complete A–Z index of a section, rendered on its hub page.
 *
 * Paginated listing pages (/x/page/2 …) are noindex, so items that only
 * appear there sat three or more clicks from the homepage and received few
 * internal links. This list puts every indexable item one click from its hub.
 */
export default function SectionIndex({ type, noun }: SectionIndexProps) {
  const links = getSectionLinks(type);
  if (links.length === 0) return null;

  return (
    <nav
      aria-labelledby={`section-index-${type}`}
      className="site-container px-6 pb-20"
    >
      <div className="rounded-3xl border border-border bg-surface/60 p-6 md:p-8">
        <h2
          id={`section-index-${type}`}
          className="text-2xl font-bold tracking-tight text-text-primary"
        >
          All {links.length} {noun}, A–Z
        </h2>
        <p className="mt-2 text-sm text-silver-base">
          Every page in this section, listed alphabetically.
        </p>
        <ul className="mt-6 grid gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {links.map((link) => (
            <li key={link.href} className="min-w-0">
              <Link
                href={link.href}
                className="block py-1 leading-snug text-silver-base transition-colors hover:text-amber-base"
                title={link.title}
              >
                {link.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
