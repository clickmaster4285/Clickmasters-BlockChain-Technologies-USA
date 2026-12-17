# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the dev-server sitemap (552 URLs), `components/landing/nav-config.ts`, `components/landing/Footer.tsx`, `data/content-pages/*.json`, `data/services.ts` (no other "payment" or "merchant" service slug exists) and the registered fintech, small-business and AML packages.

## Related pages

| URL | Title / H1 (live) | Intent | Overlap | Decision |
|---|---|---|---|---|
| `/industries/blockchain-development-fintech` | "Blockchain Development for FinTech" / "...Stablecoin Payments and Compliance" (registered package) | Industry overview: payouts, remittances, licensing, platforms | **High topic overlap** (stablecoins, licensing, GENIUS) but different intent; its 05 already assigns "merchant crypto payment gateway build" here | **Keep and differentiate.** Fintech owns payouts, remittances and licensing in depth; this page owns the build of a merchant/platform gateway and links to the fintech licensing anchor |
| `/industries/blockchain-for-small-business` | "Blockchain for Small Business: Payments, Loyalty and Invoices" (registered) | Small business; processor-first | Medium ("accept crypto") | Keep; linked to its `#accepting-crypto-and-stablecoin-payments` anchor. It sends readers who outgrow processors here |
| `/services/crypto-exchange-aml-compliance` | "Crypto Exchange AML Compliance Systems: Monitoring, Screening and Travel Rule" (registered) | AML systems for exchanges/VASPs | Low–medium (screening, Travel Rule) | Keep; this page mentions screening and Travel Rule only as gateway requirements and links there |
| `/howto/how-to-accept-crypto-payments` | "How to Accept Crypto Payments for Your Business" | Informational, merchant setup | Medium (options and fees) | Keep as the merchant how-to; linked from Related |
| `/howto/how-to-integrate-crypto-payment-gateway` | "How to Integrate a Crypto Payment Gateway" | Informational | **High with the accept how-to** (same three/four option structure, same processors and prices) and with this page's legacy copy | **301 → `/howto/how-to-accept-crypto-payments`** after merging its integration steps there (see below) |
| `/listicles/best-crypto-payment-gateways` | "Best Crypto Payment Gateway Solutions for US Businesses" (reviewed Dec 2026) | Processor comparison | Medium ("when to build your own") | Keep; owns processor comparison; linked from the model table and Related |
| `/faqs/crypto-payment-gateway-faq` | "Crypto Payment Gateway FAQ — How Crypto Payments Work for Businesses" | Definitions | Low–medium | Keep; this page's FAQ answers build questions; linked in Related |
| `/services/crypto-wallet-development` | "Crypto Wallet Development: Secure, Scalable Digital Asset Wallets" | Wallet vendor | Low | Keep; linked (customer and treasury wallets) |
| `/services/crypto-exchange-development`, `/services/crypto-exchange-kyc-aml` | Exchange builds | Low | Keep; not linked from the body (exchange intent) |
| `/services/crypto-tax-reporting-integration` | "Crypto Tax Reporting Software Integration" (legacy) | Tax exports for DeFi/exchanges | Low | Keep; linked from the workstream table |
| `/comparison/cbdc-vs-stablecoin`, `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency` | Comparisons | Low | Not linked (accuracy issues below) |
| `/news/us-stablecoin-legislation` | "US Stablecoin Legislation — The GENIUS Act Is Law" | News | Low | Not linked (primary sources used instead; wording issue below) |
| `/case-studies/case-study-cross-border-payment-blockchain`, `/case-studies/case-study-stablecoin-payroll-protocol` | Illustrative cases | Low | Cross-border case linked once as "illustrative" |
| `/cost/blockchain-development-cost`, `/cost/web3-development-cost` | Cost guides (rows for gateway / payment acceptance) | Cost | Low (no gateway cost page exists) | Keep; quoted, attributed and linked |
| `/industries/blockchain-development-retail`, `/services/blockchain-development-retail`, `/services/blockchain-for-small-business`, `/services/blockchain-development-finance` | Retail / SMB / finance | Low | No action for this page (duplicates noted below) |

## Keyword ownership

| Keyword | Owner |
|---|---|
| crypto payment gateway development (company, services); custom / stablecoin payment gateway development; build a crypto payment gateway | **This page** |
| how to accept / integrate crypto payments | `/howto/how-to-accept-crypto-payments` |
| best crypto payment gateways | `/listicles/best-crypto-payment-gateways` |
| crypto payment gateway FAQ / definitions | `/faqs/crypto-payment-gateway-faq` |
| blockchain development for fintech; stablecoin payouts; remittances | `/industries/blockchain-development-fintech` |
| blockchain for small business | `/industries/blockchain-for-small-business` |
| crypto exchange AML compliance | `/services/crypto-exchange-aml-compliance` |

## Redirect recommendations

1. **`/howto/how-to-integrate-crypto-payment-gateway` → `/howto/how-to-accept-crypto-payments` (301).** Same options-by-complexity structure, same processors (incl. the ended self-managed Coinbase Commerce) and the same $15,000–$40,000 / 5–8 week figures; one how-to can own the informational query. Merge its webhook/API integration steps into the surviving page first; update the footer/related-link sources, the title override (`config/title-overrides-2026.ts` line ~237) and the sitemap.
2. Not for this cluster but found during the check (probable duplicates, verify when upgraded): `/services/defi-stablecoin-mechanics` vs `/services/defi-stablecoin-mechanisms` (near-identical titles); `/comparison/cbdc-vs-stablecoin` vs `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency`; legacy `/services/blockchain-for-small-business`, `/services/blockchain-development-retail` and `/services/blockchain-development-finance` beside their registered `/industries/...` pages.

No redirect for this URL: it is the slug-exact owner of the service query and receives the footer and `/solution` links.

## Issues found on other pages

- `/howto/how-to-accept-crypto-payments` and `/howto/how-to-integrate-crypto-payment-gateway`: recommend Coinbase Commerce ("USDC fee-free"), whose self-managed product ended 31 Mar 2026; "Custom Gateway … 0.2–0.4% fee, best for over $1M/year" unsourced.
- `/faqs/crypto-payment-gateway-faq`: "0.3–0.5% vs 2.9%+ for cards" unsourced; FinCEN answer covers merchants only, not processors.
- `/comparison/cbdc-vs-stablecoin`: "USDC is 100% backed by US Treasuries, settles in 4 minutes, and costs $0.08 per transaction" — reserve description and the 4-minute/$0.08 figures are unsupported (the fintech package already rejected "4-minute settlement").
- `/news/us-stablecoin-legislation`: "Key Insight" still says the Act "would" establish the framework although the page title says it is law; check it gives the 18 Jan 2027 effective date and the OCC final rule (21 Oct 2026).
- `/industries/blockchain-for-small-business`: hero trust bullet "Mutual NDA before the first call" — the owner rejected NDA claims.
- `/services/blockchain-for-small-business`, `/services/blockchain-development-retail`, `/services/crypto-tax-reporting-integration`: legacy template with "OpenZeppelin Defender" (retired 1 Jul 2026) and "Build 3-8 weeks"; retail service claims "340% repeat visit increase documented" without a source.
- `/cost/blockchain-development-cost` (gateway $15,000 / $40,000–$80,000 / $150,000+) and `/cost/web3-development-cost` (payment acceptance $15,000–$40,000, 5–10 weeks) use different scopes for similar work; consider aligning the row labels.
- Duplicate legacy `crypto-payment-gateway-development` records in `data/services.ts` (~9714, ~11827) with unsourced market figures and "MATIC"; not rendered but should not be reused.
