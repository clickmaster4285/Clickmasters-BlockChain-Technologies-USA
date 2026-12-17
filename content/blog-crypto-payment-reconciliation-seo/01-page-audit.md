# 01 — Service page and site audit

**Supported page:** /services/crypto-payment-gateway-development (checked 15 December 2026 from `content/crypto-payment-gateway-development-seo/11-page-content.md` and the local build).

## Service page
- Primary keyword "crypto payment gateway development" (commercial). H1: "Crypto Payment Gateway Development: Stablecoin Checkout, Settlement and Reconciliation".
- Covers: scope; buy/integrate/build; stablecoin checkout steps (step 8 "Reconcile" in one sentence); deposit addresses vs checkout contract; **per-chain confirmation table (Bitcoin, Ethereum, Base, Solana, Polygon, Tron)**; **quotes, underpayments, refunds and settlement rules table**; reference architecture; 2025–26 changes; US rules (FinCEN, state MTL, GENIUS Act, sanctions, 1099-DA, card data); process; cost; buyer questions; when not to build; 12 FAQs; CTA.
- Supported assets in copy: stablecoins (USDC etc.), BTC, ETH; fiat settlement through partners; webhooks; accounting exports.

## Related content
| URL | Covers | Handling |
|---|---|---|
| /howto/how-to-accept-crypto-payments | Getting started accepting crypto | Linked; not repeated |
| /howto/how-to-integrate-crypto-payment-gateway | 301 → how-to-accept-crypto-payments | Not linked (redirect) |
| /listicles/best-crypto-payment-gateways | Processor comparison | Linked |
| /services/crypto-tax-reporting-integration | 1099-DA, tax reconciliation | Linked for tax |
| /cost/blockchain-development-cost | Cost | Linked |
| /services/crypto-wallet-development | Wallets | Linked |

## Gap
No page explains how payments are matched to orders, what records finance needs, how to make webhook processing reliable, or how periodic reconciliation works. The blog covers that and links to the service page for per-chain confirmation rules and refund policy rather than repeating them.
