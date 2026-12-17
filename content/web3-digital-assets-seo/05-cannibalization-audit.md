# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/content-pages/*.json` (live titles and H1s), the child SEO packages' stated primary keywords (`content/*-seo/02|03-keyword-research.md`), `data/costs.ts` and the local server (every linked page returns 200).

## 1. Related pages

| Page | Live title | Primary keyword (owner's package) | Overlap | Handling on the pillar |
|---|---|---|---|---|
| /services/web3-development-company | Web3 Development Company \| Full-Stack dApps | web3 development company; **web3 development services** (co-primary) | **Medium–high** (both broad, both "Web3") | Pillar never uses the phrase "web3 development services/company"; its title reads "Web3 & Digital Asset Development Services" (the phrase is "digital asset development services"). One H3 shared with dApps; 3 links with anchor "Web3 development" |
| /services/dapp-development | DApp Development Services \| Production-Grade UX | dapp development | Low–medium | One H3 (shared); 3 links; no UX or stack detail |
| /services/nft-development-company | NFT Development Company \| Custom NFT Services | nft development company | Low | One H3 (~70 words), anchor "NFT marketplace development" (nav label); no standards deep-dive beyond ERC-721/1155/2981 mentions |
| /services/crypto-wallet-development | Crypto Wallet Development \| Secure Multi-Chain | crypto wallet development (P2: "digital asset wallet development") | **Medium** (custody) | Pillar's custody H2 is a four-model decision table with licensing signal; build detail (MPC design, key ceremonies, features) left to the child; 3 links. Pillar never says "digital asset wallet" |
| /howto/how-to-launch-a-token | How to Launch a Token: Step-by-Step Guide | how to launch a token | Low | One H3; links "how to launch a token" 3×; no step list. The child refuses a single "launch cost"; the pillar quotes only the **contract** price and says legal and liquidity are extra |
| /services/crypto-exchange-development | Crypto Exchange Development Company \| CEX, DEX & Hybrid | crypto exchange development | Low | One H3 (~45 words); white-label vs custom only as two cost figures in the build/buy H2; 3 links |
| /services/asset-tokenization-platform | Asset Tokenization Platform Development Company | asset tokenization platform development | Low–medium (securities) | One H3; securities framing kept to rules H2 and one FAQ; 3 links; asset-specific pages linked once each |
| /services/defi-development-company | DeFi Development Company | defi development company | Low | One H3; DeFi market figures **not** repeated (linked instead); 4 links |
| /services/web3-mobile-app-development | Web3 Mobile App Development for iOS & Android | web3 mobile app development | Low | Mentioned in dApp H3 and Related; 2 links |
| /services/blockchain-engineering (live sibling pillar) | Blockchain Engineering Services, End to End | blockchain engineering services | Low | Cross-linked twice; pillar explicitly says engineering covers the system underneath. Engineering pillar's 05 already routes "web3 / dApp / wallets / NFTs / tokens" here |
| /services/blockchain-advisory-security (not live) | — | blockchain security / advisory (expected) | Medium on security | **Not linked.** Security H2 is a short asset-focused summary with dated figures, not an audit-service pitch |
| /process | Blockchain Development Process: 6 Phases | blockchain development process | Medium (phases) | Phases summarized in new wording; names and lengths identical; linked |
| /cost and /cost/* | Cost guides | "<product> development cost" each | Medium (prices) | Pillar shows totals only, each row linked to its guide with a generic anchor ("NFT cost", "Wallet cost") |
| /services/crypto-payment-gateway-development, /howto/how-to-accept-crypto-payments, /services/defi-stablecoin-mechanisms, /news/us-stablecoin-legislation | Stablecoin-related | their own | Low | One link each from the stablecoin H3 / rules H2 |
| /comparison/* (custodial vs non-custodial; multisig vs hardware vs MPC; white-label vs custom exchange; L1 vs L2; Ethereum vs Solana) | Comparisons | their own | Low | Linked as "go deeper" |
| /case-studies | Case studies hub | — | — | Linked once with the anchor "Illustrative blockchain case studies", labeled not verified. Individual case studies are **not** linked (their copy carries no illustrative label) |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | Pillar's role |
|---|---|---|
| web3 and digital asset development; digital asset development services/company; web3 and digital assets; digital asset custody models (overview); digital asset rules US/EU (overview); digital asset product cost (cross-product) | **This page** | Own |
| web3 development company / web3 development services | /services/web3-development-company | Link; phrase never used on the pillar |
| dapp development (services) | /services/dapp-development | Link |
| nft development company; nft marketplace development | /services/nft-development-company | Link (nav anchor) |
| crypto wallet development; digital asset wallet development; MPC wallet development | /services/crypto-wallet-development | Link; custody decision table only |
| how to launch a token; token development; token launch cost | /howto/how-to-launch-a-token | Link; contract price only |
| crypto exchange development; white-label exchange | /services/crypto-exchange-development (+ /comparison/crypto-exchange-white-label-vs-custom) | Link |
| asset tokenization platform (development); real estate / private credit / commodity tokenization | /services/asset-tokenization-platform and asset pages | Link |
| defi development company; DeFi market data | /services/defi-development-company | Link |
| blockchain engineering; smart contract development | Engineering pillar; /services/smart-contract-development | Link |
| `<product> development cost` | /cost/* | Link from each cost row |

## 3. Price consistency (every figure on the pillar)

| Pillar figure | Source on site | Status |
|---|---|---|
| ERC-20 token contract $10,000–$22,000 incl. audit, 4–8 wk | /cost/smart-contract-development-cost (table row; "4–8 weeks (simple contracts)") | Identical |
| ERC-721 minting contract $14,000–$30,000 (routing table) | /cost/nft-development-cost | Identical. Note: smart-contract cost guide lists "ERC-721 NFT contract" $14,000–$32,000; the two guides differ by $2K at the top |
| NFT minting site $33,000–$70,000, 8–12 wk; custom marketplace $110,000–$220,000, 18–28 wk; white-label marketplace $50,000–$100,000 | /cost/nft-development-cost | Identical |
| Single-chain non-custodial mobile wallet $47,000–$92,000, 10–16 wk; multi-chain $78,000–$165,000, 14–22 wk; MPC custodial $170,000–$360,000, 22–34 wk; wallet connection $17,000–$40,000, 4–8 wk | /cost/crypto-wallet-development-cost | Identical. **Conflict to note:** /cost/web3-development-cost lists wallet integration $17,000–$45,000 (4–8 wk) and the engineering pillar (from /services/web3-mobile-app-development) shows $17,000–$40,000, **3–6 wk** |
| Wallet sign-in added to an existing app $17,000–$45,000 (routing table, Web3 row) | /cost/web3-development-cost ("Web3 wallet integration (existing app)") | Identical (see conflict above) |
| Focused dApp $52,000–$115,000, 10–16 wk; full Web3 platform $190,000–$430,000, 22–36 wk | /cost/web3-development-cost | Identical |
| White-label CEX $70,000–$130,000, 10–16 wk; custom spot CEX $220,000–$360,000, 22–30 wk; AMM DEX $90,000–$180,000, 16–22 wk | /cost/crypto-exchange-development-cost (also defi cost and defi page for the DEX) | Identical |
| Single-asset tokenization platform $110,000–$230,000, 16–24 wk; multi-asset $205,000–$405,000, 20–32 wk (legal included) | /cost/asset-tokenization-cost | Identical |
| Collateral-backed stablecoin protocol $220,000–$420,000, 26–38 wk | /cost/defi-development-cost; /services/defi-development-company | Identical |
| Architecture and scoping sprint $8,000–$20,000, 2–3 wk | /process FAQ; /process/blockchain-architecture-design; engineering pillar | Identical |
| Phase lengths 1–3 wk / 2–8 wk / 3–6 wk / 2–6 mo / 3–10 wk / ongoing | /process | Identical |
| Audit market reference (Sherlock) $5K–$20K token; $25K–$100K DeFi; Rust/Solana +25–40% | External, same as engineering and startups pages | Identical |

Not used on the pillar: post-launch support "from $5,000 a month" (on /process; rejected by the user for pillars).

## 4. Suggested follow-ups (not actioned; shared files)

- Align wallet-integration price and timeline across /cost/web3-development-cost ($17K–$45K), /cost/crypto-wallet-development-cost ($17K–$40K, 4–8 wk) and /services/web3-mobile-app-development ($17K–$40K, 3–6 wk).
- Align the ERC-721 contract range between the NFT and smart-contract cost guides.
- Once registered, add an "up" link from each child to this pillar (file 09 §6).
