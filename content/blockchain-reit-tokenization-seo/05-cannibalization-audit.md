# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, all registered content pages (`scripts/content-pages/pages.mjs`), `config/content-redirects.json` (no REIT key or target), and the 03 and 05 files of the real estate tokenization platform, multi-tranche, real estate agents and real estate industry packages.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/real-estate-tokenization-platform` (registered) | Property SPV tokenization; one table row "REIT or fund … fund-level NAV, dealing cycles and redemptions … See REIT tokenization"; mentions transfer agent models and Form 1099 for REITs | **Not a twin.** Its 03 lists "REIT tokenization" as owned by this URL and its 05 says "REIT keyword left to it". This page stays off property head terms and links there for single-property work |
| `/services/asset-tokenization-multi-tranche-architecture` (registered) | ERC-7540 subscriptions/redemptions, NAV staleness, transfer agent role | **Not a twin.** Owns tranches and waterfalls; its 03/05 assign "REIT tokenization" here. This page cites ERC-7540 for the redemption lifecycle only and links to it for classes |
| `/services/blockchain-development-real-estate-agents` (registered) | Brokerage operations | Different audience; its 03/05 assign REIT tokenization here |
| `/industries/blockchain-development-real-estate` (registered) | Sector overview; one line "[REIT tokenization](/services/blockchain-reit-tokenization): tokenized interests in private REITs…" (data/industries.js 4778) | Different intent (sector what-is); it already links here |
| `/services/asset-tokenization-platform` (pillar) | All asset classes | Parent; linked in Related, keyword not targeted |
| `/howto/how-to-tokenize-real-estate`, `/comparison/regulation-d-vs-regulation-a-plus-vs-cf`, `/process/asset-tokenization-legal-structure` | Property how-to, exemption comparison, legal structure | Linked, not targeted |
| `/cost/asset-tokenization-cost` | Cost | Linked; two labelled starting points copied (file 06) |
| `data/hire.js` real estate listicle entry (~line 1298) | Listicle line "#8 REIT Tokenization" | Passing mention only |
| `/case-studies/case-study-tokenized-real-estate-fund` | Tokenized fund case study | **Not linked** (brief: no links to case studies unless clearly labelled; not reviewed here) |

## Distinct angle this page owns

Tokenized **shares of a REIT**: REIT ownership tests (100 holders for 335 days, 5/50 in the last half of the year, first-year exemption) enforced through charter ownership limits counted per investor; the preferential dividend rule for non-reporting REITs; actual-owner records and demand letters (Treas. Reg. 1.857-8); transfer agent registration and the 12g5-1(a)(7) condition for Reg A Tier 2; NAV, distributions and capped repurchase programs, with the redeemable-security point.

## Keyword ownership

| Keyword | Owner |
|---|---|
| REIT tokenization, tokenized REIT (shares), private/non-traded REIT tokenization, REIT transfer agent blockchain | **This page** |
| real estate tokenization platform | `/services/real-estate-tokenization-platform` |
| multi-tranche tokenization | `/services/asset-tokenization-multi-tranche-architecture` |
| blockchain for real estate | `/industries/blockchain-development-real-estate` |
| asset tokenization cost | `/cost/asset-tokenization-cost` |

## Inbound links

Already linking here: `/services/real-estate-tokenization-platform` (table row and Related), `/services/asset-tokenization-multi-tranche-architecture` (Related), `/services/blockchain-development-real-estate-agents` (Related), `/industries/blockchain-development-real-estate` (line 4778). Recommended (not applied): `/services/asset-tokenization-platform` pillar could link "REIT shares" here.

## Duplicate entries

`data/services.ts` has one `blockchain-reit-tokenization` entry (checked). It is shadowed by the content page once registered; the file is not edited. The md mirrors are duplicated across two md files (not rendered).
