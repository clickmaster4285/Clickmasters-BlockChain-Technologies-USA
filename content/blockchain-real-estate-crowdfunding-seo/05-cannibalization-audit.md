# 05 — Cannibalization and Twin Audit

**Checked:** 10 December 2026, before any content work. Sources searched: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts`, registered pages in `scripts/content-pages/pages.mjs`, `config/content-redirects.json` (no crowdfunding key or target), and the 03/05 files of every package that mentions real estate, tokenization, REITs, crowdfunding or "fractional".

## Decision: **distinct, keep; full package** (no 301)

No live page owns "real estate crowdfunding" (blockchain or tokenized) with the same intent. Every real estate sibling package explicitly assigns that keyword to this URL, and the only pages that mention Reg CF do so in one table row or one FAQ, as one exemption among several.

## Twin table

| Page | What it owns | Overlap with this URL | Outcome |
|---|---|---|---|
| `/services/real-estate-tokenization-platform` | Property tokenization platform: SPVs, rent payouts, ERC-3643, transfer rules per exemption. 03 assigns "real estate crowdfunding (blockchain)" to this URL; Related links here | **Medium.** One Reg CF row in its exemptions table ("Integration with the portal, investment limits, a one-year transfer restriction") | Keep. This page owns the crowdfunding offering itself (intermediary, limits, funds, cancellation, Rule 501 token, post-raise records); no SPV/rent/standards content repeated. Linked in hero blockquote and Related |
| `/services/blockchain-reit-tokenization` | REIT shares, 5/50, NAV, redemptions, Reg A Tier 2 REITs. 03 assigns "real estate crowdfunding blockchain" here | Low–medium (Reg A) | REIT and Reg A REIT content left there; Reg A H2 here is property-vehicle generic and links to REIT page |
| `/services/blockchain-development-real-estate-agents` | Brokerages. 03/05 assign "real estate crowdfunding blockchain; Reg CF / Reg A+ platforms" here | None | Not linked (different audience) |
| `/industries/blockchain-development-real-estate` | Industry hub: title, closings, tokenization overview, exemptions table. 03 assigns "real estate crowdfunding blockchain" here; body links here for crowdfunding | Low | Linked in Related |
| `/howto/how-to-tokenize-real-estate` (two entries in `data/howtos.js`, ~2191 and ~4653) | Step-by-step tokenization; one line "Regulation CF: Up to $5M … through a registered funding portal" | Low | Linked; "how to tokenize real estate" not targeted |
| `/comparison/regulation-d-vs-regulation-a-plus-vs-cf` | Exemption comparison (all asset types) | Low–medium (Reg CF/Reg A facts) | Comparison intent left there; linked from the Reg A H2 and Related. Errors on it listed in file 10 §6 |
| `/cost/asset-tokenization-cost` | Cost intent | None | Two starting points copied and linked |
| `/services/asset-tokenization-platform` (pillar) | Platform for any asset; links to this URL | Low | Parent; "asset tokenization platform" not targeted |
| `/services/asset-tokenization-multi-tranche-architecture` | Tranches and waterfalls | None | Not linked (no shared intent) |
| `/services/blockchain-private-equity-venture-capital` | Fund-side tokenization (LP interests, feeders) | Low (shares register/transfer pattern) | Not linked; different asset and rules (Reg CF is closed to 3(c) funds anyway) |
| `/process/asset-tokenization-legal-structure` | Entity + token structure | Low | Linked once |
| `/hire/hire-security-token-developer` | Hiring | None | Linked once |
| `data/process.js` ~723 ("Regulation CF (Crowdfunding)" in a process page) | One paragraph | None | — |
| `config/content-redirects.json` | No key or target mentions crowdfunding | — | — |
| No `/industries/...crowdfunding`, `/hire/...crowdfunding`, `/comparison/...crowdfunding` or `/howto/...crowdfunding` page exists | | | |

Duplicate entries: only one `data/services.ts` entry for the slug (~line 4991). The content page shadows it; the entry is left in place, as with every other upgraded service page.

## Distinct angle

**The crowdfunding offering and what follows it:** Reg CF and Reg A+ property raises to the public, built around the intermediary (funding portal or broker-dealer, and what a portal may not do), investment limits across issuers, the qualified third party and cancellation rules, the Rule 501 one-year restriction enforced in the token, and the investor record after the raise (registered transfer agent, Rule 12g-6, Form C annual reports, holder-of-record counts). Real-estate-specific points: the Section 3(c) exclusion from Reg CF (mortgage and real estate fund vehicles) and the $25 million asset test for one-building vehicles. Not generic tokenization (real estate tokenization platform, pillar), not REIT shares, not the exemption comparison.

## Inbound links

Already in page copy: real estate tokenization platform (Related), asset tokenization pillar, real estate industry page. No change needed; all now land on the upgraded page.
