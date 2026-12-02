# 04 — Technology Inventory and Verification

**Last verification date for every entry:** 2 December 2026.

**How the figures were gathered:**
- Live chain measurements came from public RPC endpoints, sampled about 11:00–12:30 UTC.
- TVL figures come from the DefiLlama API with default settings.
- TVS, stage, TPS and UOPS figures come from the ETHBEAT API (formerly L2BEAT; l2beat.com redirects to ethbeat.org since about 4 Nov 2026).
- USD conversions use CoinGecko prices on 2 Dec 2026: ETH $1,663.88, SOL $72.34, BNB $566.28, POL $0.0749, AVAX $6.46, IMX $0.0926.

**Market context:** a deep bear market. TVL and fees are far below 2024–25 levels. **Every figure below is a dated snapshot, not a stable property.** Fee snapshots assume a 21,000-gas transfer on EVM chains; the swap figures assume about 150k gas.

**Confidence:**
- **High** = primary source or direct measurement.
- **Med** = secondary source or a small sample.
- **Low** = unconfirmed.

The hub draft (file 08) uses **qualitative** statements from this file and links to live sources. It does not reproduce the snapshot numbers.

**Inventory scope:** exactly the 12 entries linked from the current hub, which match the 12 URLs in `sitemap-technology.xml`. **No technologies are added.** Possible expansions are listed in §14 as recommendations only.

---

## 1. Blockchain (fundamentals; not a platform)

| Field | Detail |
|---|---|
| Guide | /technologies/what-is-blockchain |
| Category | Education topic |
| Authoritative definition | NIST IR 8202: "tamper evident and tamper resistant digital ledgers implemented in a distributed fashion (i.e., without a central repository) and usually without a central authority" — https://csrc.nist.gov/pubs/ir/8202/final (High) |
| Correction | Hub says "records transactions permanently". Replace with tamper-evident/tamper-resistant wording: changes become increasingly impractical, not literally impossible. The guide's "No transaction can be altered once recorded" needs the same qualification ("under normal operation") |
| Company claims | "11 years of enterprise blockchain", "1,000+ projects": **Needs client confirmation** |
| Hub treatment | Move to the "New to blockchain?" section; not a platform card |

## 2. Ethereum

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/ethereum-blockchain-development | |
| Category | Public permissionless L1 smart-contract platform | High |
| Docs | https://ethereum.org/developers/docs | |
| Consensus / security | Proof of stake (Gasper), multiple client implementations | High |
| Languages / tooling | Solidity, Vyper; Foundry, Hardhat, OpenZeppelin | High |
| Finality | 12 s slots (measured 12.05 s); economic finality after 2 epochs (~12.8 min; in practice ~13–15 min) | High |
| Observed throughput | ~22.7 TPS / 23.3 UOPS (ETHBEAT 30-day average, 2 Nov–1 Dec 2026); gas limit 60M | High |
| Fees (snapshot) | Base fee median 0.0436 gwei. Transfer ≈ $0.0014; swap ≈ $0.01 (historically very low; rises with demand) | High |
| DeFi TVL | ~$36.3B (DefiLlama, 2 Dec 2026). It was $64.7B a year earlier and peaked at ~$107B | High |
| Upgrades | Dencun (13 Mar 2024, blobs); Pectra (7 May 2025, EIP-7702); Fusaka (3 Dec 2025, PeerDAS) plus blob-parameter forks; **Glamsterdam not on mainnet** (on Sepolia; Hoodi scheduled 15 Dec 2026; mainnet date not set) | High |
| Incidents | Dec 2025 Prysm client bug reduced participation to ~75% without loss of finality | High |
| Strengths | The most established smart-contract ecosystem and tooling; deep audit market; settlement layer for L2s; the largest active developer base (Electric Capital data: Ethereum ~31.9k vs Solana ~17.7k monthly active developers, interim 2025) | Med-High |
| Limitations | L1 throughput is limited; fees rise under congestion; public data by default | High |
| **Site claims to correct** | "$50B+ in DeFi TVL" → outdated (~$36B on 2 Dec 2026). "The most audited smart contract environment" → unverifiable; remove or recast. **"Ethereum since 2014"** → impossible (mainnet July 2015). The guide calls Polygon an "Ethereum L2" → Polygon PoS is not a rollup | |

## 3. Hyperledger Fabric

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/hyperledger-development | |
| Category | Permissioned DLT framework (LF Decentralized Trust project since 16 Sep 2024) | High |
| Docs | https://hyperledger-fabric.readthedocs.io | |
| Consensus | Execute-order-validate; ordering by Raft (crash fault tolerant) or **SmartBFT** (Byzantine fault tolerant, Fabric 3.0+) | High |
| Versions | Latest v3.1.5 and v2.5.16 (Jun 2026); **v2.5 remains the LTS release** | High |
| Languages | Chaincode in Go, Java, Node.js (JavaScript/TypeScript) | High |
| Finality | Deterministic once a block is committed; no forks | High |
| Throughput | Deployment-dependent. The commonly cited ~3,500 TPS is a 2018 research benchmark (EuroSys/arXiv 1801.10228), not a production guarantee | High |
| Use cases | Multi-organisation records with identified members, private channels and private data | — |
| Limitations | Consortium governance, onboarding and operations; a shared database may suffice when one operator is trusted | — |
| **Site claims to correct** | "The enterprise blockchain standard" → no formal standard; say "a widely used permissioned DLT framework". **"Fabric since 2014"** → impossible (Hyperledger announced Dec 2015; Fabric 1.0 in 2017). No mention of LF Decentralized Trust or Fabric 3.x | |
| Related | /service/hyperledger-fabric-network-setup; /comparison/hyperledger-vs-corda; /comparison/hyperledger-fabric-vs-ethereum; /hire/hire-hyperledger-fabric-developer | |

## 4. Solana

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/solana-development | |
| Category | Public permissionless L1 | High |
| Docs | https://solana.com/docs | |
| Consensus | Proof of stake. **Alpenglow (Votor) replaced TowerBFT on 21 Oct 2026**; vote transactions no longer go on-chain | High |
| Slot time | Reduced from 400 ms to 200 ms (final step 9 Oct 2026); measured 214 ms | High |
| Languages | Rust (Anchor), C/C++; Solana Virtual Machine (SVM) | High |
| Finality | Alpenglow target ~150 ms. **Independent post-activation measurements are not yet published, so treat it as a target** | Med |
| Observed throughput | ~1,424 TPS average over 6.5 h (peak 60 s sample ~2,669) on 2 Dec 2026, all non-vote. **Figures before 21 Oct 2026 included vote transactions (~62%) and are not comparable** | High |
| Advertised figures | "65,000 TPS" and Firedancer's "1M TPS" are benchmark or synthetic figures, not real-world throughput | High |
| Fees | Base fee 5,000 lamports per signature (≈$0.00036) plus optional priority fees. Sampled median ≈ $0.0004; p90 ≈ $0.002; p99 ≈ $0.017 | High |
| DeFi TVL | ~$4.68B (DefiLlama, #2 chain) | High |
| Clients | Agave; Firedancer (first GitHub release tagged "Firedancer Mainnet" Aug 2026; stake share uncertain) | Med/Low |
| Outages | Full halts in 2021–2024 (latest 6 Feb 2024, ~5 h); none found in 2025–2026 | Med |
| Limitations | Rust learning curve; non-EVM (separate tooling and wallets); historical outages | — |
| **Site claims to correct** | "50,000+ TPS" → advertised, not observed. "$0.00025 per transaction" → base fee ≈ $0.00036 at today's price, plus priority fees. "Sub-second finality" → slot time ≠ finality (Alpenglow targets ~150 ms, unmeasured). "Since its mainnet launch" → **needs client confirmation** | |

## 5. Polygon (Polygon PoS)

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/polygon-blockchain-development | |
| Category | **EVM-compatible proof-of-stake chain with checkpoints to Ethereum; not a rollup.** ETHBEAT lists it under "Others" with no state validation | High |
| Docs | https://docs.polygon.technology | |
| Token | MATIC→POL migration from 4 Sep 2024 | High |
| Consensus | Heimdall (CometBFT-based) plus Bor; 100 validators (cap 105). The Rio upgrade (Oct 2025) introduced a single elected block producer with failover | High |
| Finality | Deterministic milestone finality in ~2–5 s (docs); later Ethereum checkpoints | High |
| Capacity vs observed | Polygon states ~5,000 TPS capacity after Rio; observed ~47 TPS (ETHBEAT 30-day). Long-term "Gigagas" goal 100k TPS (roadmap) | High |
| Fees (snapshot) | Transfer ≈ $0.0004; swap ≈ $0.003 | High |
| TVL | DefiLlama $0.58B; ETHBEAT value secured $3.73B (mostly stablecoins) | High |
| Incidents | Heimdall halt (~1 h) on 30 Jul 2025; finality delays in Sep 2025 and Jan 2026 | Med |
| **Polygon zkEVM** | **Sequencer stopped 3 Jul 2026 (sunset).** Do not recommend it | High |
| Agglayer / Katana | Pessimistic proofs live on Agglayer; Katana (ZK rollup, Stage 0) launched mid-2025 | Med-High |
| **Site claims to correct** | "65,000 TPS" → wrong (capacity ~5,000; observed ~47). "Full Ethereum compatibility" → "EVM-compatible; not Ethereum-secured". The guide **recommends Polygon zkEVM** → it has been shut down. The guide's mainnet gas comparison ("$2–$50") is outdated. "Recommended chain for…" → needs stated criteria. "Since its launch" → **needs client confirmation** | |

## 6. Arbitrum (Arbitrum One)

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/arbitrum-development | |
| Category | Ethereum L2, optimistic rollup (Nitro); **ETHBEAT Stage 1** | High |
| Docs | https://docs.arbitrum.io | |
| Proofs | BoLD permissionless fraud proofs live since 15 Feb 2025. **Challenge period ~6 d 8 h (~6.4 days)**, longer if challenged | High |
| Languages | Solidity/Vyper; Stylus (Rust, C, C++ via WASM). **New Stylus activations paused since 2 Oct 2026** by a Security Council emergency action; existing programs still run | High (pause reported via secondary source plus ETHBEAT milestones) |
| Finality | Sequencer soft confirmation in under 1 s; L1-final after the batch is posted and Ethereum finalises; withdrawals to L1 take ~6.4 days | High |
| Observed throughput | ~13.9 TPS / 14.2 UOPS (ETHBEAT 30-day) | High |
| Fees (snapshot) | Transfer ≈ $0.0007 | High |
| Value | **ETHBEAT value secured $8.24B (#2 behind Base $13.46B)**; DefiLlama DeFi TVL $1.20B | High |
| **Site claims to correct** | "Largest Ethereum L2 by TVL ($20B+)" → **wrong (#2; ~$8.2B)**. "Reducing gas costs by 90–99%" → depends on L1 congestion; at today's low L1 fees the saving on a transfer is ~50%. "7-day challenge period" → ~6.4 days with BoLD. **Radiant Capital** cited as an ecosystem highlight → remove (exploited Oct 2024). "Fully EVM-compatible… without modification" → small differences exist. "Since its launch" → **needs client confirmation** | |

## 7. Base

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/base-blockchain-development | |
| Category | Ethereum L2, optimistic rollup with additional ZK/TEE proofs; **ETHBEAT Stage 1** (since 29 Apr 2025) | High |
| Docs | https://docs.base.org | |
| Launch | Mainnet for builders 13 Jul 2023; public 9 Aug 2023 | High |
| Stack | Originally OP Stack. **Base announced on 18 Feb 2026 that it is moving to its own unified stack**; ETHBEAT dates its exit from the Superchain to 4 Mar 2026 | High/Med |
| Recent upgrades | Azul multiproof (TEE + ZK) 26 May 2026; **Denim (5 Nov 2026): 200 ms blocks** | High |
| Challenge window | 5 days per ETHBEAT (1 day when both proof types agree); the page has an internal inconsistency | Med |
| Finality | 200 ms soft confirmations; "safe" once posted to L1; "final" after Ethereum finality | High |
| Observed throughput | ~104 TPS / 124 UOPS (ETHBEAT 30-day) | High |
| Fees (snapshot) | Transfer ≈ $0.0002 | High |
| Value | ETHBEAT value secured $13.46B (**#1 Ethereum L2**); DefiLlama $4.65B | High |
| Token | No Base network token as of Nov 2026 ("exploring" one, Sep 2025) | Med |
| Incidents | Block-production halts of ~30 min (Sep 2023) and 33 min (Aug 2025) | High |
| **Site claims to correct** | "Fastest-growing L2 by user count" → unverified; say "the largest Ethereum L2 by value secured (ETHBEAT, 2 Dec 2026)". "Primary home for consumer apps" → marketing claim; soften. The guide's decentralisation text is stale (Stage 1). Empty "Base Ecosystem Applications" section | |

## 8. BNB Chain (BNB Smart Chain)

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/bnb-chain-development | |
| Category | Public EVM L1 | High |
| Docs | https://docs.bnbchain.org | |
| Consensus | Proof of Staked Authority. Docs: 45 active validators elected daily, 21 consensus validators per epoch. **Highly concentrated** | High (concentration share Low–Med) |
| Block time | 0.45 s since Fermi (14 Jan 2026); measured 0.451 s | High |
| Finality | Fast finality ~0.65 s per the BNB Chain blog (Jun 2026) | Med-High |
| Observed throughput | ~208 TPS (small sample; **low confidence**) | Low |
| Fees (snapshot) | Transfer ≈ $0.0006 | High |
| DeFi TVL | ~$4.22B (**DefiLlama #4**; places 2–5 within ~$0.5B) | High |
| opBNB | OP Stack L2 settling to BSC, not Ethereum | High |
| **Site claims to correct** | "Second-largest DeFi TVL after Ethereum" → **wrong (#4)**. Guide fees "$0.05–$0.50" → outdated. "21 validators" → 45 active, 21 per epoch. "150M+" Binance users → outdated (needs a source if used). "We build… for clients targeting Asian markets" → **needs client confirmation** | |

## 9. Avalanche

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/avalanche-blockchain-development | |
| Category | Public L1 network (C-Chain, EVM) plus the **Avalanche L1** (appchain) framework | High |
| Docs | https://build.avax.network/docs | |
| Consensus | Snowman (Snow family); docs describe sub-second, immutable finality with probabilistic safety | High |
| Avalanche9000 / Etna (16 Dec 2024) | **Subnets renamed "Avalanche L1s"**. ACP-77: L1 validators no longer stake 2,000 AVAX or validate the Primary Network; they pay a continuous fee | High |
| Later upgrades | Fortuna (ACP-176 dynamic fees, 2025); Granite (Nov 2025); Helicon (22 Sep 2026, "Continuous Execution") | High |
| C-Chain (snapshot) | ~1 s blocks; transfer ≈ $0.001; ~2.6 TPS (small sample, low confidence) | High / Low |
| DeFi TVL | ~$0.43B (DefiLlama) | High |
| Incidents | C-Chain halts Feb and Mar 2024; none found in 2025–26 | Med |
| **Site claims to correct** | "Subnet" terminology throughout → "Avalanche L1s". "Avalanche security" for subnets → misleading: L1s share the consensus software, not the Primary Network's security. FAQ calling IBFT/QBFT/Raft "Ethereum's consensus" → these are Besu/Quorum options. Empty "Three Chains" section. "Since its mainnet launch" → **needs client confirmation** | |

## 10. Cosmos SDK

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/cosmos-blockchain-development | |
| Category | Appchain framework (sovereign chains) | High |
| Docs | https://docs.cosmos.network | |
| Components | Cosmos SDK (Go); CometBFT (BFT PoS; deterministic single-block finality, typically seconds); IBC | High |
| Versions | SDK v0.55.1 / v0.54.5 (14 Nov 2026); CometBFT v0.40.0; ibc-go v11.2.0 (IBC v2 since ibc-go v10) | High |
| Languages | Go modules; CosmWasm (Rust); Cosmos EVM (Solidity) | High |
| Organisation | Interchain Labs became **Cosmos Labs** (Sep 2025). **IBC donated to LF Decentralized Trust** (announced 9 Nov 2026; completion status unclear) | High / Med |
| Strengths | Sovereignty over parameters, fees and governance; IBC interoperability | — |
| Limitations | Validator recruitment and economic security are the chain's responsibility; operational burden | — |
| **Site claims to correct** | Pricing "$200,000–$500,000+" and "$40,000–$120,000" → **needs client confirmation**/source. Hire link points to the **Polkadot** hire page → fix. No mention of IBC v2, Cosmos EVM or Cosmos Labs. "Since launch" → **needs client confirmation** | |
| Related | /service/cosmos-sdk-appchain-development | |

## 11. Immutable X → Immutable zkEVM

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/immutable-x-development | |
| **Status** | **Immutable X has been deprecated.** API/RPC writes were blocked from 11 Feb 2026, and funds were auto-migrated to Immutable zkEVM on 5–9 Mar 2026. ETHBEAT lists Immutable X as archived | High |
| Former architecture | StarkEx **validium** (data availability via a 5-of-7 committee), **not a ZK-rollup** | High |
| Immutable zkEVM | EVM chain built with the Polygon stack; plans an eventual ZK-rollup transition. ETHBEAT classifies it as "Other": no state validation, external DA, no forced-transaction mechanism, whitelisted proposers. Value secured ~$17.4M; ~0.5 TPS (30-day); 2 s blocks; transfer ≈ $0.00002 | High |
| Docs | https://docs.immutable.com | — |
| **Site claims to correct** | Hub and guide describe a deprecated product: "zero gas fees… 9,000 TPS, Ethereum security via ZK-rollup" → **remove**. The guide conflates Immutable X and Immutable zkEVM. "Royalty fee… varies by agreement" → inaccurate description of protocol fees. "It is our recommended chain" → remove. A reported plan to move to the OP Stack by 2027 is **unconfirmed** | |
| Recommendation | **Retarget the guide to "Immutable zkEVM"** (and 301-redirect if the URL changes) or retire it. On the hub, show the card only with a status note, or remove it pending the client's decision | |

## 12. Polkadot

| Field | Detail | Conf. |
|---|---|---|
| Guide | /technologies/polkadot-development | |
| Category | Sharded L1 (relay chain) plus a framework for chains with shared security | High |
| Docs | https://docs.polkadot.com | |
| Polkadot 2.0 | Async backing, **Agile Coretime** (blockspace purchased as coretime rather than via parachain slot auctions) and elastic scaling complete by Oct 2025 | High |
| SDK | Substrate, Cumulus and Polkadot merged in the **Polkadot SDK** monorepo (latest polkadot-stable2611, Nov 2026) | High |
| Polkadot Hub | Asset Hub migration 4 Nov 2025 (balances, staking and governance moved to Asset Hub / "Polkadot Hub"). Smart contracts (pallet-revive: Solidity on REVM; PolkaVM) reported live 27 Jan 2026 | High / Med |
| Finality | GRANDPA deterministic finality (typically tens of seconds) | Med |
| JAM | Not on mainnet (Gray Paper v0.8.1) | High |
| **Site claims to correct** | "Parachain auction model" → superseded by Agile Coretime. "XCM v3" → current versions are later. "Substrate" → Polkadot SDK. Empty "Polkadot Architecture" section. "Since launch" → **needs client confirmation** | |
| Related | /hire/hire-polkadot-developer | |

## 13. Cross-cutting measurement notes (for the hub's "reading the numbers" section)

- **TPS:**
  - Advertised figures (Solana 65k; Polygon's former 65k; Immutable X 9k) are benchmarks or design targets, not observed throughput.
  - Vote and system transactions inflate counts. Solana's switch to Alpenglow removed on-chain votes, so its TPS before and after 21 Oct 2026 is not comparable.
  - ETHBEAT reports both TPS and UOPS.
  - Source: Cointelegraph Magazine, "Is measuring blockchain TPS stupid in 2024?" (6 Mar 2024), https://cointelegraph.com/magazine/blockchain-transactions-per-second-tps-stupid-big-questions
- **Fees:**
  - Fees are snapshots that move with demand and token prices.
  - "L2 saves 90–99%" holds only when L1 is congested.
- **Finality:**
  - Slot or block time ≠ finality.
  - Rollups have soft (sequencer), L1-final and withdrawal-delay layers.
- **Value and TVL:**
  - DefiLlama TVL ≠ ETHBEAT value secured.
  - Both change daily and fell sharply in the 2026 bear market.
- **Stages:**
  - ETHBEAT Stages measure trust minimisation, not the absence of bugs ("stages do not reflect project security").
  - Framework: https://ethbeat.org/stages

## 14. Expansion candidates (recommendations only; not added to the hub)

These are mentioned on the site, but each would need a client-confirmed offering and a new guide:

| Candidate | Site evidence | Status |
|---|---|---|
| Optimism / OP Stack | Comparison pages (Arbitrum vs Optimism vs Base) | Recommendation only |
| zkSync, Scroll, Starknet | Comparison pages | Recommendation only |
| Hedera | /comparison/hedera-vs-solana-vs-avalanche | Recommendation only |
| Corda, Hyperledger Besu | /comparison/hyperledger-vs-corda | Recommendation only |
| Move-based chains (Sui, Aptos) | None found | Not recommended without evidence |

## 15. Sources (accessed 2 Dec 2026)

**Data:**
- DefiLlama API: https://api.llama.fi/v2/chains
- ETHBEAT API and pages:
  - https://l2beat.com/api/scaling/summary
  - https://ethbeat.org/scaling/projects/base
  - https://ethbeat.org/scaling/projects/arbitrum
  - https://ethbeat.org/scaling/projects/immutablezkevm
  - https://ethbeat.org/scaling/projects/immutablex
  - https://ethbeat.org/stages
- CoinGecko price API
- RPC endpoints listed in the verification notes

**Ethereum:**
- https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement
- https://blog.ethereum.org/2025/04/23/pectra-mainnet
- https://ethereum.org/roadmap/glamsterdam/
- https://prysm.offchainlabs.com/docs/misc/mainnet-postmortems/
- https://www.developerreport.com

**Fabric:**
- https://hyperledger-fabric.readthedocs.io/en/latest/whatsnew.html
- https://github.com/hyperledger/fabric/releases
- https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members

**Solana:**
- https://solana.com/docs/core/fees/fee-structure
- https://solanacompass.com/news/solana-alpenglow-is-live-on-mainnet-as-anza-retires-towerbft-at-slot-459653000
- https://solanacompass.com/news/solanas-200ms-slot-time-is-live-on-mainnet-at-epoch-1053-completing-simd-0525
- https://github.com/firedancer-io/firedancer/releases

**Polygon:**
- https://docs.polygon.technology/pos/concepts/finality/finality
- https://polygon.technology/blog/polygon-launches-major-payments-upgrade-with-rio-faster-lighter-and-easier-to-build
- https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020

**Arbitrum:**
- https://docs.arbitrum.io
- https://cryptobriefing.com/arbitrum-pauses-new-stylus-activations/

**Base:**
- https://docs.base.org
- https://www.theblock.co/news/ecosystems/2026-11-05-base-deploys-denim-upgrade-on-mainnet-replacing-flashblocks-with-200ms-block-times-434433
- https://www.theblock.co/post/390380/coinbase-incubated-base-network-to-ditch-optimism-for-unified-solution

**BNB Chain:**
- https://docs.bnbchain.org/bnb-smart-chain/validator/overview/
- https://www.bnbchain.org/en/blog/how-bsc-achieved-sub-second-finality-a-70x-leap-from-45s-to-0-65s

**Avalanche:**
- https://academy.avax.network/guide/etna-changes
- https://build.avax.network/docs/nodes/releases
- https://docs.avax.network/docs/primary-network/avalanche-consensus

**Cosmos:**
- https://github.com/cosmos/cosmos-sdk/releases
- https://github.com/lfdt-ibc/ibc-go/releases
- https://cosmos.network/blog/interchain-labs-becomes-cosmos-labs
- https://cosmos.network/blog/ibc-joining-lf-decentralized-trust

**Immutable:**
- https://github.com/immutable/imx-migration-contracts
- ETHBEAT project pages (above)

**Polkadot:**
- https://wiki.polkadot.com/learn/how-to/asset-hub-migration/
- https://www.parity.io/blog/what-is-polkadot-hub
- https://github.com/paritytech/polkadot-sdk/releases

**NIST:**
- https://csrc.nist.gov/pubs/ir/8202/final
- https://csrc.nist.gov/glossary/term/blockchain

**Methodology:**
- https://cointelegraph.com/magazine/blockchain-transactions-per-second-tps-stupid-big-questions
- https://cryptobriefing.com/l2beat-rebrands-ethbeat-privacy-staking/

## 16. Open items (manual confirmation recommended)

- Solana's official TPS wording (solana.com rate-limited).
- Measured Alpenglow finality.
- Firedancer stake share.
- Glamsterdam mainnet date.
- Base challenge window (5 d vs 7 d).
- BNB validator concentration and observed TPS.
- Avalanche C-Chain observed TPS.
- Polkadot Hub contract launch date.
- Immutable OP Stack plan.
- Completion of the IBC donation to LF Decentralized Trust.
- Arbitrum Stylus pause (secondary source).
