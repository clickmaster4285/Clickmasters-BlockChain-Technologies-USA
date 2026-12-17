# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Crypto Tax Reporting Integration for 1099-DA \| Clickmasters | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Crypto tax reporting integration for US brokers, exchanges and DeFi apps: Form 1099-DA files, wallet-by-wallet cost basis, lot tracking and reconciliation. | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Crypto Tax Reporting Integration: Form 1099-DA, Cost Basis and Reconciliation | `pages.mjs` h1 and file 11 |
| Canonical | /services/crypto-tax-reporting-integration | Route default |
| OG image | og-crypto-tax-reporting-integration.webp (1200×630) | `pages.mjs` og |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Crypto Tax Reporting Integration: Form 1099-DA, Cost Basis and Reconciliation
  - H2 What Changed: Form 1099-DA From 2025 to 2027 (image; hero CTA anchor `#what-changed-form-1099-da-from-2025-to-2027`)
  - H2 Who Has to Report, and Who Does Not
  - H2 What a Form 1099-DA Record Needs
  - H2 Cost Basis Wallet by Wallet (image)
    - H3 A lot book that never pools wallets (type-checked sketch)
  - H2 The Tax Data Pipeline We Build (image)
  - H2 Reconciliation and Corrections
  - H2 DeFi Protocols and Wallet Apps: Exports Instead of Forms
  - H2 Backup Withholding, TINs and State Filing
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Tax Reporting Build
  - Template: "Discuss your project", "At a glance", "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| crypto payment gateway development / crypto payment gateway | /services/crypto-payment-gateway-development | Key points, who-reports table, Related |
| blockchain oracle integration | /process/blockchain-oracle-integration | Pipeline step 3 |
| crypto exchange KYC | /services/crypto-exchange-kyc-aml | Pipeline, Related |
| DeFi development company | /services/defi-development-company | DeFi exports H2 |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| crypto exchange development cost | /cost/crypto-exchange-development-cost | Cost |
| Crypto exchange development | /services/crypto-exchange-development | Related |
| Crypto exchange AML compliance | /services/crypto-exchange-aml-compliance | Related |
| Crypto exchange regulatory strategy | /services/crypto-exchange-regulatory-strategy | Related |
| DeFi regulation in the US | /news/defi-regulation-us-2025 | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

All destinations exist (`seo-validate --static`: 766 passed, 0 failed). The three dead legacy links (`/blockchain-regulatory-compliance-us/`, `/defi-development-company/`, `/crypto-wallets-for-business/`) are gone.

## External links (all primary sources)

IRS: Rev. Proc. 2024-28, Notice 2025-33, Notice 2026-20 (PDFs), Form 1099-DA instructions, General Instructions for Certain Information Returns, IR-2026-29 release, CF/SF exclusion page. Congress: Public Law 119-5.

## Inbound links (recommended, not applied)

| From | Anchor | Note |
|---|---|---|
| `/services/crypto-payment-gateway-development` | already links ("Crypto tax reporting integration") | Keep |
| `/services/crypto-exchange-development` | Form 1099-DA reporting | Owner approval; edits another page |
| `/services/crypto-exchange-kyc-aml` (W-9/W-8 collection, if mentioned) | crypto tax reporting integration | Check wording first |
| `/industries/blockchain-for-small-business` (1099-DA sentence) | Form 1099-DA | Optional |

## Schema

Rendered: Service, FAQPage (10 Questions), one BreadcrumbList (Home › Services › Crypto Tax Reporting Integration), Organization/WebSite from the layout, ImageObject for hero and OG.
