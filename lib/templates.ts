import * as templatesData from "@/data/templates";
import type { ContentListEntry, TemplateItem } from "@/lib/content-types";
import { MIN_CATEGORY_ITEMS } from "@/config/listing-categories";

function resolveTemplatesData() {
  const source = templatesData as Record<string, unknown>;
  const defaultSource = source.default as Record<string, unknown> | undefined;

  return (
    source.templates ||
    source.templateItems ||
    source.blockchainTemplates ||
    source.resources ||
    defaultSource?.templates ||
    defaultSource?.templateItems ||
    defaultSource?.blockchainTemplates ||
    defaultSource?.resources ||
    defaultSource ||
    []
  );
}

export function getAllTemplates(): TemplateItem[] {
  const items = resolveTemplatesData();

  return Array.isArray(items) ? items : [];
}

export function getTemplateBySlug(slug: string) {
  return getAllTemplates().find((item) => item?.slug === slug);
}

export function getRelatedTemplates(slug: string, limit = 4) {
  const current = getTemplateBySlug(slug);

  if (!current) return [];

  const currentCategory = current.category || current.type || current.group;

  const sameCategory = getAllTemplates().filter(
    (item) =>
      item?.slug !== slug &&
      currentCategory &&
      (item.category === currentCategory ||
        item.type === currentCategory ||
        item.group === currentCategory),
  );

  const remaining = getAllTemplates().filter(
    (item) =>
      item?.slug !== slug &&
      !sameCategory.some((related) => related.slug === item.slug),
  );

  return [...sameCategory, ...remaining].slice(0, limit);
}

export function estimateTemplateReadTime(item: TemplateItem) {
  if (item?.readTime) return item.readTime;

  const content =
    item?.content
      ?.map((block) => {
        if (block?.text) return block.text;
        if (block?.description) return block.description;

        if (Array.isArray(block?.items)) {
          return block.items
            .map((entry: ContentListEntry) =>
              typeof entry === "string"
                ? entry
                : `${entry?.title || ""} ${
                    entry?.description || entry?.text || ""
                  }`,
            )
            .join(" ");
        }

        if (Array.isArray(block?.rows)) {
          return block.rows.flat().join(" ");
        }

        return "";
      })
      .join(" ") || "";

  const text = [
    item?.title,
    item?.excerpt,
    item?.description,
    item?.hero?.description,
    content,
  ]
    .filter(Boolean)
    .join(" ");

  const words = text.split(/\s+/).filter(Boolean).length;

  return `${Math.max(2, Math.ceil(words / 220))} min read`;
}

export function getTemplateCTA(item: TemplateItem) {
  // No template has a downloadable file, so "Download …" buttons used to send
  // readers to the /templates index. Point them at the on-page template (with
  // its working "Copy Structure" button) and say what actually happens.
  const isDownload = /^download\b/i.test(item?.cta?.secondaryText ?? "");
  return {
    title: item?.cta?.title || "Need a custom version of this template?",

    description:
      item?.cta?.description ||
      "Talk with ClickMasters and get a blockchain template adapted to your project, team, or business requirements.",

    primaryText: item?.cta?.primaryText || "Use This Template",

    secondaryText: isDownload
      ? "View and copy the full template"
      : item?.cta?.secondaryText || "Explore More Templates",

    href: item?.cta?.primaryHref || item?.cta?.href || "/contact",

    secondaryHref:
      item?.cta?.secondaryHref || (isDownload ? "#template" : "/templates"),
  };
}

export function getTemplateCards() {
  return getAllTemplates()
    .filter((item) => item && (item.slug || item.title))
    .map((item, index: number) => {
      const sectionContent =
        item.sections?.[0]?.content || item.sections?.[0]?.heading || "";

      const plainSectionContent = String(sectionContent)
        .replace(/[#*_`>-]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      return {
        id: item.id || index + 1,

        slug:
          item.slug ||
          String(item.title || item.meta?.title || `template-${index + 1}`)
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, ""),

        title:
          item.title || item.name || item.meta?.title || "Blockchain Template",

        excerpt:
          item.excerpt ||
          item.description ||
          item.hero?.description ||
          plainSectionContent.slice(0, 180) ||
          "A practical blockchain template designed to save planning and documentation time.",

        category:
          item.category || item.type || item.group || "Blockchain Template",

        badge: item.hero?.badge || item.badge || "TEMPLATE",

        image: item.image,

        format: item.format || item.fileType || "Document",

        sections:
          item.sectionsCount ||
          item.sections?.length ||
          item.content?.filter((block) => block?.type === "heading").length ||
          0,

        readTime: estimateTemplateReadTime(item),

        featured: Boolean(item.featured),

        tags: item.tags || item.credibility || [],
      };
    });
}

export function searchTemplates(query: string) {
  const normalized = query.trim().toLowerCase();

  if (!normalized) {
    return getTemplateCards();
  }

  return getTemplateCards().filter(
    (item) =>
      item.title?.toLowerCase().includes(normalized) ||
      item.excerpt?.toLowerCase().includes(normalized) ||
      item.category?.toLowerCase().includes(normalized) ||
      item.format?.toLowerCase().includes(normalized) ||
      item.tags?.some((tag) => String(tag).toLowerCase().includes(normalized)),
  );
}

/**
 * Categories offered as filters: only those with enough templates to be a
 * useful landing page (see config/listing-categories.ts).
 */
export function getTemplateCategories() {
  const counts = new Map<string, number>();
  for (const item of getTemplateCards()) {
    if (item.category)
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
  }
  return [...counts]
    .filter(([, count]) => count >= MIN_CATEGORY_ITEMS)
    .map(([category]) => category)
    .sort();
}

export function getFeaturedTemplates(limit = 3) {
  const cards = getTemplateCards();

  const featured = cards.filter((item) => item.featured);

  if (featured.length >= limit) {
    return featured.slice(0, limit);
  }

  const remaining = cards.filter(
    (item) => !featured.some((featuredItem) => featuredItem.slug === item.slug),
  );

  return [...featured, ...remaining].slice(0, limit);
}

export type TemplateCardData = ReturnType<typeof getTemplateCards>[number];
