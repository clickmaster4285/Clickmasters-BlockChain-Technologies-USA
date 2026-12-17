# 05 — Internal Linking Strategy

All destinations below were checked live on 17 December 2026 (`https://clickmastersblockchaintechnologies.com`) and returned **200**.

## Outbound links in the article (10 links, 9 unique)

| Destination | Anchor text | Placement | Reason |
|---|---|---|---|
| /services/defi-development-company | DeFi development services | "Building a DeFi Lending Protocol" | **Selected service 1** |
| /services/smart-contract-development | smart contract development | Building section | **Selected service 2** |
| /process/blockchain-oracle-integration | blockchain oracle integration | Building section | **Selected service 3** (the only oracle service page; `/services/blockchain-oracle-integration` is 404) |
| /process/smart-contract-audit-process | audit process | Building section | Supports the audit-positioning statement |
| /comparison/chainlink-vs-band-vs-pyth | Chainlink vs Band vs Pyth comparison | End of the oracle architecture H2 | Avoids duplicating the provider comparison |
| /services/defi-liquidation-bot-architecture | DeFi liquidation bot architecture | Liquidation H2 | Liquidator side of the system |
| /cost/defi-development-cost | DeFi development cost guide | Building section | Budget intent |
| /blogs/how-to-scope-a-defi-protocol-mvp | how to scope a DeFi protocol MVP | Building section | Sibling blog |
| /contact | talk to our team | Conclusion CTA | Conversion |

Service links appear only in the build section, except the comparison and liquidation-bot links, which sit where their topics come up. No promotional links appear in the other sections.

## Not linked (and why)

| URL | Reason |
|---|---|
| /services/blockchain-oracle-integration | 404 live |
| /service/blockchain-oracle-integration | 301 → 404 (broken redirect, owner fix) |
| /case-studies/case-study-defi-lending-protocol | Contains TVL and results figures. **[CONFIRM]** with the owner before using it as proof |
| /services/blockchain-p2p-lending-platform | A different product (off-chain P2P loans) |
| /comparison/blockchain-oracle-comparison | 200, but the Chainlink/Band/Pyth page is the closer match; one comparison link is enough |
| /howto/how-to-implement-chainlink-automation | Automation is not discussed in the article |

## Recommended inbound links (owner action, not made)

| From | Placement | Suggested anchor |
|---|---|---|
| /services/defi-development-company | End of "Lending and borrowing markets" | "how lending protocols calculate collateral and liquidation risk" |
| /process/blockchain-oracle-integration | Price feed integration section | "how lending protocols use price oracles" |
| /services/smart-contract-development | DeFi use-case list | "lending and liquidation contracts" |
| /services/defi-liquidation-bot-architecture | Intro or related list | "how liquidation mechanisms work" |
| /comparison/chainlink-vs-band-vs-pyth | Related section | "oracle failure modes in DeFi lending" |
| /blogs/how-to-scope-a-defi-protocol-mvp | Lending section, if present | "DeFi lending protocol development guide" (the one exact-match anchor) |

## Services rail (data/blogs.ts, when published)

`defi-development-company`, `smart-contract-development`, plus the oracle page. If the rail only accepts `/services/` slugs, substitute `defi-liquidation-bot-architecture` and keep the oracle link in the body.
