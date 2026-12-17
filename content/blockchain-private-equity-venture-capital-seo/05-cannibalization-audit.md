# 05 — Cannibalization and Twin Audit

**Checked:** 10 December 2026, before any content work. Sources searched: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts`, registered pages in `scripts/content-pages/pages.mjs`, `config/content-redirects.json`, and the 03/05 files of every package that mentions private equity, venture capital or tokenized funds.

## Decision: **distinct, keep; full package** (no 301)

No live page owns "private equity tokenization", "tokenized LP interests" or "VC fund tokenization" with the same intent. The nearest pages each cover a different job, and three of them already assign PE/VC fund work to this URL.

## Twin table

| Page | What it owns | Overlap with this URL | Outcome |
|---|---|---|---|
| `/services/asset-tokenization-platform` (pillar) | Platform development for any asset; H3 "Private Equity, Venture and Fund Interests" (~10 lines); 03 lists "private equity tokenization · tokenized fund platform" as an asset-class term with **no owner URL** | **Medium.** Same family, but a one-paragraph H3 inside a platform page; the pillar pattern links each asset class to its vertical page | Keep. This page is the PE/VC vertical; links up to the pillar. "tokenized fund platform" stays with the pillar |
| `/services/asset-tokenization-multi-tranche-architecture` | Tranches, waterfalls, ERC-7540 tranche vaults | Low. The legacy page's "waterfall distribution automation" was in that territory | Waterfall code linked out; this page says the administrator calculates |
| `/services/blockchain-reit-tokenization` | REIT shares, 5/50, NAV, redemptions | Low. Shares the register/reconciliation pattern | Different asset and rules; linked |
| `/services/real-estate-tokenization-platform` | Property SPVs, rent payouts | None | Not linked (no shared intent) |
| `/services/employee-stock-option-tokenization-esop` | On-chain cap tables, vesting; its 03 assigns "blockchain for private equity / VC, fund and portfolio cap tables" to this URL | Low. Legacy page mentioned portfolio company cap tables | Cap tables sent to ESOP page; one link |
| `/services/blockchain-development-company-west-palm-beach` (new, 10 Dec) | Investor-side commitment records for family offices: capital call notice as sent/received, wire checks, trustee approvals; its 03/05 assign "LP distribution automation, tokenized carry, DAO funds" to this URL and "tokenized fund interests" to the pillar | **Watch.** Both touch private funds | This page is GP/fund-side: token, transfer rules, register. No capital-call, notice or family-office terms targeted; capital calls mentioned once as staying with the administrator. Not linked (city page; different audience) |
| `/industries/blockchain-development-finance` | Banks, asset managers, tokenized MMFs and treasuries, settlement | Low. "tokenized funds" there means registered funds and MMFs | Linked for that use; term not targeted |
| `/industries/blockchain-development-fintech` | Consumer fintech, payments | None | Not linked |
| `/services/blockchain-development-startups` | Founders; its 05 says "do not link" PE/VC | None | — |
| `/hire/hire-security-token-developer` | Hiring intent | None | Linked once |
| `/cost/asset-tokenization-cost` | Cost intent | None | Two starting points copied and linked |
| `/comparison/regulation-d-vs-regulation-a-plus-vs-cf` | Exemption comparison | Low | Linked once |
| `/process/asset-tokenization-legal-structure` | Entity + token structure | Low | Linked once |
| `/services/private-credit-tokenization` (legacy) | Private credit | None here | Not linked (pending its own audit, as in the multi-tranche package) |
| `config/content-redirects.json` | `/news/tokenized-funds-2025` → `/news/tokenized-treasuries-2025` only | None | — |
| No `/industries/...private-equity`, `/hire/...fund`, `/comparison/...fund`, `/howto/...fund` page exists | | | |

Duplicate entries: only one `data/services.ts` entry for the slug (~line 4861). The content page shadows it; the entry is left in place, as with every other upgraded service page.

## Distinct angle

**Fund-side tokenization for PE and VC managers:** tokenized LP interests and feeder vehicles, the transfer rules a fund token must enforce (eligibility, ICA holder counts, GP consent, PTP trading limits, ERISA), LP onboarding and the administrator's register, custody and keys. Not generic tokenization (pillar), not tranches (multi-tranche), not investor-side commitment records (West Palm Beach), not cap tables (ESOP).

## Inbound links

Existing packages already route PE/VC to this URL (`blockchain-development-finance-service-seo` 05, ESOP 03, West Palm Beach 03/05), but none link from page copy (they noted the legacy page as unreviewed). Recommended (not applied; other pages are not edited): add a link from the pillar's H3 "Private Equity, Venture and Fund Interests" to this page (see 10 §6).
