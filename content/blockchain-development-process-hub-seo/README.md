# Blockchain Development Process Hub: SEO Content Package

**Page:** /process
**Prepared:** 4 December 2026
**Status:** Applied to the repository. The hub renders as a content page with the guide library in a slot; title and description overrides added; images generated. Not built for production, committed or deployed.

## Files

| File | Contents |
|---|---|
| 01-page-audit.md | Live metadata, heading tree, claim inventory, legacy guide status, keep/fix/remove |
| 02-competitor-research.md | 8 SERP snapshots, 13 pages scored, verified figures, gaps, buyer questions |
| 03-keyword-research.md | Primary, secondary and question keywords (priorities estimated), placement, exclusions |
| 04-audience-and-search-intent.md | Segments, intent, question map, requirements |
| 05-cannibalization-audit.md | Overlapping pages, ownership, conflicts (incl. PROVE name clash) |
| 06-fact-check-and-evidence.md | Verdicts on live and new claims; `[CONFIRM]` list |
| 07-content-strategy.md | Positioning, gaps, phase-model consistency, outline |
| 08-recommended-page-draft.md | Metadata, `[CONFIRM]` list and the full page body |
| 09-on-page-seo-and-internal-links.md | Metadata, headings, snippet targets, 26 internal links, inbound links to add, schema |
| 10-images.md | Image list with alt text (generated) |
| 10-quality-review.md | Verification, SEO score before → after, competitor scorecard, open items |
| 11-page-content.md | Page source compiled by `scripts/content-pages/build.mjs` |

## Metadata

- **Title:** Blockchain Development Process: 6 Phases | Clickmasters (55 chars)
- **Meta description:** The blockchain development process in six phases, from discovery to mainnet: deliverables, exit gates, timelines and cost for each phase, plus 12 guides. (153 chars)
- **H1:** Blockchain Development Process: Six Phases From Idea to Mainnet

## Key decisions

1. **The hub owns "blockchain development process".** The homepage and services page already send users here; the page now describes the process instead of listing articles.
2. **Six phases, matching the services page,** each with outputs and a written exit gate. No new method acronym.
3. **Security across phases.** CertiK and TRM data show code bugs cause most incidents but keys and infrastructure cause most losses.
4. **Router by project type** to the 12 guides; library on one page, current titles for rewritten guides; `/process/page/N` redirects.
5. **No competing cost page.** Phase fees reuse the figures on the architecture, QA and startups pages; build budgets link to the cost guide.

## SEO score (editorial rubric, /100)

**32 → 91.** Best competitors: TekRevol cost guide 83, SoluLab 79, PixelPlex 78, ScienceSoft 77 (file 10 §3).

## Size

About 2,600 body words plus 690 FAQ words; 12 FAQs; 8 diagrams plus OG; 26 internal destinations plus 12 guide cards; 7 external citations.

## Recommended next steps

1. Resolve the `[CONFIRM]` items and the PROVE name clash (files 05, 10).
2. Rewrite the nine legacy process guides.
3. Update inbound anchors (file 09 §6) and the homepage step count.
4. Merge the duplicate how-tos.
5. Production build, deploy, request indexing.
