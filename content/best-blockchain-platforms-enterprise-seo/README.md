# SEO Package: /listicles/best-blockchain-platforms-enterprise

**Status:** applied 11 December 2026 (not committed). **SEO score:** 36 → 89.

GSC before: 271 impressions, 0 clicks. No ranking or CTR change is claimed from this work.

## Decision

Keep the URL and rebuild it as a registered content page (the site's standard for rebuilt pages). The listicle route now renders a content page when one is registered at its path. The page emits Article schema, not Service, through a new opt-in `schema: "article"` flag.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Implementation, live-page facts, problems |
| 02-competitor-research.md | SERP sample and gaps |
| 03-keyword-research.md | Clusters by intent, must-not-target list |
| 04-audience-and-search-intent.md | Readers and why the old page got no clicks |
| 05-cannibalization-audit.md | Overlapping pages and handling |
| 06-fact-check-and-evidence.md | Every claim with source and date; claims withheld; legacy claims removed |
| 07-content-strategy.md | Angle, structure, what was merged or dropped |
| 08-recommended-page-draft.md | Metadata, owner-confirm list, body (same as 11) |
| 09-on-page-seo-and-internal-links.md | Metadata before/after, links out, inbound link recommendations |
| 10-images.md | Image files, placements, alt text |
| 10-quality-review.md | Verification, score, owner items, problems elsewhere |
| 11-page-content.md | Build source for `scripts/content-pages/build.mjs` |
| registration.json | Registration summary |

## Key facts that changed since the old page (checked 11 Dec 2026)

- GoQuorum and Tessera repositories archived (June 2026); not for new projects.
- Besu removed Tessera private transactions and onchain permissioning (25.6.0); now "Besu", repo besu-eth/besu.
- Fabric 3.1.5 latest, 2.5 LTS; LFDT calls Fabric largely in maintenance mode.
- Canton documents itself as a privacy-focused public layer 1; Canton Foundation governs the Global Synchronizer.
- Amazon Managed Blockchain closed to new customers 29 Oct 2026; L2BEAT is now ETHBEAT.

## Owner to confirm

See 10-quality-review.md §5.

**11 Dec 2026, competitor pass:** read 5 ranking pages (file 02, appended). Added the H2 "Platforms Other Lists Include, and Why They Are Not on Ours" (Stellar, Solana, Polygon PoS, Tezos, Arc/Tempo, rollup-as-a-service), a vendor-bias note and 3 FAQs (13 in total).
