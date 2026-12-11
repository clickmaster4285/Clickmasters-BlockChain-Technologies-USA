# SEO Package: /comparison (Blockchain Comparisons hub)

**Status:** applied 11 December 2026 (not committed). **SEO score:** 42 → 88.

GSC before: 20 impressions, 0 clicks. No ranking, CTR or click change is claimed from this work.

## Decision

Keep /comparison as a hub: a CollectionPage with an ItemList, a verified platform table and a topic-grouped index of every guide. It does not rewrite the 57 guides. No URL was created, redirected or removed.

## Files

| File | Purpose |
|---|---|
| 01-hub-audit.md | Implementation, before state, problems and decisions |
| 02-url-inventory-and-overlaps.md | 57-guide inventory, overlap groups, consolidation and differentiation recommendations |
| 03-keyword-research.md | Hub keywords, terms kept off the hub, intent |
| 04-fact-check.md | Every platform claim with its official source; removed claims |
| 05-quality-review.md | Verification results, score, deviations, owner items |
| 10-images.md | OG image |

## Files changed in the site

- `app/comparison/page.tsx`: H1, intro, hero links, CollectionPage/ItemList schema, OG image, topic "See all" links, criteria and methodology text, CTA, topic-grouped A–Z index replacing SectionIndex, paginated description, read time removed
- `lib/comparison-topics.ts`: topic descriptions, quick-answer deciders, `HUB_BLURBS` (57)
- `content/gsc-keywords/comparison-hub.md` → `data/keyword-supplements.json` (only the `/comparison` key changed)
- `config/title-overrides-2026.ts`, `config/description-overrides.ts`: `/comparison` entries
- `scripts/content-images/pages/comparison-hub.mjs` → `public/images/comparison/og-blockchain-comparisons.webp`

**11 Dec 2026, competitor pass:** read 4 ranking pages (new file 06). Added checks 6 (governance and upgrades) and 7 (who paid for the comparison) and the FAQ "Which blockchain is the fastest?" (7 in total) in `content/gsc-keywords/comparison-hub.md`.
