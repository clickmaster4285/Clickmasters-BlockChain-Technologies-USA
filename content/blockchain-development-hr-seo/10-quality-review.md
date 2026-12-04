# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, the HR entry in `data/industries.js` (id 14) and the local render, 3 December 2026.

## 1. What was applied to the repository

| File | Change |
|---|---|
| `data/industries.js` | HR entry (id 14) only: `title`, `excerpt`, `readTime` (6 → 24 min), `hero`, `credibility`, `content` (12 → 80 blocks; the case study heading and figures removed), `faqs` (2 → 12), `cta`. CRLF preserved (8,915 of 8,915) |
| `config/title-overrides-2026.ts` | Added this path's title (58 chars, same as live) |
| `config/description-overrides.ts` | Replaced the description (150 chars) |
| `content/blockchain-development-hr-seo/` | Files 01–11 and README |
| `scripts/content-images/pages/blockchain-development-hr.mjs`; `public/images/blockchain-development-hr/` | 8 diagrams |
| `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/content-pages/blockchain-development-hr.json` | Entry, registration, generated page (17 sections, 12 FAQs) |

No templates, other entries, case studies or service pages were changed. No build, commit or deploy.

## 2. Verification run (3 Dec 2026)

| Check | Result |
|---|---|
| Only the intended entry changed | 18 entries before and after; only `blockchain-development-hr` differs |
| Block shapes | 0 errors; 15 H2, 18 H3, 35 paragraphs, 7 tables, 4 lists; 3,312 tokens |
| `npx tsc --noEmit -p .` | 0 errors |
| Forbidden words | 0 |
| Internal links (14 paths + /contact) | All 200; all in the sitemap |
| External citations (20 unique) | 15 return 200 to curl. CFPB, DOL and Swift block automated requests (403) and Business Wire timed out; all were read by the research fetch tool or through multiple reports. The FTC employer guidance URL returned 404 and was replaced by 15 U.S.C. 1681m |
| Images | 8 generated; 1920 copies and OG checked; no overlaps or clipping |
| `build.mjs` | 17 sections, 12 FAQs; `[CONFIRM]` in JSON = 0 |
| Render check (port 3000) | 200; title, meta, H1 as specified; At a glance; 15 image URLs; anchor `#the-hired-delivery-method`; 19 H2 / 30 H3; Service, FAQPage (12) |

## 3. SEO SCORE (editorial rubric, not a tool score)

| Criterion | Max | Current entry | New content | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 7 | 18 | Current: three topics plus a case study in ~410 words. New: verification and payouts with compliance; −2 no verified HR client |
| Keyword & on-page | 15 | 8 | 13 | Good title already; empty H2 fixed; −2 long page |
| Depth & originality | 15 | 3 | 13 | ~410 → ~4,600 words incl. FAQs; flow, tables, 7 diagrams |
| E-E-A-T & accuracy | 15 | 1 | 12 | Current: misattributed figures, illustrative scenario as fact with contradictory numbers. New: sourced and dated; −3 company claims and vendor-reported platform facts |
| Structure & AEO | 10 | 3 | 9 | Definition card, numbered flow, standalone answers |
| Internal linking | 10 | 1 | 9 | 14 destinations; −1 inbound pending |
| Structured data & technical | 5 | 2 | 4 | −1 duplicate BreadcrumbList |
| Conversion | 5 | 2 | 5 | Fit list, ranges, comparison, three-step CTA |
| Freshness | 5 | 1 | 5 | EEOC Oct 2026, DOL Nov 2026, OCC Oct 2026, Deel May 2026, LinkedIn Dec 2025 |
| **Total** | **100** | **28** | **88** | |

### Scorecard vs best competitor

File 02 used this rubric. Best commercial competitor: **Deel, "Why Stablecoins Are Replacing the SWIFT Wire", 70/100** (payments only, no sanctions or wage law). Best HR-wide page: TechTarget, 65.

| Criterion | Deel | New page |
|---|---|---|
| Intent | 11/20 | 18/20 |
| Keyword/on-page | 10/15 | 13/15 |
| Depth | 10/15 | 13/15 |
| E-E-A-T | 10/15 | 12/15 |
| Structure/AEO | 8/10 | 9/10 |
| Internal links | 7/10 | 9/10 |
| Technical | 4/5 | 4/5 |
| Conversion | 5/5 | 5/5 |
| Freshness | 5/5 | 5/5 |
| **Total** | **70** | **88** |

## 4. Fixes applied during review

1. FTC employer guidance link (404) replaced with the statute.
2. Primary keyword note updated to record "blockchain for HR" as co-primary (file 03 recommendation).
3. Case study presented as fact replaced with a labelled illustrative link; its figures removed.

## 5. `[CONFIRM]` items for the company

1. "Since 2014 across 1,000+ projects" — no HR client named.
2. "Mutual NDA before the first call."
3. HIRED method name, outputs and week ranges.
4. Timelines not on the cost pages: ATS integration 6–12 weeks; single contract 4–10 weeks.
5. Independent security review before launch.
6. Scope: does not run background checks, act as employer of record, give legal or tax advice or hold customer funds.
7. **The stablecoin payroll case study page** (`/case-studies/case-study-stablecoin-payroll-protocol`) contains internally inconsistent figures ($41/month vs $2,160/year; 94% used for two different measures; payback 3–4 weeks vs 22 days; a 2023-failed bank named as the prior provider). Correct it even though it is labelled illustrative.

## 6. Removed or corrected claims

"$3,400 per hire" (no source); "85% (CareerBuilder, 2024)" (HireRight 2017); "eliminate resume fraud … cannot be faked"; "3–7 business days … 3–5% fees"; "$0.10–$2.00 per payment"; case study figures presented as a real result.

## 7. Unresolved issues

- Duplicate service page with the unsourced "31%".
- Inconsistent illustrative case study page (see §5.7).
- Velocity Network 2026 status unknown.
- Duplicate BreadcrumbList; inbound links pending; Core Web Vitals not measured.

## 8. Maintenance and re-verify dates

| Item | Re-verify |
|---|---|
| DOL contractor rule (effective 22 Jan 2027) and litigation | January 2027 |
| GENIUS Act and OCC rule (18 Jan 2027) | January 2027 |
| 1099-NEC threshold indexing (from 2027) | January 2027 |
| EEOC guidance after rescission | Every 6 months |
| HireRight benchmark (annual) | June 2027 |
| Stablecoin payroll platforms (Deel etc.) | Every 6 months |
| Search Console review | 8–12 weeks after deploy |
