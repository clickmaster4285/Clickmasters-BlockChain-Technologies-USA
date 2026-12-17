# URL Inventory and Overlap Groups: /comparison

Inventory taken 11 December 2026 from a local production build (`next start -p 3110`). All 57 guides return 200, are `index, follow` and carry a self-referencing canonical. Word counts are rendered main-content words.

## Data available for consolidation decisions

| Data | Available? |
|---|---|
| GSC query lists (content/gsc-keywords/*.md) | Yes, queries only |
| Per-URL clicks, impressions, CTR, position | **No** |
| Backlinks per URL | **No** |
| Organic traffic per URL | **No** |

Because per-URL performance and backlink data are missing, **no page was redirected, merged, noindexed or deleted.** Everything below is a recommendation for the owner to confirm with GSC (Performance → Pages) and a backlink export first.

## Existing redirects (unchanged)

Only these comparison redirects exist in `config/content-redirects.json`: `cex-vs-dex-exchange`, the custodial wallet variants, and `/services/blockchain-vs-traditional-database`. None was added.

## Overlap groups

| Group | URLs (words) | Finding | Recommendation |
|---|---|---|---|
| Ethereum vs Solana | ethereum-vs-solana (2,075), ethereum-vs-solana-dapp (1,895) | Different intent: platform choice vs node and RPC operations | **Keep both.** Differentiated |
| Ethereum vs Hyperledger | ethereum-vs-hyperledger (2,341), ethereum-vs-hyperledger-fabric-enterprise (1,985), hyperledger-fabric-vs-ethereum (1,988) | Differentiated by angle (platform families / buyer economics / architecture), but all three share the GSC queries "ethereum vs hyperledger" and "hyperledger fabric vs ethereum" | **Keep, sharpen targeting.** Each title and H1 should own one angle. Check GSC for which URL Google shows for each query |
| Proof of Work vs Proof of Stake | -business (815), -detailed (721), -enterprise (726) | Three thin pages answering the same question; the -enterprise description is a generic definition | **Consolidate candidate:** merge into one PoW vs PoS guide, 301 the other two, if GSC shows no URL with distinct traffic |
| Blockchain vs database | blockchain-vs-traditional-database (1,069), -comprehensive (751) | Same decision framework twice | **Consolidate candidate:** merge -comprehensive into the main page |
| NFT vs traditional | nft-vs-traditional-ownership (933), nft-vs-traditional-digital-asset (707) | Same licensing-vs-ownership argument | **Consolidate candidate** |
| Public vs private | public-vs-private-blockchain (3,611), -enterprise (733), public-vs-private-vs-consortium-blockchain (598) | The 3,611-word page holds the GSC queries; -enterprise repeats a subset | **Consolidate -enterprise into public-vs-private-blockchain.** Keep the consortium page but expand it around the consortium model |
| CBDC | cbdc-vs-stablecoin (851), cbdc-vs-stablecoin-vs-cryptocurrency (2,478) | Shorter page is a subset | **Consolidate candidate:** cbdc-vs-stablecoin into the longer page |
| On-chain vs off-chain | on-chain-vs-off-chain (880), on-chain-vs-off-chain-storage (729), ipfs-vs-arweave-vs-on-chain-nft (1,788) | First two overlap; the -storage page opens with an unsourced "$10,000–$100,000+ per megabyte" figure. IPFS/Arweave page is distinct | **Consolidate the first two**; fix or remove the cost figure. Keep the IPFS page |
| DeFi vs TradFi | defi-vs-traditional-finance (976), -institutional (2,858), defi-vs-cefi (1,799) | First is a subset of -institutional; CeFi page is distinct | **Consolidate defi-vs-traditional-finance into -institutional.** Keep CeFi |
| CEX vs DEX | centralized-exchange-vs-dex (681), crypto-exchange-cex-vs-dex (872) | Users/operators vs builders; both thin | **Keep, differentiate harder** or merge if GSC shows one URL takes all impressions |
| Wallets | custodial-vs-non-custodial-wallet (2,746), multisig-vs-hardware-vs-mpc-wallet (2,328) | Different questions | **Keep both** |
| Layer 2 | arbitrum-vs-optimism-vs-base, zksync-vs-arbitrum-vs-optimism, zksync-vs-polygon-zkevm-vs-scroll, optimistic-rollup-vs-zk-rollup, layer1-vs-layer2-blockchain | Different comparisons; several are thin (642–786 words) | **Keep all; expand the thin ones** |

## Library entries that are not comparisons

These sit in the comparison library but are guides, not head-to-head comparisons: best-blockchain-certifications, hire-tokenomics-designer, how-to-launch-a-token, smart-contract-vulnerabilities, layer3-blockchain-development and the industry/use-case pages (manufacturing, government, media, nonprofit, telecom, identity, use-cases-proven-roi). The hub now groups the industry pages under **Use Cases**, described as "Guides, not head-to-head comparisons". Moving them to /resources or /blogs is an owner decision: it changes URLs and needs redirects.

## Content problems found in individual guides (not fixed; out of scope)

- crypto-exchange-white-label-vs-custom: the excerpt claims "50+ exchange deployments", which is an unverifiable company claim. The hub blurb no longer shows it, but the article still carries it.
- on-chain-vs-off-chain-storage: unsourced per-megabyte gas cost range.
- arbitrum-vs-optimism-vs-base: description calls them "the dominant Layer 2 choices" without a source.
