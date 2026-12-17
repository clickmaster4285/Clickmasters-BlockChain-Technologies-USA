# 03 — Competitor and Content Gap Analysis

**Date:** 17 December 2026
**Method:** primary pages were fetched and read as text. Agency and explainer pages were assessed from search results during research and from the site's earlier gateway research (`content/crypto-payment-gateway-development-seo/`). **No ranking or traffic data is claimed.**

## Sources reviewed

| # | Source | Type | Strength | Gap / limitation |
|---|---|---|---|---|
| 1 | Stripe, Stablecoin payments docs | Payment provider | Precise product limits: tokens/networks, local-currency settlement, refunds to wallet, no disputes, $10,000 per transaction | Covers its own product only; doesn't explain building your own |
| 2 | Shopify, "Stablecoins on Shopify" | Platform news | Mainstream merchant acceptance | Announcement, not architecture |
| 3 | Visa, US USDC settlement release | Card network | Shows bank-level settlement use | Not merchant checkout |
| 4 | Circle, USDC overview + stablecoin-evm | Issuer | Backing, redemption, attestations; contract features (blacklist, EIP-3009, permit) | Issuer perspective |
| 5 | Tether transparency page | Issuer | Reserve reporting | Fetched; not cited in the article, which uses USDC as the fiat-backed example |
| 6 | Federal Reserve FEDS Note (Feb 2024) | Research | Three designs, primary vs secondary markets, SVB depeg | Not about payment systems |
| 7 | Safe docs | Wallet infrastructure | Smart-account controls | Product docs |
| 8 | ESMA MiCA page | Regulator | EU framework | High level |
| 9 | FinCEN 2019 CVC guidance, OFAC, IRS | Regulators | US obligations | Not design guidance |
| 10 | ClickMasters gateway service page | Own site | Deep checkout, finality and US rules | Commercial; checkout-focused |
| — | Coinbase payments / BitPay | Payment providers | Known merchant products | Coinbase Commerce's self-managed product ended 31 Mar 2026 (recorded in the gateway research); not re-verified, so not used |
| — | Agency "stablecoin payment gateway development" pages (search results) | Service competitors | Feature lists, CTAs | Generic: "instant", "near-zero fees", "borderless"; rarely cover finality, the matching engine, exceptions, issuer freezes or the gap between settlement and bank payout |

## Gaps the article fills

1. **Stablecoin models compared** with a regulator source, showing that "$1" is an expectation and that primary and secondary markets differ.
2. **A full worked example** with a B2B invoice and an underpayment case, rather than a consumer QR-code demo.
3. **A component table** that isolates the *matching and rules engine*, the part most guides skip.
4. **"Do you even need a contract?"** answered directly, including the EIP-3009/2612 signed-payment option with standard status.
5. **On-chain confirmation ≠ bank settlement**, stated explicitly with Stripe's real limits.
6. **An exception table** (under/over/late/wrong network/duplicate/refund).
7. **A risk table** that includes fake tokens, issuer blacklists and duplicate webhook processing.
8. **Compliance framed by fund flow** (own goods vs. receiving for others), with jurisdiction labels and no blanket conclusions.

## Claims competitors make that the article avoids

"Instant settlement", "zero fees", "anonymous payments", "compliant by design", "unhackable", or presenting announcements and pilots as generally available products.
