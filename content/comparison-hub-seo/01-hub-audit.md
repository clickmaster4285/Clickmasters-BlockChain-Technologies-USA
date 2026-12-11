# Hub Audit: /comparison

## Implementation

- Route: `app/comparison/page.tsx` (listing, paginated at 24 per page via `/comparison/page/N`; the middleware 301s `?page=N`).
- Data: `data/comparisons.js` (57 guides), topics from `lib/comparison-topics.ts` (regex on slug, 8 topics).
- Long-form hub content: `content/gsc-keywords/comparison-hub.md` → `data/keyword-supplements.json` → `<KeywordSupplement>` (renders sections plus FAQPage).
- Metadata: `config/title-overrides-2026.ts` and `config/description-overrides.ts` override page 1.

## Before (rendered, 11 Dec 2026)

| Item | Before |
|---|---|
| Title | Blockchain Platform Comparison Guides \| Clickmasters |
| H1 | Compare Blockchain Choices Before You Build |
| OG image | Generic site image `/media/hero.webp` |
| Schema | Organization, WebSite, BreadcrumbList, FAQPage (4). No CollectionPage or ItemList |
| Links | 129 comparison links, 59 unique: the A–Z SectionIndex repeated the whole library a second time |
| Topic cards | Showed 3 guides next to the full count (e.g. "12 guides") with no way to see the rest |
| Card text | Raw excerpts, some with unverifiable claims ("50+ exchange deployments") or headings that did not match the article |
| Criteria | "US compliance fit", implying a platform can be compliant |
| Platform table | Throughput-style claims without sources; Solana described via Proof of History |
| Pagination | Pages 2–3 indexable with self-canonicals (correct; kept) |

## Problems and decisions

1. Hub did not say what it was for or who it served → new H1, two-paragraph intro, hero jump links.
2. No machine-readable list of the library → CollectionPage + ItemList (57) on page 1 only. Not Article: the hub is a collection, not an article.
3. Misleading topic counts → "See all N {topic} guides" links to the topic's section in the new index.
4. Duplicate A–Z list → replaced with one "Every Guide by Topic, A–Z" index grouped by topic with anchors (`#topic-<id>`).
5. Card blurbs → 57 hand-written blurbs (`HUB_BLURBS`) that match each article's actual heading; the unverifiable deployment claim is gone from the hub.
6. Unsourced platform facts → table rebuilt from official docs with inline source links; throughput and fees left out on purpose.
7. Compliance wording → "Regulatory questions to raise", jurisdiction caveat.
8. Generic OG → dedicated 1200×630 OG image.
9. CTA → "Book a Blockchain Strategy Call" → /contact (no new URL).
