# 10 — Quality Review

**Reviewed:** 8 December 2026, local dev server (http://192.168.88.38:3000).

## 1. Verification

| Check | Result |
|---|---|
| Build (`node scripts/content-pages/build.mjs`) | `crypto-exchange-aml-compliance: 13 sections, 10 FAQs`; no leftover editorial markers; no other page JSON changed (only the new JSON and `paths.json`) |
| `npx tsc --noEmit -p .` | Pass (exit 0, no output) |
| Page | 200 on first request; title, description and H1 match file 09; legacy template blocks (Timeline, Quick estimate, Integrations) gone |
| Schema | FAQPage (10 Questions), Service, BreadcrumbList |
| Images | 5 generated (hero, 3 in-body, OG) and reviewed visually; all 17 served variants (webp, -1920.webp, AVIF 1280/1920, OG) return 200 |
| Internal links (14 unique body paths, 55 hrefs incl. site chrome) | All 200 |
| External links (23) | 20 × 200; FATF ×2 and California DFPI return 403 to scripted clients only (bot protection), confirmed via search |
| Forbidden claims on the rendered page (NDA, fixed price, independent-style, 24/7, uptime, STRATA, awards, ratings) and style-guide forbidden words | 0. In the source, "24/7" and "uptime" appear only in the metadata comment that lists them as not used |
| CRLF | `data/content-pages/index.ts` 232→234, `config/title-overrides-2026.ts` 539→541, `config/description-overrides.ts` 475→477 CRLF; every line still CRLF |
| `data/services.ts` | Not edited |

## 2. SEO score

| Criterion | Max | Before (legacy) | After | Typical competitor page | Notes |
|---|---|---|---|---|---|
| Intent match | 15 | 8 | 14 | 10 | Definition first; title had no keyword before |
| Depth | 15 | 6 | 14 | 7 | Rule-to-system table, architecture, screening order, 7 monitoring scenarios, Travel Rule edge cases, case workflow |
| Evidence | 15 | 1 | 14 | 6 | 23 primary sources (FinCEN, eCFR, OFAC, FATF, Federal Register, DOJ); legacy had none and two wrong thresholds |
| Freshness | 10 | 1 | 10 | 5 | Ten dated changes through 10 Dec 2026 |
| Originality | 15 | 5 | 12 | 5 | Architecture and "before signing / before crediting" order; responsibility split |
| Structure | 10 | 5 | 9 | 7 | Tables, steps, 4 diagrams, 10 FAQs |
| Internal linking | 10 | 4 | 8 | 4 | 14 relevant body links, 3 inbound; no nav/pillar (by design) |
| E-E-A-T | 10 | 2 | 5 | 5 | Clear role and disclaimer; no named team or client outcomes |
| **Total** | **100** | **32** | **86** | **~55** | Competitor median of 10 pages in file 02; agency pages 21–36 |

**Before → after: 32 → 86.**

## 3. Open issues and owner confirmations

1. **Confirm the service scope:** the page says we design, build and maintain monitoring, screening, Travel Rule and case management systems, and fix existing setups ("Can you fix our existing monitoring setup? Often, yes"). Consistent with the exchange page; remove if the company disagrees.
2. **Provider names** (Chainalysis, TRM Labs, Elliptic) appear as examples only. The exchange page has an open `[CONFIRM]` on which providers ClickMasters has integrated; do not add integration claims until answered.
3. **Legal review recommended** before publishing: the page states thresholds and rule summaries (with sources) and says "ask counsel", but a compliance lawyer should read the rule table and FAQs.
4. **Re-check dates:** the FinCEN AML program NPRM and PPSI NPRM (final rules expected 2027); GENIUS effective 18 Jan 2027; FATF's next targeted update (mid-2027); OFAC list changes.
5. Other pages (file 05 §4): duplicate `crypto-exchange-kyc-aml` entries and its SAR section; "FinCEN license" FAQ on the exchange cost page; inbound anchor on the exchange page.
6. Carried over: the homepage `Comparison.tsx` NDA and fixed-price rows; `Awards.tsx`.
