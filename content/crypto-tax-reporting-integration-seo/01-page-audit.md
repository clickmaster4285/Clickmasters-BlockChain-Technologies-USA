# 01 — Page Audit

**URL:** https://clickmastersblockchaintechnologies.com/services/crypto-tax-reporting-integration
**Audited:** 9 December 2026, from the source that renders the page (`data/services.ts` entry `crypto-tax-reporting-integration`, lines ~2448–2500; mirror text in `md/services/03_dao_sports_qa_tax_dr_mobile.md` from line 255). No content page was registered, so `app/service/[...slug]` rendered the legacy template. `data/md-services.js` holds the combined markdown file under slug `dao_sports_qa_tax_dr_mobile`, not this slug.

**Duplicates:** one `data/services.ts` entry for this slug (checked with `grep -n 'slug: "crypto-tax-reporting-integration"'`). No keyword supplement, title override or description override existed.

## What the live page shows

| Element | Live value | Problem |
|---|---|---|
| Title / H1 | "Crypto Tax Reporting Software Integration — Building DeFi Products Ready for Tax Reporting" | 89 characters, cut off in results; frames the service around DeFi, which is not a Form 1099-DA filer after April 2025. The md mirror H1 says "Tax-Compliant DeFi Products" |
| Intro | One sentence: protocols and exchanges "increasingly need to support tax reporting integrations as US regulatory requirements (Form 1099-DA) phase in for digital asset brokers" | No dates, no distinction between custodial brokers and DeFi, nothing on basis, wallet-by-wallet rules or backup withholding |
| Section "Tax Data Export Requirements" | Heading plus the sentence above | No requirements are actually listed |
| TypeScript "Standard Transaction Export Format" | `generateTaxExport` and `exportToCSV` | **Does not compile:** `getProtocolEvents`, `getHistoricalPrice` and `mapEventTypeToTaxCategory` are never defined. `tokenOut` is never filled, so a swap records only one side. Money computed as `parseFloat(amount) * price` (floating point). CSV does not escape commas or quotes. Claims the format is "compatible with TokenTax, CoinTracker, Koinly" — unverified, and each tool has its own import layout. Uses the local time zone for tax-year boundaries (`new Date(taxYear, 0, 1)`) |
| Python "Income Event Classification" | A dictionary mapping DeFi actions to tax treatment | Tax advice in code with no source: "liquidity provision generally not taxable", "liquidity removal: gain/loss based on value change since deposit", "borrowing not a taxable event". Several are unsettled and fact-dependent. Not something an engineering firm should publish as rules |
| FAQ (1) | "Are DeFi protocols required to issue 1099 forms?" — "some DeFi front-ends may be classified as brokers … remains contested" | **Out of date:** the DeFi broker rule was repealed under the Congressional Review Act on 10 April 2025 (Public Law 119-5). Also says reporting is "phasing in starting tax year 2025 for certain categories" without saying what |
| CTA | "Book a Free Strategy Call →" | Fine |
| Internal links (data) | `/blockchain-regulatory-compliance-us/`, `/defi-development-company/`, `/crypto-wallets-for-business/` | First and third do not exist anywhere on the site; second exists only as `/services/defi-development-company` |
| Schema | Service, FAQPage, BreadcrumbList declared | FAQPage with one outdated answer |

## Word count and depth

About 120 words of prose plus two code samples. Nothing on: the Form 1099-DA timeline, covered vs noncovered units, wallet-by-wallet basis (Rev. Proc. 2024-28), lot identification relief, backup withholding and TIN matching, state filing, IRIS, reconciliation, who decides what, process or cost. No dates or sources.

## Errors to correct on the new page

1. Replace both code samples. Keep one small, type-checked lot engine sketch (per wallet, integer units and cents, no partial mutation on failure), labelled illustrative.
2. Remove the tax-treatment table; state that tax positions belong to the client's advisers.
3. Correct the DeFi position: repealed rule, exports instead of forms.
4. Add the dated rule timeline (T.D. 10000, 2025 proceeds, 2026 basis, Notices 2024-57, 2025-33, 2026-20, IRIS, 2027 withholding) with primary sources.
5. Fix internal links to live URLs.
6. Remove the "compatible with every tax app" claim; name tools only as examples with no relationship.

## Score before

19/100 on the rubric in file 10 (thin, two non-running code samples, outdated DeFi answer, tax advice in code, dead links).
