# 01 — Page audit, overlap audit and URL decision

Date: 16 December 2026. Supporting article for `/services/crypto-exchange-kyc-aml`.

## Target service page (read only, not changed)

Source: `content/crypto-exchange-kyc-aml-seo/11-page-content.md` (about 4,400 words).

- SEO title: "Crypto Exchange KYC and Identity Verification | Clickmasters"
- Meta: "Crypto exchange KYC built into onboarding: ID and liveness checks, deepfake defenses, KYB beneficial owners and risk tiers your compliance team sets."
- H1: "Crypto Exchange KYC Integration: Identity Verification and Onboarding"
- H2s: What US Rules Require at Onboarding; Onboarding Rule Changes in 2025 and 2026; The Onboarding Flow, Step by Step; Verification Tiers Your Compliance Officer Sets; KYB: Business Accounts and Beneficial Owners; Deepfakes, Synthetic Identities and Document Fraud; Selfies, Face Data and State Biometric Laws; How the KYC Integration Is Built; Who Does What; Onboarding Mistakes We Correct; How We Build It; Cost; Related; FAQ (10); Plan Your Exchange's Onboarding.
- Intent: commercial, onboarding-focused.

**The brief describes an older version of this page.** It lists SAR filing triggers, transaction monitoring and a broad KYC/AML pipeline. The live page was rebuilt as an onboarding and identity-verification page. Its own metadata says Travel Rule, transaction monitoring, sanctions screening and SAR handling are owned by `/services/crypto-exchange-aml-compliance`. It mentions the Travel Rule only in a pointer to that page.

## Overlap audit

| Page | Intent | Travel Rule coverage | Handling |
|---|---|---|---|
| /services/crypto-exchange-kyc-aml | Commercial: onboarding and identity verification | Pointer only | Target. Linked twice with different anchors; article explains that Travel Rule data depends on onboarding data |
| /services/crypto-exchange-aml-compliance | Commercial: monitoring, screening, Travel Rule messaging, SAR | H2 "Travel Rule Compliance for Crypto Exchanges" (~130 words), US threshold FAQ, a 2025–2026 regulatory changes table; secondary keyword "Travel Rule compliance for crypto exchanges" | Highest overlap risk. Article avoids that phrase as primary, goes far deeper on implementation, and links to the AML page as the service for these systems |
| /blogs/crypto-aml-red-flags | Informational: AML red flags | Travel Rule data as a red-flag source (3 mentions) | Linked from the CTA |
| /services/crypto-exchange-development | Commercial: exchange build | Passing mentions | Linked from the CTA |
| /services/crypto-exchange-regulatory-strategy | Legacy services.ts page: licensing strategy | None substantive | Linked once (jurisdiction choice) after live 200 check |
| /services/crypto-exchange-customer-support | Legacy page | None | Not linked (not relevant) |
| /glossary (regulatory glossary), data/glossary.js | FATF definition | One-line definition | None needed |
| Others (payment gateway, fintech, finance industry, tokenization) | Various | Passing mentions | None |

No "CEX compliance engine" page exists. No /blogs, /howto, /resources or /process page covers the Travel Rule transfer lifecycle, counterparty identification, messaging integration, failure handling or testing.

## Gap established before writing

1. The target page explains onboarding: identity, liveness, KYB, risk tiers.
2. The only Travel Rule content is a short section on the AML compliance service page.
3. No article overlaps with an implementation guide.
4. Uncovered intent: how an exchange actually implements Travel Rule information exchange in its transfer flows (informational, technical).
5. The article supports the target by showing why outbound Travel Rule data depends on onboarding data, and links to the AML page for the commercial Travel Rule service intent.

## URL decision

The brief's `/howto/crypto-travel-rule-compliance` was provisional. New articles on this site live at `/blogs/<slug>`; `/howto/` is a legacy route. The slug was changed from "compliance" to **implementation** because "Travel Rule compliance for crypto exchanges" is already a secondary keyword of `/services/crypto-exchange-aml-compliance`. Final URL: **/blogs/crypto-travel-rule-implementation**. Confirmed unused in data/blogs.ts, data/howtos.js, pages.mjs and paths.json.
