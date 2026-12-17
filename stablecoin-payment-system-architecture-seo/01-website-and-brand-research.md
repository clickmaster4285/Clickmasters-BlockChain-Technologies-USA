# 01 — Website and Brand Research

**Date:** 17 December 2026
**Method:**
- Live checks on https://clickmastersblockchaintechnologies.com: titles and status codes via curl, and all 21 sitemaps (550 URLs).
- Repo inspection: `scripts/content-pages/pages.mjs`, `content/*-seo/`, `data/*`.

## Brand, tone and conventions

ClickMasters writes as an engineering firm. Its pages give dated, sourced facts, label rules by jurisdiction, include "not legal advice" statements, avoid inflated claims and end with a free-call CTA.

Blogs live at `/blogs/<slug>`. Their source is `content/blog-<slug>-seo/11-page-content.md`, and the template emits BlogPosting, FAQPage and BreadcrumbList schema (seen on earlier blogs).

## Service verification (live, 17 Dec 2026)

| Requested service | Live URL | Status | Notes |
|---|---|---|---|
| Smart Contract Development | /services/smart-contract-development | 200 | |
| Crypto Wallet Development | /services/crypto-wallet-development | 200 | |
| **Blockchain Payment Solutions** | — | **No page with this name** | `/services/blockchain-payment-solutions`, `/services/blockchain-payment-development`, `/services/crypto-payment-gateway` and `/services/stablecoin-development` all return **404** |
| ↳ closest existing service | /services/crypto-payment-gateway-development | 200 | "Crypto Payment Gateway Development: Stablecoin Checkout, Settlement and Reconciliation". It covers merchant acceptance, payment workflows, monitoring, settlement and reconciliation, which matches every item the brief lists for "Blockchain Payment Solutions". **Used as that service. [CONFIRM]** |

**Broken redirect:** `/service/blockchain-payment-solutions` returns 301 to `/services/blockchain-payment-solutions`, which is **404** (the `/service/*` catch-all). Owner fix: redirect it to `/services/crypto-payment-gateway-development`. This is the third slug with the same pattern this session, after oracle integration and interoperability.

## Related existing content (all 200)

| URL | Title | Relationship |
|---|---|---|
| /services/crypto-payment-gateway-development | Crypto Payment Gateway Development | **Overlap: checkout, finality by chain, refunds, US rules.** Commercial page; primary keyword "crypto payment gateway development" |
| /blogs/crypto-payment-reconciliation | Crypto Payment Reconciliation Guide | Reconciliation depth; linked |
| /howto/how-to-accept-crypto-payments | How to Accept Crypto Payments | Merchant how-to (crypto in general); not linked (not reviewed in this task) |
| /news/us-stablecoin-legislation | GENIUS Act: US Stablecoin Law Explained | Linked from the compliance section |
| /comparison/custodial-vs-non-custodial-wallet | Custodial vs Non-Custodial Wallet Guide | Linked |
| /process/crypto-wallet-key-management | Crypto Wallet Key Management | Linked |
| /services/defi-stablecoin-mechanisms | Stablecoin Mechanisms: Peg Design and Risks | Issuer-side stablecoin design; different intent |
| /comparison/cbdc-vs-stablecoin | CBDC vs stablecoin | Different intent |
| /case-studies/case-study-stablecoin-payroll-protocol, /case-studies/case-study-cross-border-payment-blockchain | Both titled "Illustrative Case Study" | Not linked as proof; they are labelled illustrative |
| /listicles/best-crypto-payment-gateways, /faqs/crypto-payment-gateway-faq | Gateway listicle and FAQ | Not linked; they serve the gateway page |

## Brand facts used

- Founded 2022; 1,000+ projects across blockchain, Web3 and software. The article says explicitly that this is not a payments-specific total.
- Free first call.
- Audits: ClickMasters audits payment contracts written by other teams. For contracts it builds, it recommends an independent audit, priced by the audit firm. Internal review is described as not equivalent to an independent audit.
- ClickMasters is described as a software developer, **not** a money transmitter, payment processor, custodian or law firm.

No clients, results, testimonials, certifications or partnerships are used.
