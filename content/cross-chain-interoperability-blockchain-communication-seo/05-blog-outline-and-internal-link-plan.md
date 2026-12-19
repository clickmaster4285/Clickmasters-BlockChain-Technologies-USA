# 05 — Blog Outline and Internal Link Plan

## Final outline (as written in 06)

- **H1:** Cross-Chain Interoperability Explained: How Blockchains Communicate, Transfer Assets and Verify Transactions
- Intro: why many chains exist; the isolation problem
- **H2** What Is Cross-Chain Interoperability? (terms table; why it matters)
- **H2** Why Blockchains Cannot Simply Share State (verification and finality)
- **H2** How Do Different Blockchains Communicate? (6-step lifecycle)
- **H2** The Main Verification Models (4-model table)
- **H2** How Cross-Chain Asset Transfers Work (lock-and-mint, burn-and-mint, liquidity; "where is the asset held?" table)
- **H2** Cross-Chain Messaging vs. Token Bridging (examples; choose-by-requirement table)
- **H2** Cross-Chain Interoperability Protocols Compared (IBC, XCM, CCIP, LayerZero, Axelar, Wormhole)
- **H2** Security Risks and How to Reduce Them (Ronin, Nomad; 10-row risk table)
- **H2** Real-World Use Cases
- **H2** How Businesses Can Approach Cross-Chain Development (9 decisions; service links)
- **H2** Frequently Asked Questions (10 × H3)
- **H2** Conclusion
- **H2** Sources (table)

13 H2s and 10 H3s, with no skipped levels. About 3,490 words including tables (about 2,580 words of prose).

## Service integration

| Service | Verified URL | Anchor | Placement | Why there |
|---|---|---|---|---|
| Blockchain Interoperability Development | /process/cross-chain-bridge-architecture **[CONFIRM: no /services/ page exists]** | "cross-chain bridge architecture" | Business approach section, after the 9 decisions | The reader has just listed architecture decisions |
| Smart Contract Development | /services/smart-contract-development | "smart contract development" | Business step 4 (contract design) | Source/destination contracts, validation, authorization, failure handling |
| DApp Development | /services/dapp-development | "DApp development" | Business step 6 (user experience) | Wallet network switching, cross-chain status, errors |

Each service is linked once, and no service links appear in the educational sections.

## Supporting internal links (all 200 on 17 Dec 2026)

| URL | Anchor | Placement | Reason |
|---|---|---|---|
| /process/smart-contract-audit-process | our audit process | Business step 8 | Audit positioning |
| /services/cosmos-sdk-appchain-development | Cosmos SDK appchain development | End of business section | IBC-native builds |
| /blogs/ibc-relayer-troubleshooting | IBC relayer troubleshooting guide | Same | Operational depth on IBC |
| /howto/how-to-deploy-smart-contract-multi-chain | deploying contracts across multiple chains | Same | Practical next step |
| /blogs/cross-chain-crypto-transfer-reconciliation | reconciling cross-chain transfers for tax reporting | Same | Related operational topic |
| /contact | talk to our team | Conclusion | CTA |

**Not linked:**
- /news/cross-chain-2025, because of cannibalization and outdated content (below).
- /services/defi-bridge-security-advanced and /howto/how-to-implement-cross-chain-bridge. They are older pages whose accuracy wasn't reviewed in this task; link them after they are checked.
- /services/cross-chain-yield-aggregation, which is off-topic.

## Cannibalization check

| Page | Overlap | Resolution |
|---|---|---|
| **/news/cross-chain-2025**: "Cross-Chain Interoperability in 2025 — CCIP, LayerZero and Wormhole (Updated 2026)" | Same head term in the title | **Conflict.** The new blog takes the evergreen intent (what it is, how it works, risks). Owner actions: (1) retitle the news page to its real intent, e.g. "CCIP vs LayerZero vs Wormhole: Cross-Chain Protocol Update 2026", and drop the head term from its title; (2) correct its outdated CCIP description; (3) add a link from it to the new blog with the anchor "cross-chain interoperability explained". Until then, both pages compete for the same query |
| /process/cross-chain-bridge-architecture | Bridges + security | Different intent (bridge design patterns). The blog links to it; no change needed |
| /howto/how-to-implement-cross-chain-bridge | Implementation how-to | Different intent |
| /services/cosmos-sdk-appchain-development | IBC section | Different intent |

## Recommended inbound links (owner action)

| From | Anchor |
|---|---|
| /news/cross-chain-2025 | cross-chain interoperability explained |
| /process/cross-chain-bridge-architecture | how cross-chain messaging differs from bridging |
| /services/dapp-development (multi-chain FAQ) | how cross-chain communication works |
| /services/smart-contract-development | cross-chain contract design |
| /services/cosmos-sdk-appchain-development (IBC section) | IBC compared with other interoperability protocols |

## URL

`/blogs/cross-chain-interoperability-explained`. Returned 404 live, so it is free; it follows the `/blogs/` convention, and the slug matches the title.
