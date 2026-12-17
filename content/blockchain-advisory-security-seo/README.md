# Advisory & Security (Pillar): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-advisory-security (new pillar for the "What We Do › Advisory & Security" nav heading)
**Prepared:** 5 December 2026
**Status:** research and copy complete; 9 original images generated; page JSON dry-run built in a scratch directory (18 sections, 12 FAQs, 0 leftover notes, all 7 image headings matched). **Not registered** (`pages.mjs`, `data/content-pages/index.ts` and `config/*` untouched), not built, committed or deployed. `registration.json` holds the entry to register.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | The heading has no page (404); the five children; gaps; review of the earlier partial draft |
| `02-competitor-research.md` | SERP make-up for 3 queries; 5 pages read and scored; what we take from them |
| `03-keyword-research.md` | Primary, 10 secondary, 20 long-tail, exclusions, placement. **No volumes or difficulty: not available** |
| `04-audience-and-search-intent.md` | Intent mix, six segments, questions mapped to sections |
| `05-cannibalization-audit.md` | Ownership across the five children, supporting pages and sibling pillars; price table with source page for every figure; 6 conflicts flagged |
| `06-fact-check-and-evidence.md` | Company claims, 22 page claims with sources and dates, claims not used |
| `07-content-strategy.md` | Hub positioning, differentiation, outline, conversion |
| **`08-recommended-page-draft.md`** | **Metadata + body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, snippet targets, internal link counts, schema, inbound links to add |
| `10-images.md` | Image list, alt text and markup (written by `generate.mjs`) |
| `10-quality-review.md` | Verification, **SEO score**, competitor scorecard, fixes, suggested company claims, unresolved issues |
| `11-page-content.md` | Page source for the shared content-page layout |
| `registration.json` | Entry for `scripts/content-pages/pages.mjs` |

## Metadata

- **SEO title (56 chars):** Blockchain Advisory and Security Services | Clickmasters (`meta.title` without suffix: 41)
- **Meta description (143 chars):** Blockchain advisory and security services: feasibility, architecture review, audit readiness, key management and incident response, with costs.
- **H1 (78 chars):** Blockchain Advisory and Security Services: Strategy, Audits, Keys and Response

## Key decisions

1. **Hub for everything around the code:** routes to the five children (audit process, consulting, solutions, technologies, hire) and owns opsec, incident response, compliance readiness and cross-service costs.
2. **Honest independence:** "We do not audit our own code for launch" — the same position as the audit-process child and both sibling pillars.
3. **Dated losses with the control that limits each:** CertiK H1 2026 and dashboard (to 4 Dec 2026), TRM, Binance (29 Oct 2026), Bitget, Drift, Kelp DAO.
4. **Every price copied from a site page;** conflicts between cost guides flagged, not resolved.
5. **Engagement steps reused from /services/blockchain-consulting;** no invented process or durations.

## SEO score (editorial rubric, /100)

**1 → 87.** ScienceSoft 70; Sigma Prime 58; Protiviti 47; Petronella 40. Details in file 10 §3.

## Word and FAQ count

0 → ~230 hero + ~3,810 body incl. tables + ~680 FAQ words; 12 FAQs; 28 internal destinations; 7 on-page diagrams + hero + OG.

## To register

Copy `registration.json` into `PAGES` in `scripts/content-pages/pages.mjs` (drop `seoTitleWithSuffix`, informational), add the import/registration in `data/content-pages/index.ts`, run `node scripts/content-pages/build.mjs`, and optionally add title/description overrides. The service route already serves content-only `/services/*` pages.

## Next steps

1. Register, build and render-check; add inbound links from the five children and both sibling pillars (file 09 §6).
2. Company reviews the suggested claims in file 10 §5 (none are on the page).
3. Align audit price ranges across the cost guides and review "every contract independently audited" trust lines (file 05 §4).
