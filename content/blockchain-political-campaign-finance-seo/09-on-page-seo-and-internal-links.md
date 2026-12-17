# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Blockchain Campaign Finance Systems \| Clickmasters (50 chars) | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Blockchain campaign finance systems for US campaigns, PACs and vendors: crypto contributions, contributor checks, limits, aggregation and FEC reporting. (152 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Blockchain for Political Campaign Finance: Crypto Contributions, Limits and Reporting | `pages.mjs` h1 and file 11 |
| Canonical | /services/blockchain-political-campaign-finance | Route default |
| OG image | og-blockchain-political-campaign-finance.webp (1200×630) | `pages.mjs` og |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Blockchain for Political Campaign Finance: Crypto Contributions, Limits and Reporting
  - Template: "Discuss your project", "At a glance"
  - H2 What Blockchain Changes in Campaign Finance, and What It Does Not
  - H2 The Federal Rules a Contribution System Has to Apply (hero CTA anchor `#the-federal-rules-a-contribution-system-has-to-apply`)
  - H2 Contribution Limits for 2025–2026
  - H2 Accepting Crypto Contributions Step by Step (image)
  - H2 Contributor Identification and Aggregation (image)
  - H2 Prohibited Sources and Red Flags
  - H2 Reporting and the Audit Trail (image)
  - H2 State Rules Differ
  - H2 Where a Ledger Helps and Where It Does Not
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Contribution System
  - Template: "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| blockchain for government | /industries/blockchain-development-government | Key points, Related |
| nonprofit donor engagement / Blockchain for nonprofit donor engagement | /services/blockchain-nonprofit-donor-engagement | Key points, Related |
| how to accept crypto payments | /howto/how-to-accept-crypto-payments | Key points |
| crypto AML compliance | /services/crypto-exchange-aml-compliance | Prohibited sources, Related |
| wallet key management | /process/crypto-wallet-key-management | Ledger options, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| integrating blockchain with an existing business | /howto/how-to-integrate-blockchain-existing-business | How We Build It |
| crypto payment gateway / Crypto payment gateway development | /services/crypto-payment-gateway-development | How We Build It, Related |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It |
| Enterprise blockchain cost guide | /cost/enterprise-blockchain-cost | Cost |
| Crypto exchange KYC | /services/crypto-exchange-kyc-aml | Related |
| Crypto tax reporting integration | /services/crypto-tax-reporting-integration | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

13 distinct destinations; all exist (`seo-validate --static`: 770 passed, 0 failed). The two dead legacy links (`/enterprise-blockchain-solutions/`, `/blockchain-development-services/`) are gone.

## External links (primary sources)

FEC: AO 2014-02, bitcoin contributions guidance, liquidating bitcoins guidance, contribution limits page, 2025–2026 limits notice. eCFR Title 11: 100.12, 102.8, 102.9, 103.3, 104.3, 104.5, 104.7, 104.18, 110.1, 110.4, 110.20, 114.2. US Code via LII: 52 U.S.C. 30121, 30122. OFAC FAQ 562. California FPPC cryptocurrency fact sheet. All 21 returned 200 on 9 December 2026.

## Inbound links (recommended, not applied)

| From | Anchor | Note |
|---|---|---|
| /industries/blockchain-development-government | blockchain campaign finance | Readers looking for "elections" may mean campaigns |
| /howto/how-to-accept-crypto-payments | crypto campaign contributions | One line: political committees follow election law |
| /services/blockchain-nonprofit-donor-engagement (when rewritten) | political contributions | "Not for political contributions" pointer |

## Schema

Service, BreadcrumbList (Home › Services › Blockchain Campaign Finance) and FAQPage (10 questions) emitted by the content page template; verified in the rendered HTML (one of each).

## Keywords in place

Primary "blockchain campaign finance" in title, H1, first sentence, meta, nav label, kicker image text and FAQ 9. Secondary crypto-contribution, FEC, limits and aggregation terms in H2s and FAQ. Must-not-target terms from file 03 appear only as link anchors to their owners.
