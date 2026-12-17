# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/news.js`, `data/listicles.js`, `data/glossary.js`, `data/faqs.js`, `data/blogs.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`) and `config/content-redirects.json` (no tax-related key).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| Any `/industries`, `/hire`, `/howto`, `/process`, `/comparison` or `/cost` page about crypto tax or 1099-DA | None exists. 1099-DA appears only as one or two sentences inside sector pages (small business, media, HR, gaming, real estate agents, fintech) | No twin. Not a 301 candidate |
| `/services/crypto-payment-gateway-development` | Has an H3 "Tax records and Form 1099-DA" for payment processors (PDAP $600 threshold, $10,000 stablecoin method, Notice 2025-33) and already links here with the anchor "Crypto tax reporting integration" | Different intent (accepting crypto payments). Its package lists "crypto tax reporting integration" as owned by this page. This page links back for PDAP detail and does not target payment terms |
| `/services/crypto-exchange-kyc-aml` | Identity verification at onboarding | Linked for W-9/W-8 collection; does not target KYC terms |
| `/services/crypto-exchange-aml-compliance`, `/services/crypto-exchange-regulatory-strategy` | Compliance and licensing | Related links only |
| `/news/defi-regulation-us-2025` | States the DeFi broker rule was repealed on 10 April 2025 | News background; linked from Related |
| `/services/crypto-exchange-development`, `/cost/crypto-exchange-development-cost` | Parent build and cost | Linked; this page is one component |

## Keyword ownership

| Keyword | Owner |
|---|---|
| crypto tax reporting integration, Form 1099-DA reporting/integration, 1099-DA cost basis, wallet-by-wallet cost basis, digital asset broker reporting, crypto tax reconciliation | **This page** |
| crypto payment gateway, PDAP payment details | Payment gateway service page |
| crypto exchange KYC / AML / regulatory strategy | Respective exchange service pages |
| crypto exchange development and its cost | Exchange service and cost pages |
| DeFi regulation news | News page |

## Inbound links

Before: `/services/crypto-payment-gateway-development` links here (workstream table, anchor "Crypto tax reporting integration"). Nothing else besides the `/services` listing.

Recommended (not applied, to avoid editing other packages without review): `/services/crypto-exchange-development` and `/services/crypto-exchange-kyc-aml` could link "Form 1099-DA reporting" here where they mention tax or W-9 collection. Owner to approve.

## Duplicate entries

`data/services.ts` has one `crypto-tax-reporting-integration` entry (checked). It is shadowed by the content page once registered; the file is not edited.
