# 09 — On-Page SEO and Internal Links

## 1. Metadata

| Element | Value | Length |
|---|---|---|
| SEO title | Crypto Exchange KYC and Identity Verification \| Clickmasters | 60 chars, 544px (limit 561px) |
| Meta description | Crypto exchange KYC built into onboarding: ID and liveness checks, deepfake defenses, KYB beneficial owners and risk tiers your compliance team sets. | 149 |
| H1 | Crypto Exchange KYC Integration: Identity Verification and Onboarding | 69 |
| URL | /services/crypto-exchange-kyc-aml (unchanged) | — |
| Breadcrumb | Home › Services › Crypto Exchange KYC | — |
| Kicker / navLabel | Crypto Exchange Development / Crypto Exchange KYC | — |
| OG image | /images/crypto-exchange-kyc-aml/og-crypto-exchange-kyc-aml.webp | 1200×630 |
| Body | ~4,100 words incl. FAQ; 10 FAQs; hero + 3 in-body diagrams | — |

## 2. Heading tree

H1 → What US Rules Require at Onboarding · Onboarding Rule Changes in 2025 and 2026 · The Onboarding Flow, Step by Step · Verification Tiers Your Compliance Officer Sets · KYB: Business Accounts and Beneficial Owners · Deepfakes, Synthetic Identities and Document Fraud · Selfies, Face Data and State Biometric Laws · How the KYC Integration Is Built · Who Does What: Onboarding Software vs. Your Compliance Program · Onboarding Mistakes We Correct · How We Build It · Cost · Related · FAQ (H3 × 10) · Plan Your Exchange's Onboarding.

No H2 uses the AML page's head terms (AML compliance, monitoring, Travel Rule, SAR case management).

## 3. Snippet targets

- Definition: first sentence ("Crypto exchange KYC is how an exchange confirms who a customer is…").
- Table snippets: rule → system table; deepfake red flag → control table; tier pattern table.
- FAQ answers stand alone: CDD rule scope, record retention (5 years / NY 7), BIPA and KYC selfies, sanctions match at onboarding.

## 4. Map position

Depth page under What We Do › Build › Crypto Exchange Development, sibling of the AML page. No nav item and no pillar card (consistent with the AML page).

## 5. Internal links (12 unique body paths)

/contact; /services/crypto-exchange-aml-compliance (+ anchors `#screening-deposits-and-withdrawals`, `#transaction-monitoring-rules-for-crypto-exchanges`, `#sar-case-management-from-alert-to-filing`, all present in the generated AML JSON); /services/crypto-exchange-regulatory-strategy; /services/biometric-wallet-authentication; /tools/blockchain-technical-due-diligence; /process/smart-contract-audit-process; /services/blockchain-post-launch-support; /cost/crypto-exchange-development-cost; /services/crypto-exchange-development; /comparison/blockchain-customer-identity-management; /howto/how-to-start-crypto-exchange; /glossary/regulatory-glossary. `seo-validate --static` reported no broken or redirected internal links.

## 6. Inbound links

| Source | Anchor | Action |
|---|---|---|
| `/services/blockchain-advisory-security` (11 line 211) | "crypto exchange KYC" (+ separate AML link) | Already fixed by another session; no edit |
| `/services/crypto-exchange-aml-compliance` (lines 26, 178) | "crypto exchange KYC/AML integration" | Keep. Optional later: "crypto exchange KYC" |
| `/services/crypto-exchange-development` (07 line 307) | "crypto exchange KYC/AML integration" | Recommended: "crypto exchange KYC integration" (not edited; owner/other session) |
| `/industries/blockchain-development-finance` (11 line 163) | "KYC and AML compliance builds" | Optional: add the AML page link (file 05 §3 row 5) |
| `/services/crypto-wallet-development`, `/services/asset-tokenization-platform`, `/solution` | KYC/AML pipeline anchors | Keep |

**Recommended new inbound:** `/services/biometric-wallet-authentication` FAQ "Does biometric login make our app subject to BIPA?" mentions "a selfie check during identity verification"; a link to this page there would be natural (not edited).

**External (~25):** FinCEN ×4, eCFR ×7, Cornell LII ×2, Federal Register ×2, NIST, FATF, ilga.gov, Texas statutes, Washington RCW. Primary sources only on the page.

## 7. Schema (rendered by the content-page template)

FAQPage (10 Q&As), Service, BreadcrumbList, plus site-wide Organization/WebSite.
