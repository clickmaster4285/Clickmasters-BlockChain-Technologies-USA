# 06 — Fact-Check and Evidence

**Checked:** 5 December 2026. "Opened" = read with WebFetch (or the downloaded PDF) on 5 Dec 2026. "Re-used" = verified on 2 Dec 2026 for `content/blockchain-technologies-hub-seo/04` (or on 4–5 Dec 2026 for `content/blockchain-engineering-seo/06` and `content/blog-what-is-blockchain-development-seo/06`) and used here with the same meaning and source. "Snippet" = seen only in search results (low confidence).

## 1. Company claims

| Claim | Verdict |
|---|---|
| Building blockchain systems since 2014 | Approved; partner section and footer |
| 1,000+ projects | Approved; partner section |
| Mutual NDA before first call | **Rejected — not used** |
| Named proprietary method (e.g. STRATA) | **Rejected — not used** |
| Post-launch support from $5,000 a month | **Rejected — not used** |
| Certifications, named clients, guarantees, case results | None used |

No `[CONFIRM]` notes in the post. "The selection process that comes before any of our blockchain development solutions are scoped" describes the published /process phases, not a new method name. The scoring worksheet's example weights are labelled as illustrations, not client data.

## 2. Claims on the page

| # | Claim (as written) | Source | Date | Status | Conf. |
|---|---|---|---|---|---|
| 1 | EDPB: "organisations should favour permissioned blockchains" … "should also consider whether it is actually appropriate to use blockchain technologies at all" (para. 40) | [EDPB Guidelines 02/2025 v2.0 PDF](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) | Adopted 7 Jul 2026 (v1.1 8 Apr 2025) | Opened (full PDF) | High |
| 2 | EDPB: "public blockchains should only be employed if public access to the blockchain is necessary for at least one of the purposes of the processing" (para. 49) | same | same | Opened | High |
| 3 | EDPB: "encrypted personal data is still personal data" (para. 51); recommend off-chain storage of personal data beyond transaction identifiers (Rec. 2, para. 109); DPIA mandatory for high-risk processing (para. 91) | same | same | Opened | High |
| 4 | MiCA CASP transitional period ended 1 Jul 2026; unauthorized CASPs must immediately stop onboarding new EU clients and wind down | [ESMA public statement ESMA75-113276571-1710](https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf) | 23 Jun 2026 | Opened (PDF) | High |
| 5 | OCC final GENIUS Act rule issued 21 Oct 2026; "the final rule and the GENIUS Act take effect on January 18, 2027" | [OCC NR 2026-92](https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html) | 21 Oct 2026 | Opened | High |
| 6 | GENIUS Act became law in July 2025 | OCC page does not state it; widely reported enactment 18 Jul 2025 (search results; PwC Feb 2026 note) | — | Snippet + general knowledge | Med–High |
| 7 | AML and sanctions rules for issuers being written separately with Treasury | The Block (21 Oct 2026) and search summary: FinCEN/OFAC proposed rule, not final | Oct 2026 | Snippet | **Low–Med** (wording kept non-specific) |
| 8 | CLARITY Act passed House July 2025; Senate cloture failed 15 Sep 2026; bills not enacted generally reintroduced in the new Congress (Jan 2027) | [DLA Piper](https://www.dlapiper.com/en/insights/publications/2026/09/senate-fails-to-advance-the-clarity-act) | 22 Sep 2026 | Opened (WebFetch; curl gets 429 rate-limit) | High |
| 9 | Corda networks connect to Solana via an on-chain notary presented by R3 and SIX Group in Aug 2026; Corda Enterprise 4.14 includes a Solana notary | [Genfinity](https://genfinity.io/2026/08/18/corda-networks-connect-to-solana-public-liquidity/) | 18 Aug 2026 | Opened | **Med** (trade outlet; R3 primary not opened) |
| 10 | Arbitrum One: sequencer confirmation <1 s; withdrawals ~6.4 days (BoLD challenge period); BoLD live since Feb 2025; ETHBEAT Stage 1 | docs.arbitrum.io; ETHBEAT | 2 Dec 2026 | Re-used (hub 04 §6) | High |
| 11 | ETHBEAT (formerly L2BEAT) stages describe trust assumptions, not security; Base and Arbitrum One Stage 1 | [ethbeat.org/stages](https://ethbeat.org/stages); ETHBEAT project pages | 2 Dec 2026 | Re-used (hub 04 §6–7, §13); stages URL 200 on 5 Dec | High |
| 12 | Electric Capital: 31,869 Ethereum / 17,708 Solana active developers (to Sep 2025); Solana Foundation said data may be outdated | [Cointelegraph](https://cointelegraph.com/news/ethereum-attracted-16k-new-developers-9-months) | 17 Oct 2025 | Re-used (first blog #8) | Med–High (secondary) |
| 13 | Rust/Solana audits ~25–40% more | [Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026) | upd. 13 Nov 2026 | Re-used | Med (vendor reference) |
| 14 | Polygon zkEVM sequencer stopped 3 Jul 2026 | [Polygon forum](https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020); ETHBEAT | 2 Dec 2026 | Re-used (hub 04 §5) | High |
| 15 | Immutable X retired; funds migrated to Immutable zkEVM in March 2026 | GitHub imx-migration-contracts; ETHBEAT (archived) | 2 Dec 2026 | Re-used (hub 04 §11: writes blocked 11 Feb, auto-migration 5–9 Mar 2026) | High |
| 16 | Base moved from the OP Stack to its own stack in 2026 | [The Block](https://www.theblock.co/post/390380/coinbase-incubated-base-network-to-ditch-optimism-for-unified-solution) (announced 18 Feb 2026); ETHBEAT exit 4 Mar 2026 | 2026 | Re-used (hub 04 §7) | Med–High |
| 17 | Base 200 ms blocks since the Denim upgrade, 5 Nov 2026; largest Ethereum L2 by value secured (ETHBEAT 2 Dec 2026); past block-production halts (Sep 2023, Aug 2025) | The Block (5 Nov 2026); ETHBEAT | 2 Dec 2026 | Re-used (hub 04 §7) | High |
| 18 | Ethereum: 12 s slots; economic finality ~13–15 min; ~23 TPS 30-day average (ETHBEAT, 2 Nov–1 Dec 2026) | ethereum.org docs; ETHBEAT | 2 Dec 2026 | Re-used (hub 04 §2) | High |
| 19 | Solana Alpenglow live 21 Oct 2026, designed for ~150 ms finality, no independent post-switch measurement | [Solana Compass](https://solanacompass.com/news/solana-alpenglow-is-live-on-mainnet-as-anza-retires-towerbft-at-slot-459653000) | 21 Oct 2026 | Opened | High (target, labelled as such) |
| 20 | Solana full halts 2021–Feb 2024; none found 2025–2026 | Hub 04 §4 | 2 Dec 2026 | Re-used | **Med** ("none found" is absence of evidence) |
| 21 | Consensys stopped active development of GoQuorum ("no longer supporting active development of GoQuorum") | [Consensys](https://consensys.com/blog/ethsigner-to-transition-to-web3signer) | 6 Sep 2023 | Opened | High |
| 22 | Besu: QBFT is "the recommended enterprise-grade consensus protocol for private networks"; Clique and Ethash no longer supported | [Besu docs](https://docs.besu-eth.org/private-networks/how-to/configure/consensus) | Page updated 3 Dec 2026 | Opened | High |
| 23 | Polygon PoS: EVM PoS chain with Ethereum checkpoints, not a rollup; milestone finality ~2–5 s | docs.polygon.technology; ETHBEAT "Others" | 2 Dec 2026 | Re-used (hub 04 §5) | High |
| 24 | BNB Chain: 0.45 s blocks (Fermi, Jan 2026); fast finality ~0.65 s; 45 active validators, 21 per epoch | BNB Chain docs and blog | 2 Dec 2026 | Re-used (hub 04 §8) | Med–High |
| 25 | Avalanche: sub-second finality per docs; Subnets renamed Avalanche L1s (Etna, 16 Dec 2024); L1s not secured by the Primary Network | Avalanche docs/academy | 2 Dec 2026 | Re-used (hub 04 §9) | High |
| 26 | Cosmos SDK: CometBFT single-block deterministic finality (typically seconds); IBC | docs.cosmos.network | 2 Dec 2026 | Re-used (hub 04 §10) | High |
| 27 | Fabric hosted by LF Decentralized Trust; 3.0 added BFT (SmartBFT) ordering; 2.5 remains LTS (v3.1.5 and v2.5.16, Jun 2026) | LF Decentralized Trust; GitHub releases | 2 Dec 2026 | Re-used (hub 04 §3; engineering 06 #3–4) | High |
| 28 | Pectra live 7 May 2025 (EIP-7702); Fusaka 3 Dec 2025 | Ethereum Foundation blog | — | Re-used; URLs 200 on 5 Dec | High |
| 29 | Glamsterdam on Sepolia since 6 Oct 2026; Hoodi fork 15 Dec 2026; "Mainnet activation is not yet scheduled" | [ethereum.org roadmap](https://ethereum.org/roadmap/glamsterdam/) | Opened 5 Dec 2026 (page shows "last update 16 Oct 2026", site updated 3 Dec 2026) | Opened | High; **re-verify monthly** |
| 30 | Corda enterprise edition commercially licensed | /comparison/hyperledger-vs-corda ("R3 commercial licensing"); general knowledge | — | Internal + general | Med |
| 31 | All prices, phases and percentages from site pages | File 05 §4 | 5 Dec 2026 | Internal | — |

## 3. Considered and not used

- **Fee snapshots in dollars** (e.g. Ethereum transfer ≈ $0.0014, Solana median ≈ $0.0004 on 2 Dec 2026): from the hub's own RPC sampling at one moment in a bear market; too volatile for a guide and not third-party. Only qualitative fee statements are used.
- **Solana observed ~1,424 TPS** (hub's 6.5-hour sample): own measurement; omitted from the post to avoid presenting our sampling as a benchmark.
- **Arbitrum Stylus activation pause (2 Oct 2026)**: secondary source only (Crypto Briefing).
- **Corda Protocol yield-vault launch on Solana**: sources conflict on whether it launched (Genfinity Oct 2026 interview vs undated KuCoin flash).
- **Optimism's OP Stack statistics** (66.8% of L2 transactions etc.): vendor self-reported.
- **TechTarget R3 "$10B tokenized RWAs on Corda"**: secondary, Feb 2025, not opened at R3.
- **Azure Blockchain Service retirement (2021)** as a lock-in example: snippet only.
- **Hedera, Stellar, Tezos, Sui, Aptos profiles**: no site technology page and no verified 2026 facts gathered; linked only via the Hedera comparison.
- **Prediction-market odds on CLARITY**: not a fact.

## 4. Evidence appendix (opened 5 Dec 2026)

- https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf
- https://www.esma.europa.eu/sites/default/files/2026-06/ESMA75-113276571-1710_Public_Statement_MiCA_transitional_period_ends.pdf
- https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html
- https://www.dlapiper.com/en/insights/publications/2026/09/senate-fails-to-advance-the-clarity-act
- https://ethereum.org/roadmap/glamsterdam/
- https://solanacompass.com/news/solana-alpenglow-is-live-on-mainnet-as-anza-retires-towerbft-at-slot-459653000
- https://genfinity.io/2026/08/18/corda-networks-connect-to-solana-public-liquidity/
- https://consensys.com/blog/ethsigner-to-transition-to-web3signer
- https://docs.besu-eth.org/private-networks/how-to/configure/consensus
- Competitor pages in file 02
