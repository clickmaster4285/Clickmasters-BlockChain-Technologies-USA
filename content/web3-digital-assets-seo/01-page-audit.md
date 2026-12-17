# 01 — Page Audit

**Audited:** 5 December 2026, local dev server (http://localhost:3000) and the repository working tree.

## 1. Current state of the URL

| Item | Finding |
|---|---|
| URL | `/services/web3-digital-assets` |
| Status | **404.** No entry in `scripts/content-pages/pages.mjs` or `data/content-pages/index.ts`; no `data/content-pages/web3-digital-assets.json` |
| Navigation | The working-tree `components/landing/nav-config.ts` already links the "What We Do › Web3 & Digital Assets" group heading to this URL (line ~148). Visitors who click the heading hit a 404 until the page is registered |
| Sibling pillars | `/services/blockchain-engineering` is live (200). `/services/blockchain-advisory-security` is in progress elsewhere and not linked from this page |
| Prior partial work | An earlier agent left drafts of `10-images.md`, `11-page-content.md`, an image script and 9 images. Reviewed critically: structure reused; 2 unverified company claims, 3 `[CONFIRM]` notes, an invented 6-stage delivery model, an unverified Bitget attribution and one British spelling were removed or corrected (see file 10 §4) |

## 2. Child and related pages (all return 200)

| Page | Role under this hub | Live H1 |
|---|---|---|
| /services/web3-development-company | Full Web3 products; adding Web3 to existing apps | Web3 Development Company for Products People Actually Use |
| /services/dapp-development | Decentralized apps and their UX | DApp Development Services: Decentralized Apps with Production-Grade UX |
| /services/nft-development-company | NFT contracts, minting, marketplaces (nav: "NFT Marketplace Development") | NFT Development Company for Tokens That Do Something |
| /services/crypto-wallet-development | Non-custodial, custodial, MPC, smart account wallets | Crypto Wallet Development: Secure, Scalable and User-Friendly Digital Asset Wallets |
| /howto/how-to-launch-a-token | Token launch (nav: "Token Development") | How to Launch a Token: A Step-by-Step Guide… |
| /services/crypto-exchange-development | CEX, DEX, hybrid | Crypto Exchange Development Company for Platforms That Handle Real Money |
| /services/asset-tokenization-platform | Tokenized RWAs | Asset Tokenization Platform Development Company |
| /services/defi-development-company | DeFi protocols (related, not in the nav group) | DeFi Development Company: DEXs, Lending, Vaults and Perps |
| /cost/* (7 guides) | Source of every price on the pillar | — |
| /services/blockchain-engineering | Sibling pillar | Blockchain Engineering Services: From Architecture to Production |

## 3. Gaps the pillar must fill

1. No page explains how the digital asset products relate (asset → custody → compliance → app → market).
2. No single place routes a buyer by outcome ("I want to tokenize a fund") to the right child.
3. Custody models and their US licensing signal are spread across wallet, exchange and tokenization pages.
4. Dated US and EU rules (GENIUS Act, CLARITY Act status, SEC/CFTC taxonomy, MiCA transition) exist on DeFi and news pages but not in one buyer-oriented summary for all asset types.
5. Prices live in seven cost guides; no comparison across product types.
6. The child pages link sideways but have no common parent; the nav heading is the only hub signal.

## 4. Technical notes

- `app/service/[...slug]/page.tsx` already serves content-only `/services/*` pages (same route as the engineering pillar).
- Template provides Service, BreadcrumbList and FAQPage schema from the JSON (as for the engineering pillar).
- Images: `public/images/web3-digital-assets/` (8 diagrams + OG).
