# 01 — Page Audit

**Date:** 5 December 2026. **URL:** /blogs/how-to-choose-the-right-blockchain (new blog post; the `/blogs` route, `app/blogs/[slug]/page.tsx`, `components/blog/BlogPost.tsx` and `data/blogs.ts` already exist).

## 1. Current state

- No page exists at the URL. The only live post is /blogs/what-is-blockchain-development (registered in `data/blogs.ts`).
- No page on the site targets "how to choose the right blockchain (for business)" as its primary keyword. Nearby pages own adjacent terms (file 05):
  - **/technologies** (content page `blockchain-technologies`): meta title "Blockchain Platforms Compared: How to Choose", H2 "How to choose a blockchain platform" (7-step list). Primary keyword "blockchain platforms"; "how to choose a blockchain platform" is listed as a secondary keyword in `content/blockchain-technologies-hub-seo/03`. **Closest overlap.**
  - **/service/blockchain-engineering** (pillar): H2 "Choosing Where to Build: Public Chain, Layer 2, Appchain or Permissioned Ledger" (4-row table).
  - **/blogs/what-is-blockchain-development**: H2 "Choosing Where Your Blockchain Software Runs" (5-row table) and "Do You Need Blockchain Development at All?".
  - **/comparison/*** (≈60 entries in `data/comparisons.js`, several duplicated): head-to-head and model comparisons (public vs private, layer 1 vs layer 2, Ethereum vs Solana, Fabric vs Corda …).
  - **/listicles/best-blockchain-platforms-enterprise** (updated 28 Nov 2026): "best blockchain platform for enterprise".
  - **/howto/how-to-choose-blockchain-development-company**: choosing a vendor, not a chain.

## 2. Gap

The site explains platforms (hub), models (comparisons) and individual chains (technology guides), but has no single **business decision guide** that runs from "do we need a blockchain" through criteria, a scoring method, dated platform facts, use-case patterns and a selection process. The 7-step hub list is a summary; nothing gives a reusable worksheet or the compliance status at December 2026.

## 3. Site issues noticed (not actioned; shared files)

1. Duplicate comparison slugs in `data/comparisons.js` (e.g. `ethereum-vs-solana` ×2, `layer1-vs-layer2-blockchain` ×2, `blockchain-vs-traditional-database` ×2); only the first resolves.
2. Several linked comparison pages carry stale figures (e.g. Arbitrum "$15B+ TVL", Ethereum "$1–$50 per transaction", Solana "$0.00025"), already listed in `content/blockchain-technologies-hub-seo/04`. The post links to them for head-to-head detail but does not repeat their numbers.
3. `/cost/enterprise-blockchain-cost` presents Quorum as a current platform option; Consensys stopped active GoQuorum development in 2023 (file 06 #21).
4. The local dev server was not running (curl to :3000 failed); every internal link was verified against the production domain instead (all 200, file 09 §5).
