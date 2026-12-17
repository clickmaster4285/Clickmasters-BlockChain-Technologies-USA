# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/content-pages/*.json`, the child SEO packages' stated primary keywords (`content/*-seo/`), `data/services.ts`, `data/costs.ts`, and the local server (all linked pages return 200).

## 1. Related pages

| Page | Live title / H1 | Primary keyword (owner's package) | Overlap with this pillar | Handling |
|---|---|---|---|---|
| /services/blockchain-development-services | Blockchain Development Services for Business | blockchain development services (+ company) | **Medium–high.** Both are broad; it describes itself as "designs, builds and runs blockchain software" and has process and cost sections | Pillar never uses "blockchain development services/company" as a target; calls it one of six tracks; links with that exact anchor; timelines copied from it, not restated differently |
| /services/cosmos-sdk-appchain-development | Cosmos SDK Appchain Development Services | cosmos sdk appchain development | Low; nav calls it "Custom Blockchain Development" | Pillar uses "custom blockchain development" only as a track label and anchor; one H3 summary |
| /services/web3-mobile-app-development | Web3 Mobile App Development for iOS & Android | web3 mobile app development | Low; nav "Blockchain App Development" | One H3; prices quoted from the page, not expanded |
| /services/smart-contract-development | Smart Contract Development Services | smart contract development services | Low | One H3; links with the exact anchor |
| /services/enterprise-blockchain-solutions | Enterprise Blockchain Solutions & Development | enterprise blockchain solutions | Low–medium (platform choice) | One H3 and one platform-table row; Fabric detail kept to two dated facts |
| /process/blockchain-oracle-integration | Blockchain Oracle Integration Services | blockchain oracle integration | Low; nav "Blockchain Integration" | One H3; no oracle-provider comparison on the pillar |
| /process/blockchain-architecture-design | Blockchain Architecture Design Services | blockchain architecture design | **Medium** (layers, keys, on/off-chain) | Pillar shows layers as a map with owners and links; data placement and keys are two short H3s that send readers to the architecture page; prices copied exactly |
| /process (process hub) | Blockchain Development Process: 6 Phases | blockchain development process | **Medium** (lifecycle) | Pillar's lifecycle uses the same six phases and lengths, names it "engineering lifecycle", and links to `/process` for detail; does not repeat phase costs except in the cost table |
| /technologies | Blockchain Platforms Compared: How to Choose | blockchain platforms / how to choose a blockchain platform | Medium (platform choice) | Four-row table only; links to the hub |
| /solution | Blockchain Solutions by Use Case & Industry | blockchain solutions | Low | Linked in Related |
| /services (index) and /services/complete-blockchain-services-overview | All services; legacy "overview of our blockchain services" entry | blockchain services (generic) | Low–medium: generic overviews of everything | Pillar covers one menu group, not all services. Recommend the legacy overview link to the three pillars (not actioned) |
| /services/blockchain-consulting | Blockchain Consulting Services | blockchain consulting services | Low | Linked as the "not sure" route |
| /services/blockchain-qa-testing-strategy | Blockchain Testing Services and QA | blockchain testing services | Low | Linked from lifecycle; price copied |
| /process/smart-contract-audit-process | Smart Contract Audit Process | smart contract audit process | Low | Linked from security |
| Sibling pillar /services/blockchain-advisory-security (in progress, other agent) | — | blockchain security / advisory (expected) | **Medium on security** | Pillar's security H2 is a cross-layer summary with two statistics; no audit-service pitch; "we do not audit our own code" |
| Sibling pillar /services/web3-digital-assets (in progress, other agent) | — | web3 / digital assets (expected) | Low: dApp link and wallet mention only | Link to `/services/dapp-development` once; no wallet/NFT/token sections |
| /hire | Hire Blockchain Developers & Dedicated Teams | hire blockchain developers | Low (job sense of "blockchain engineer") | One link in the terms table and ways-to-work |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain engineering; blockchain engineering services/company/firm; blockchain engineering vs development; blockchain engineering lifecycle | **This page** | Own |
| blockchain development services / company | /services/blockchain-development-services | Link (exact anchor); never in title/H1/H2 |
| custom blockchain development; cosmos sdk appchain development | /services/cosmos-sdk-appchain-development | Link |
| blockchain app development; web3 mobile app development | /services/web3-mobile-app-development | Link |
| smart contract development (services) | /services/smart-contract-development | Link |
| enterprise blockchain development / solutions | /services/enterprise-blockchain-solutions | Link |
| blockchain integration; blockchain oracle integration | /process/blockchain-oracle-integration | Link |
| blockchain architecture design | /process/blockchain-architecture-design | Link from layers and lifecycle |
| blockchain development process / phases | /process | Link; lifecycle summarised only |
| blockchain platforms compared / which blockchain | /technologies | Link |
| blockchain development cost | /cost/blockchain-development-cost | Link |
| security audits, blockchain security services | Advisory & security pillar; /process/smart-contract-audit-process | Summarise, link |
| web3 / dApp / wallets / NFTs / tokens | Web3 & digital assets pillar and its children | Not covered |

## 3. Price consistency (all figures on the pillar)

| Pillar figure | Source on site | Status |
|---|---|---|
| Architecture review $5K–$15K, 1–2 wk; sprint $8K–$20K, 2–3 wk; full design $25K–$60K, 4–8 wk | /process/blockchain-architecture-design; /process | Identical |
| Single contract $10K–$40K incl. review, 3–8 wk | /services/blockchain-development-startups (from /cost/smart-contract-development-cost rows); smart contract page "3–8 weeks" dev and test | Identical; note `/cost/blockchain-development-cost` lists "Smart contract (single, audited)" entry $8,000, mid $20K–$60K. Not a conflict in direction (our range sits inside), but the two cost presentations differ |
| Wallet connection $17K–$40K, 3–6 wk; iOS+Android app $60K–$140K, 10–16 wk | /services/web3-mobile-app-development | Identical |
| Testnet MVP $40K–$90K, 8–14 wk | /services/blockchain-development-startups | Identical |
| Enterprise pilot $100K–$200K, 12–20 wk | /cost/enterprise-blockchain-cost (H2 "Why a $100,000–$200,000 Pilot…"; example pilot 12–16 weeks; trade-finance pilot row up to $220K) | Matches the H2. **Style guide §5 says pilot entry $80,000, mid $150K–$200K; §6 timeline 12–24 weeks.** Flag to align the guide and cost page |
| Production platform 4–9 months; appchain 6+ months | /services/blockchain-development-services; /process; cosmos page | Identical; no price given (children publish none) |
| Testing sprint $12K–$35K, 2–5 wk | /services/blockchain-qa-testing-strategy | Identical |
| Audit $25K–$100K most DeFi; re-audit $5K–$20K | /process; startups (Sherlock) | Identical |
| Post-launch support from $5,000/month | /process; startups ([CONFIRM] there) | Identical; kept [CONFIRM] |

## 4. Other actions suggested (not actioned)

- Add a link from `/services/complete-blockchain-services-overview` and `/services` to the three pillars, or retire the legacy overview in favor of `/services`.
- Align enterprise pilot pricing between the style guide and `/cost/enterprise-blockchain-cost`.
- Once the sibling pillars are live, link the three pillars to each other (file 09 §6).
