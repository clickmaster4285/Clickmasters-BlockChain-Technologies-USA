# 10 — Quality Review

**Reviewed:** `08-recommended-page-draft.md`, `11-page-content.md`, the small-business entry in `data/industries.js` (id 18) and the local render, 4 December 2026.

## 1. What was applied to the repository

| File | Change |
|---|---|
| `data/industries.js` | Small-business entry (id 18) only: `title`, `excerpt`, `readTime` (5 → 22 min), `hero`, `credibility`, `content` (9 → 78 blocks), `faqs` (2 → 12), `cta`. CRLF preserved |
| `config/title-overrides-2026.ts` | Existing title kept (value unchanged) |
| `config/description-overrides.ts` | Added the description (151 chars) |
| `content/blockchain-for-small-business-seo/` | Files 01–11 and README |
| `scripts/content-images/pages/blockchain-for-small-business.mjs`; `public/images/blockchain-for-small-business/` | 9 images (8 diagrams, 1 OG) |
| `scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, `data/content-pages/blockchain-for-small-business.json` | Entry, registration, generated page (17 sections, 12 FAQs) |

No templates, other entries or the service page were changed. No build, commit or deploy.

## 2. Verification run (4 Dec 2026)

| Check | Result |
|---|---|
| Only the intended entry changed | 18 entries before and after; only `blockchain-for-small-business` differs (deep comparison) |
| Block shapes | 78 blocks; 12 FAQs; entry generated from `11-page-content.md` by the same converter validated on the fintech entry |
| `npx tsc --noEmit -p .` | 0 errors |
| Forbidden words | 0 |
| Internal links (17 paths + /contact) | All 200; all in the sitemap; service page linked once |
| External citations (18 unique) | 13 return 200 to curl. Block automated requests: SBA Advocacy (figures from search snippets of the release; marked Med in file 06), FTC, World Bank (read in the fintech package), Restaurant Dive and The Block (read by the research fetch tool) |
| Images | 9 generated; inspected; hero alt corrected from "three steps" to "four steps" |
| `build.mjs` | 17 sections, 12 FAQs; `[CONFIRM]` in JSON = 0 |
| Render check (port 3000, this repo's server) | 200; title, meta and H1 as specified; At a glance; 17 image URLs; anchor `#the-start-delivery-method`; 19 H2 / 29 H3; Service, BreadcrumbList ×2, FAQPage (12) |

## 3. SEO SCORE (editorial rubric, not a tool score)

| Criterion | Max | Current entry | New content | Justification |
|---|---|---|---|---|
| Search intent & coverage | 20 | 9 | 18 | Current: three priced builds, two FAQs. New: decision guide plus six use cases with rules; −2 no verified client |
| Keyword & on-page | 15 | 8 | 13 | Empty H2 and H2-as-H3 fixed; −2 long page |
| Depth & originality | 15 | 3 | 13 | ~530 → ~4,800 words incl. FAQs; decision table, flow, 8 diagrams |
| E-E-A-T & accuracy | 15 | 2 | 12 | Current: "under 0.5%", "no chargebacks", retention and payment-term claims without support; contradicts the service page. New: processor pricing pages, Fed, IRS, FinCEN, FTC, FDA; −3 promotional rates change and some sources blocked to fetch |
| Structure & AEO | 10 | 3 | 9 | Definition card, decision table, numbered flow, standalone answers |
| Internal linking | 10 | 2 | 9 | 17 destinations; −1 inbound pending |
| Structured data & technical | 5 | 2 | 4 | −1 duplicate BreadcrumbList |
| Conversion | 5 | 2 | 5 | Decision table, no-build row, fit list, three-step CTA |
| Freshness | 5 | 1 | 5 | Stripe and PayPal rates (Dec 2026), Fed SHED (May 2026), QuickBooks 2026, IC3 2025, OBBBA 1099-K, FedNow Nov 2025, GENIUS Act dates, FSMA 204 2028 |
| **Total** | **100** | **32** | **88** | |

### Scorecard vs best competitors

File 02 used its own rubric. Best agency page: **PixelPlex cost guide, 78/100** (cost intent only). Best overall: **Stripe's crypto payments guide, 79/100** (provider).

| Criterion (house rubric) | PixelPlex cost guide | Stripe crypto guide | New page |
|---|---|---|---|
| Intent | 11/20 | 15/20 | 18/20 |
| Keyword/on-page | 11/15 | 12/15 | 13/15 |
| Depth | 13/15 | 11/15 | 13/15 |
| E-E-A-T | 9/15 | 10/15 | 12/15 |
| Structure/AEO | 8/10 | 8/10 | 9/10 |
| Internal links | 7/10 | 8/10 | 9/10 |
| Technical | 4/5 | 4/5 | 4/5 |
| Conversion | 4/5 | 4/5 | 5/5 |
| Freshness | 5/5 | 4/5 | 5/5 |
| **Total** | **72** | **76** | **88** |

(Per-criterion splits are this review's conversion of file 02's totals to the house rubric.)

## 4. Fixes applied during review

1. Hero image alt text corrected to four steps.
2. Duplicate link to the service page removed from the related list (file 05: link once).
3. "You pay nothing more" after a no-build outcome marked [CONFIRM].
4. Promotional processor rates written with their end dates.

## 5. `[CONFIRM]` items for the company

1. "Since 2022 across 1,000+ projects" — no small-business client named.
2. "Mutual NDA before the first call."
3. "In our experience most small businesses stop at the first two columns."
4. START method name, outputs and week ranges.
5. No further fees after a no-build outcome.
6. Fit and cost review priced $3,000–$8,000 (not a style guide row).
7. "A fit and cost review that often ends with a processor setting"; "when a processor already does the job, we tell you and stop."

## 6. Removed or corrected claims

"Processing cost under 0.5% (vs. 2.9% + $0.30 on card)"; "instant settlement"; "no chargebacks" as a benefit; "fee saving compounds"; NFT loyalty "retains customers more effectively than points"; "worth fundamentally more than a points balance"; smart contract invoicing "eliminating 30–60 day payment terms"; the $15k–$40k crypto payment build (now processor first); price ranges that conflicted with the service page; "delivered blockchain solutions for businesses of every size" in the meta description.

## 7. Unresolved issues

- `/services/blockchain-for-small-business` still advises differently and quotes different prices (file 05): align or retitle.
- Template "related guides" card still shows the "$1.2M annual saving" case-study title.
- Promotional rates (Stripe 0.8% to 1 Jan 2027; PayPal 0.99% to 31 Jul 2027) will expire; BitPay and Coinbase Business fees not verified.
- Duplicate BreadcrumbList; inbound links pending; Core Web Vitals not measured.

## 8. Maintenance and re-verify dates

| Item | Re-verify |
|---|---|
| Stripe stablecoin rate after the promotion | January 2027 |
| GENIUS Act effective date and issuer rules | January 2027 |
| PayPal Pay with Crypto rate | July 2027, and every 6 months |
| Shopify USDC terms; Coinbase Business fees | Every 6 months |
| Fed SHED crypto payment share | Each May (new report) |
| IRS digital asset forms (1099-DA, 1099-K, Form 8300 rules) | Each January |
| FSMA 204 enforcement date | Every 6 months |
| Search Console review | 8–12 weeks after deploy |
