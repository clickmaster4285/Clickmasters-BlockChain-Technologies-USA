# SEO Package: /listicles/best-crypto-payment-gateways

**Status:** applied 11 December 2026 (not committed). **SEO score:** 38 → 88. No ranking, CTR or click change is claimed.

## Decision

Keep the URL. Rebuild the listicle as a registered content page with Article schema (`schema: "article"`), like /listicles/best-blockchain-platforms-enterprise. Six options are compared: BitPay, Coinbase Business, Stripe stablecoin payments, BTCPay Server, OpenNode and a custom gateway. NOWPayments was moved to "Options we left out" because its merchant terms exclude US residents and citizens.

## Files

| File | Purpose |
|---|---|
| 06-fact-check-and-evidence.md | Every provider, compliance and tax claim with source and how it was checked; old claims removed |
| 10-images.md | Hero, models chart and OG image (generated) |
| 10-quality-review.md | Before state, GSC status, verification, arithmetic check, owner items |
| 11-page-content.md | Build source for scripts/content-pages/build.mjs |

## Site files changed

- `scripts/content-pages/pages.mjs`: new entry `listicle-best-crypto-payment-gateways` (dates 2025-06-23 / 2026-12-11)
- `data/content-pages/index.ts`, `data/content-pages/listicle-best-crypto-payment-gateways.json`, `data/content-pages/paths.json`
- `config/description-overrides.ts`: new description (title override unchanged)
- `data/listicles.js`: hub card title, excerpt, dateModified 2026-12-11
- `scripts/content-images/pages/listicle-best-crypto-payment-gateways.mjs` → `public/images/listicles/best-crypto-payment-gateways/`
