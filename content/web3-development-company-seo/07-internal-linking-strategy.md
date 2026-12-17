# 07 — Internal Linking Strategy

**Domain:** `https://clickmastersblockchaintechnologies.com`. All paths below are relative to it.

**How the links were verified.** On 30 Nov 2026 I collected every URL in the site's sitemaps: an index plus 20 sub-sitemaps, about 520 URLs. I then fetched each candidate destination with curl.

- **200**: returned HTTP 200 during research.
- **Sitemap / timeout**: listed in the sitemap, but the request timed out after 60 s on every attempt. The site responds slowly and inconsistently. Recheck these before linking.
- **404**: the page doesn't exist. Don't link to it.

---

## 1. Outbound links from the new page (all are in 05)

| # | Destination URL | Status | Anchor text in 05 | Placement in 05 | Why |
|---|---|---|---|---|---|
| 1 | /contact | 200 | Book a Free Strategy Call · Describe your product idea | Hero, after services, final CTA | Conversion |
| 2 | /cost/web3-development-cost | 200 | See how we price Web3 projects · Web3 development cost guide | Hero, cost FAQ, final CTA | Answers cost intent without inventing prices |
| 3 | /services/smart-contract-development | 200 | smart contract development services | H3 Smart Contract Development and Integration | Sends contract-only intent to the page that owns it |
| 4 | /services/web3-mobile-app-development | 200 | Web3 mobile app development | H3 Web3 Frontend Development | Sibling page; keeps the two pages from competing |
| 5 | /services/crypto-wallet-development | 200 | crypto wallet development | H3 Web3 Wallet Integration | Separates "integrate a wallet" from "build a wallet" |
| 6 | /services/defi-development-company | 200 | DeFi development | H3 DeFi Development | Service cluster |
| 7 | /services/nft-development-company | 200 | NFT development | H3 NFT Platform Development | Service cluster |
| 8 | /process/dao-governance-design | 200 | DAO governance design | H3 DAO and Governance Systems | Closest page for DAO. /services/dao-development returns 404 |
| 9 | /services/asset-tokenization-platform | 200 | asset tokenization platform | H3 Tokenization | Service cluster. /services/token-development returns 404 |
| 10 | /howto/how-to-add-blockchain-to-existing-app | 200 | adding blockchain to an existing app | H3 Blockchain Integration for Existing Products | Supports the migration and integration audience |
| 11 | /services/blockchain-consulting | 200 | blockchain consulting | H3 Web3 Consulting and Architecture | Service cluster |
| 12 | /process/blockchain-oracle-integration | 200 | blockchain oracle integration | Architecture layer 8 (Oracles) | Topic depth |
| 13 | /partners/blockchain-partner-magic-privy | 200 | Magic and Privy | H3 Connecting Wallets | Embedded-wallet depth. ⚠ Check that the partner page is still accurate: Magic's wallet business changed ownership in 2026, according to a previous project's notes |
| 14 | /comparison/custodial-vs-non-custodial-wallet | 200 | custodial vs non-custodial wallets | H3 Connecting Wallets | Decision support |
| 15 | /comparison/layer1-vs-layer2-blockchain | 200 | Layer 1 vs Layer 2 blockchains | H2 Choosing a Blockchain Network | Decision support |
| 16 | /comparison/arbitrum-vs-optimism-vs-base | 200 | Arbitrum vs Optimism vs Base | Same | Decision support (first to drop if trimming) |
| 17 | /comparison/ethereum-vs-solana-dapp | 200 | Ethereum vs Solana for dApps | Same | Decision support |
| 18 | /services/cosmos-sdk-appchain-development | 200 | Cosmos SDK app-chain development | Same | Service cluster (app-chains) |
| 19 | /process/cross-chain-bridge-architecture | 200 | cross-chain bridge architecture | H3 Multi-Chain and Cross-Chain | Topic depth |
| 20 | /comparison/hardhat-vs-foundry | 200 | Hardhat vs Foundry | Technologies table | Topic depth for technical evaluators |
| 21 | /comparison/ipfs-vs-arweave-vs-on-chain-nft | 200 | compare storage options | Technologies table | Topic depth |
| 22 | /technologies | 200 | blockchain technologies we work with | End of the technologies section | Hub |
| 23 | /services/gamefi-development-company | 200 | GameFi development | Industries: Gaming | Vertical cluster |
| 24 | /services/enterprise-blockchain-solutions | 200 | enterprise blockchain solutions | Industries: Enterprise | Service cluster |
| 25 | /process/smart-contract-audit-process | 200 | smart contract audit process | Security: audits | Security depth |
| 26 | /comparison/upgradeable-vs-immutable-smart-contracts | 200 | upgradeable or immutable | Security: secure design | Decision support |
| 27 | /comparison/smart-contract-vulnerabilities | 200 | smart contract vulnerabilities | Security: vulnerability classes | Security depth |
| 28 | /process/crypto-wallet-key-management | 200 | wallet key management | Security: off-chain | Security depth |
| 29 | /case-studies | 200 | blockchain case studies | Why ClickMasters: Proof of work | Proof hub |
| 29a | /news/web3-login-integration-case-study | 200 | Read the case study | Proof of work | Wallet-onboarding proof |
| 29b | /case-studies/case-study-defi-lending-protocol | 200 | Read the case study | Proof of work | DeFi proof |
| 29c | /case-studies/case-study-stablecoin-payroll-protocol | Sitemap, timeout | Read the case study | Proof of work | Payments proof. **Confirm it loads** |
| 29d | /case-studies/case-study-nft-loyalty-program-retail | 200 | Read the case study | Proof of work | NFT proof |
| 30 | /hire/hire-web3-developer | 200 | hire dedicated Web3 developers | End of Why ClickMasters | Catches staff-augmentation intent without targeting it |
| 31 | /howto/how-to-build-web3-app | 200 | how to build a Web3 app | Final CTA | For readers not ready to buy yet |

**Anchor rules followed:**
- No outbound anchor uses this page's primary keyword.
- Each anchor describes the page it links to.
- No exact-match commercial anchor is repeated.

### Optional extras (verified 200, not used in 05)

| URL | Use |
|---|---|
| /services/hire-web3-full-stack-developer | Alternative to #30 if the business prefers full-stack hire intent |
| /comparison/erc20-vs-erc721-vs-erc1155 | Tokenization or NFT H3 |
| /howto/how-to-integrate-blockchain-existing-business | Alternative to #10 for an enterprise audience |
| /howto/how-to-deploy-smart-contract-multi-chain | Multi-chain H3 |
| /technologies/ethereum-blockchain-development, /technologies/solana-development, /technologies/base-blockchain-development, /technologies/arbitrum-development, /technologies/polygon-blockchain-development, /technologies/bnb-chain-development, /technologies/avalanche-blockchain-development | Can link the network names in the chain table. Use at most 3, or the table turns into a link farm |
| /glossary/web3-user-experience-glossary | Wallet section |
| /news/web3-login-integration-case-study | Proof for wallet onboarding, **but its headline makes a specific metric claim ("84% reduction…")**. Confirm it's real before linking |
| /calculators/blockchain-development-cost-estimator | Cost FAQ |
| /services/blockchain-development-services | Only if a "broader blockchain services" link is needed |

### Don't link (404 or unconfirmed)

| URL | Status |
|---|---|
| /services/dapp-development | 404 |
| /services/token-development | 404 |
| /services/dao-development | 404 |
| /howto/how-to-build-web3-application | Sitemap, timeout |
| /faqs/web3-development-faq-technical | Sitemap, timeout |
| /industries | Timeout |
| /industries/blockchain-development-gaming | Timeout |
| /industries/blockchain-development-supply-chain | Timeout |
| /industries/blockchain-development-real-estate | Timeout |
| /howto/how-to-set-up-blockchain-monitoring | Timeout |

The timeout pages can be added once they're confirmed working. For example, the supply-chain and real-estate industry pages would fit the Industries section.

---

## 2. Inbound links to add on existing pages

| Source page | Status | Suggested anchor | Context |
|---|---|---|---|
| / (homepage), "DApp Development" service card | 200 | dApp development | That card currently implies a dApp page. Point it here until /services/dapp-development exists |
| /services (services hub) | 200 | Web3 development company | Service listing (the one exact-match anchor) |
| /services/smart-contract-development | 200 | full-stack dApp around your contracts | Where frontend or integration is mentioned |
| /services/web3-mobile-app-development | 200 | full-stack Web3 development | Already linked in a previous project's plan. Keep that anchor |
| /services/crypto-wallet-development | 200 | integrating wallets into your dApp | Integration section |
| /services/defi-development-company | 200 | DeFi frontends and dashboards | Frontend or UX mention |
| /services/nft-development-company | 200 | NFT marketplace web apps | Marketplace section |
| /cost/web3-development-cost | 200 | Web3 development services | Intro or conclusion |
| /howto/how-to-build-web3-app | 200 | work with a Web3 development team | Conclusion CTA |
| /hire/hire-web3-developer | 200 | full project delivery | Where it contrasts hiring with outsourcing a project |
| /comparison/hardhat-vs-foundry | 200 | Web3 application development | Conclusion |
| /comparison/ethereum-vs-solana-dapp | 200 | build your dApp with us | Conclusion |
| /partners/blockchain-partner-magic-privy | 200 | wallet onboarding in Web3 apps | Body |

Vary the anchors. Use the exact phrase "Web3 development company" on **one or two** source pages only (the services hub and perhaps the homepage).

## 3. Related-links block on the target page (replaces the current three blocks)

Use one block of at most 6 links:
1. Smart Contract Development
2. Web3 Mobile App Development
3. Crypto Wallet Development
4. DeFi Development
5. Web3 Development Cost Guide
6. How to Build a Web3 App

Remove the current "Specialised solutions" block. It repeats links and includes partner and hire pages already linked in the body.

## 4. Gaps in site structure

- **No dedicated dApp development page** (/services/dapp-development returns 404). "dApp development company" is a clean commercial SERP, as shown in 02. This page covers it for now. A dedicated page would be a good next build, linked to and from this one.
- **No DAO service page or token development page** (both return 404). The homepage lists "Token Development Services", but there's no destination for it.
- **Near-duplicate comparison URLs** split relevance between pages: custodial vs non-custodial ×3, Ethereum vs Solana ×2, and proof-of-work vs proof-of-stake ×3. Consider consolidating them with 301 redirects.
- **Location pages are served under /services/** (for example /services/blockchain-development-company-augusta). This dilutes the services directory. It's a site-architecture decision, out of scope here.
