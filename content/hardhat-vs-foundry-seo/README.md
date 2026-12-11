# SEO Package: /comparison/hardhat-vs-foundry

**Status:** applied 11 December 2026 (not committed). **SEO score:** 35 → 91.

GSC before: 19 impressions, 0 clicks. No ranking, CTR or click change is claimed from this work.

## Decision

Keep the URL and rebuild it as a registered content page with Article schema (`schema: "article"`). The comparison route now renders a content page when one is registered at its path. Every framework claim is checked against Hardhat 3.25.0 and Foundry 1.10.1 documentation.

## Files

| File | Purpose |
|---|---|
| 01-page-audit.md | Implementation, problems, decision |
| 02-competitor-research.md | What ranks and the common errors |
| 03-keyword-research.md | Clusters by intent, long-tail FAQs, must-not-target list |
| 04-audience-and-search-intent.md | Readers and why the old page got no clicks |
| 05-cannibalization-audit.md | Overlapping pages and handling |
| 06-fact-check-and-evidence.md | Every claim with its official source; claims removed; claims not made |
| 07-content-strategy.md | Angle, structure, what was merged or dropped |
| 08-recommended-page-draft.md | Same as 11 |
| 09-on-page-seo-and-internal-links.md | Metadata before/after, links |
| 10-images.md | Image files, placements, alt text |
| 10-quality-review.md | Verification, score, deviations from the brief, owner items, problems elsewhere |
| 11-page-content.md | Build source for `scripts/content-pages/build.mjs` |
| registration.json | Registration summary |

## Key corrections versus the old page

- Hardhat 3 has built-in Solidity tests, fuzzing, invariant tests, coverage and gas statistics. The old page said Hardhat fuzzing was "limited" and invariants "not built-in".
- Hardhat 2 reaches end of life at the earlier of the Hegota mainnet hardfork or 1 June 2027.
- The "10–100× faster" and "production standard" claims, `forge fuzz`, and company-practice claims were removed.

**11 Dec 2026, competitor pass:** read 6 ranking pages (file 02). Added a getting-started commands table, an "Outdated Claims You Will Still See" table (7 sourced corrections), `npx hardhat node`, and the FAQ "Do I need Rust to use Foundry?" (13 FAQs). Keyword file 03 extended.
