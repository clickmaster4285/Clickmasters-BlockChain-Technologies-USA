# 05 — Blog Outline and Internal Link Plan

## Final outline (as written in 06)

- **H1:** How to Build a Stablecoin Payment System: Architecture, Smart Contracts, Wallets and Settlement
- Intro and scope disclaimer
- **H2** What Is a Stablecoin Payment System? (three designs; primary vs secondary market)
- **H2** How Stablecoin Payments Work: A Worked Example (9-step B2B invoice + underpayment)
- **H2** Core Components of Stablecoin Payment Infrastructure (11-row table)
- **H2** Custodial vs. Non-Custodial Payment Architecture (comparison + wallet design)
- **H2** How Smart Contracts Support Stablecoin Payments (when not needed; use table; engineering requirements)
- **H2** Choosing the Right Blockchain Network (factors table; verified finality facts)
- **H2** Stablecoin Payment Settlement and Reconciliation (bank vs chain; policy; exceptions table)
- **H2** Security Risks and How to Reduce Them (12-row table)
- **H2** Compliance and Regulatory Considerations (US examples, EU, other)
- **H2** How Businesses Can Build a Stablecoin Payment Solution (10-step roadmap)
- **H2** Frequently Asked Questions (10 × H3)
- **H2** Conclusion
- **H2** Sources (table)

13 H2s and 10 H3s, with no skipped levels. About 3,230 words including tables.

## Service links

| Service | Verified URL | Anchor | Placement |
|---|---|---|---|
| Crypto Wallet Development | /services/crypto-wallet-development | "crypto wallet development" | End of the custody section, after wallet design |
| Smart Contract Development | /services/smart-contract-development | "smart contract development" | End of the smart contracts section, after audit positioning |
| Blockchain Payment Solutions → **crypto payment gateway development** | /services/crypto-payment-gateway-development **[CONFIRM]** | "crypto payment gateway development" (twice: network section for the per-chain table, roadmap for the service) | Network section + roadmap |

## Supporting links (all 200, 17 Dec 2026)

| URL | Anchor | Placement | Reason |
|---|---|---|---|
| /comparison/custodial-vs-non-custodial-wallet | custodial vs non-custodial wallet comparison | Custody section | Deeper comparison |
| /process/crypto-wallet-key-management | crypto wallet key management | Custody section | Key procedures |
| /process/smart-contract-audit-process | our audit process | Smart contracts section | Audit positioning |
| /blogs/crypto-payment-reconciliation | crypto payment reconciliation | Settlement section | Avoids duplicating reconciliation detail |
| /news/us-stablecoin-legislation | GENIUS Act explainer | Compliance | US stablecoin law detail |
| /contact | talk to our team | Conclusion | CTA |

## Cannibalization

| Page | Overlap | Resolution |
|---|---|---|
| /services/crypto-payment-gateway-development | Checkout steps, finality, refunds, US rules; title includes "Stablecoin Checkout, Settlement and Reconciliation" | The blog targets **"stablecoin payment system"** (architecture and decisions) and doesn't use "gateway" in headings. It omits the per-chain table and links to it. Recommend that the gateway page link back with the anchor "stablecoin payment system architecture" |
| /blogs/crypto-payment-reconciliation | Reconciliation | Blog summarizes in one paragraph + exception table and links out |
| /howto/how-to-accept-crypto-payments | Merchant acceptance (general crypto) | Different scope (all crypto, how-to). Not linked, because its accuracy wasn't reviewed in this task |
| /services/defi-stablecoin-mechanisms | Stablecoin design (issuer side) | Different intent |

## Recommended inbound links (owner action)

| From | Anchor |
|---|---|
| /services/crypto-payment-gateway-development ("Buy, Integrate or Build") | stablecoin payment system architecture |
| /services/crypto-wallet-development | wallets for stablecoin payments |
| /blogs/crypto-payment-reconciliation | how a stablecoin payment system is designed |
| /news/us-stablecoin-legislation | building a stablecoin payment system |

## URL

`/blogs/stablecoin-payment-system-architecture`. Returned 404 live, so it is free, and it follows the `/blogs/` convention.
