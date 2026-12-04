# 06 — Fact-Check and Evidence

**Checked:** 4 December 2026. The appendix holds the research evidence (sources opened or seen as search snippets, with confidence). Sections 1–5 record the decisions taken from it. "B" numbers refer to rows of the appendix evidence table.

## 1. Claims on the live page

| Live claim | Verdict | Action |
|---|---|---|
| "After 1,000+ production systems since 2014" | Company claim; no public evidence | `[CONFIRM]` |
| "WalletConnect 2.0" | Outdated label: v1 shut down June 2023; WalletConnect Inc. is now Reown, SDK is AppKit (B1–B3) | Rewritten: "the WalletConnect protocol, usually integrated through Reown AppKit" |
| "wagmi hooks"; "React Query" | Accurate; wagmi v3 on viem 2.x; React Query is now TanStack Query (B4–B6) | "wagmi and viem" |
| "Gnosis Safe multi-sig" | Renamed Safe in 2022 (B7); a multisig alone did not stop Bybit (B8–B9) or Radiant (B11) | Renamed; signing-workflow guidance added |
| "Alchemy or Infura with fallback provider" | Fallback advice right | Kept, generalized to independent providers |
| "100,000+ RPC calls/day" → dedicated nodes; "Alchemy Growth/Enterprise tier" | Tier gone (B47); threshold misleading: 100k `eth_call`/day ≈ $40/month on PAYG (B47–B48) | Replaced with throughput, method mix, archive/trace, latency, compliance |
| "Custom indexer for volumes that exceed The Graph's capacity" | Weak framing; hosted service ended 12 Jun 2024 (B52); alternatives active | Rewritten around control, freshness and reorg handling |
| Transparent vs UUPS; "24–72 hour timelock" | OZ 5.x now recommends UUPS by default (B54); ERC-7201 storage (B55); timelock length is a design choice | Updated; "often 24–72 hours, sized to how fast users need to exit" |
| "PII on-chain conflicts with CCPA and GDPR" | Accurate; EDPB guidelines final v2.0, 7 Jul 2026, para 48 (B58); ~24 US state laws (B59) | Kept with sources |
| Optimistic UI instead of blocking on confirmation | Sound practice | Kept in anti-patterns |

## 2. Claims on the new page

| Claim | Source | Confidence |
|---|---|---|
| TRM H1 2026: ~$972M stolen; infrastructure/operational compromises ~15% of incidents, ~76% of value | TRM Labs (B18) | High (opened) |
| CertiK H1 2026: $1.32B; code vulnerabilities $151.6M; wallet compromise $444.5M; phishing $366.3M | CertiK (B19) | High (opened) |
| Chainalysis: >$3.4B stolen in 2025 | Chainalysis (B17) | High (opened) |
| WazirX Jul 2024 ~$230M; 4-of-6 multisig with a custody provider; cause disputed | TechCrunch (B12) | High (amount) / Medium (cause, stated as disputed) |
| Radiant Oct 2024 ~$50M; malware on three signers' devices; interface showed normal transactions | Radiant post-mortem (B11) | High; not linked (Medium blocks automated checks) |
| Bybit Feb 2025 ~$1.5B; altered Safe{Wallet} interface via a compromised developer machine; Safe contracts not at fault | FBI IC3 (B8); BleepingComputer (B9) | High |
| AWS outage Oct 2025 degraded major RPC providers | Infura status page (B51) | Medium-High |
| Drift Apr 2026 ~$280M; admin takeover via pre-signed approvals obtained by social engineering | The Block (B15–B16) | High. The "2-of-5, no timelock" detail is single-source and not used |
| Kelp DAO Apr 2026 ~$292M; one verifier; its RPC nodes compromised and healthy ones flooded | LayerZero statement (B13) | High (opened); Kelp disputes the default-config framing (B14) |
| EDPB: "not advisable to store personal data on the blockchain"; erasure by design | EDPB v2.0 (B58) | High (opened) |
| About two dozen US state privacy laws | MultiState (B59) | Medium; stated as "about two dozen" |
| The Graph hosted service ended 12 Jun 2024 | The Graph (B52) | High |
| Median L2 user fee ~0.16¢ in Nov 2026 | growthepie (B32) | Medium-High (opened) |
| Base, Arbitrum One, OP Mainnet rated Stage 1; L2BEAT renamed ETHBEAT | ETHBEAT (B29–B31) | High (redirect verified; list opened) |
| Pectra May 2025 added EIP-7702; Fusaka 3 Dec 2025 raised blob capacity and added the P-256 precompile | ethereum.org, EF blog, EIP-7951 (B20–B23) | High / Medium-High (EIP-7951 inclusion inferred) |
| Over 80% of early EIP-7702 delegations went to sweeper contracts (Wintermute) | The Block (B27) | Medium; attributed |
| OZ recommends UUPS; Transparent deploys its own ProxyAdmin; ERC-7201 since 5.0 | OpenZeppelin docs (B54–B55) | High |
| Defender shut down 1 Jul 2026; OZ Monitor and Relayer open source | OpenZeppelin (B56) | High (opened) |
| Alchemy PAYG and CU costs (`eth_call` 26, `eth_getLogs` 60) | Alchemy docs (B47–B48) | High (opened) |
| ADRs (Nygard), C4 model, STRIDE | adr.github.io, c4model.com, Microsoft Learn (B62–B64) | High |
| SEC 13 Apr 2026 covered user interfaces statement | SEC (B61) | High (opened) |
| GENIUS Act effective by 18 Jan 2027 at the latest | The Block; 12 U.S.C. 5913 (B60) | High |
| Clutch discovery packages $6,000–$24,500; with architecture documents $15,000–$20,000 | Clutch (file 02 §5) | Medium (marketplace listings, undated) |
| Company architecture prices ($5K–$15K; $8K–$20K; $25K–$60K) | Company ranges | `[CONFIRM]`; the $8K–$20K sprint matches the startups page |

## 3. Claims considered and not used

| Claim | Reason |
|---|---|
| Drift "2-of-5 multisig, no timelock" | Single low-quality source (also removed from the DeFi page) |
| ERC-4337 totals (~1.28B UserOps, ~66.6M accounts) | Secondary source only |
| Celestia and EigenDA throughput | Secondary blogs disagree |
| Canton network-wide volume | Vendor-reported, inconsistent |
| Superchain / Orbit / RaaS chain counts | Sources conflict |
| Solana Alpenglow "150 ms finality" | Target, not yet shown as sustained |
| Infura IPFS shutdown (15 Aug 2026) | Single third-party source |
| Infura dollar prices | Third-party only |
| "Architecture is 5–15% of project budget" | Snippets only |
| UK architect day rates | Not US; snippet only |

## 4. Company claims ([CONFIRM])

1. "Building blockchain systems since 2014" and "1,000+ projects".
2. "Mutual NDA before the first call."
3. The FRAME method: name, stages, outputs and durations.
4. Architecture prices: review $5,000–$15,000 (1–2 weeks); scoping sprint $8,000–$20,000 (2–3 weeks; same as the startups page); full design $25,000–$60,000 (4–8 weeks).

## 5. Claims to avoid

- Undated or unsourced hack totals; mixing CEX and DeFi losses without saying so.
- "Multisig" as a complete answer to key security.
- Fixed RPC thresholds by daily call count.
- Specific TPS or finality claims for chains or DA layers.
- Naming any company as a client without written permission.

---

# Evidence appendix (research agent output, 4 December 2026)

Page: https://clickmastersblockchaintechnologies.com/process/blockchain-architecture-design
Prepared: 4 Dec 2026 (all "accessed" dates = 2026-12-04)
Method: WebSearch + WebFetch. "Opened" = page or PDF fetched and read directly. "Snippet" = known only from search-result summaries, not opened. Snippet-only facts should be re-checked before publishing as hard numbers.

---

## Appendix A. Verdicts on claims from the current page

### 1. "WalletConnect 2.0 for cross-wallet compatibility"
**Verdict: Outdated (wording). The protocol fact is still right.**
- WalletConnect v1.0 was shut down on 28 Jun 2023, so "v2" is now simply the WalletConnect protocol and the "2.0" label is redundant (walletconnect.com blog, Opened).
- On 17 Sep 2024 WalletConnect Inc. renamed itself **Reown**. The protocol and relay network continue as the **WalletConnect Network**, with the WCT token. Reown's SDKs are **AppKit** (dApp side, formerly Web3Modal, packages `@reown/appkit-*`) and **WalletKit** (wallet side). `@web3modal/*` packages are deprecated (BusinessWire release and Reown docs, Snippet).
- **Suggested wording:** "Wallet connectivity through the WalletConnect protocol, usually via Reown AppKit, alongside injected wallets (EIP-6963 discovery) and, where it fits, embedded or smart-account wallets."

### 2. "wagmi hooks for React applications"
**Verdict: Accurate but undated. Name the versions.**
- **wagmi v3** is current, and the official v2-to-v3 migration guide exists. Breaking changes in v3: connector packages are now optional peer dependencies, the minimum TypeScript version is 5.9.3, `useAccount` is renamed `useConnection`, and mutate functions are renamed `mutate`/`mutateAsync` (Opened). socket.dev lists wagmi 3.2.0 (Snippet).
- wagmi runs on **viem 2.x**. The wagmi install docs say `viem@2.x` (Snippet). It also uses **TanStack Query** as its async state layer.
- **Suggested wording:** "React front ends built on wagmi (v3) and viem (2.x), with TanStack Query for server-state caching."

### 3. "Gnosis Safe multi-sig"
**Verdict: Outdated name. The page also lacks the 2025 lesson.**
- Gnosis Safe rebranded to **Safe** on 12 Jul 2022 and raised $100M led by 1kx (Safe blog, CoinDesk, Snippet). The product names are now Safe{Wallet} (interface) and Safe{Core} (SDK/protocol) (Snippet, from Safe site navigation).
- **Bybit, 21 Feb 2025:** about **$1.5B** stolen from Bybit's Ethereum multisig cold wallet. The FBI PSA I-022625-PSA (26 Feb 2025) attributes it to DPRK "TraderTraitor" and says "approximately $1.5 billion" (Snippet). Press figures range from $1.4B to $1.5B, and $1.46B appears in some reports. Safe's own investigation and the Sygnia and Verichains forensics found:
  - a Safe developer's macOS machine was compromised (a malicious Docker project on 4 Feb 2025)
  - attackers then used live AWS session tokens to place malicious JavaScript in Safe{Wallet}'s S3-hosted front end, targeted specifically at Bybit's wallet
  - signers approved what looked like a normal transfer, but it actually changed the wallet's implementation
  - Safe said its smart contracts were not vulnerable

  Sources: BleepingComputer, SlowMist, NCC Group (Snippet).
- **Radiant Capital, 16 Oct 2024:** about $50M lost. Three developers' devices were compromised with malware. The Safe UI showed legitimate data while malicious transactions were signed, and the hardware wallets blind-signed (Radiant post-mortem on Medium, Snippet).
- **Suggested wording:** "Admin and treasury keys held in a Safe multisig (formerly Gnosis Safe) with an M-of-N threshold, hardware-wallet signers, independent transaction verification (decode calldata off the primary UI; simulate before signing), and a timelock on privileged actions. The 2025 Bybit loss (~$1.5B) came from a compromised wallet front end, not from a contract bug. A multisig is only as safe as its signing workflow."

### 4. "Alchemy or Infura with fallback provider"; "100,000+ RPC calls/day threshold for dedicated nodes"; "Alchemy Growth/Enterprise tier"
**Verdict: Fallback provider = accurate. Tier names = outdated. The 100k/day threshold = inaccurate or misleading.**
- **Alchemy** plans per the docs (Opened, page undated):
  - **Free**: 30M CU/month, 300 CU/s
  - **Pay As You Go**: $0.525 per 1M CU, 10,000 CU/s
  - **Enterprise**: custom

  There is no "Growth" tier any more. The pricing page shows $0.52/M (Snippet), and a third-party analysis says the flat $0.525 rate replaced tiered pricing around 11 Sep 2026 (Snippet). CU costs (Opened): `eth_call` 26, `eth_blockNumber` 10, `eth_getLogs` 60, `eth_getBalance` 20, `eth_sendRawTransaction` 40.
- **Infura** plans for new customers (Opened, docs.infura.io):

  | Plan | Daily credits | Credits/s |
  |---|---|---|
  | Free | 3M | 500 |
  | Developer | 15M | 4,000 |
  | Team | 75M | 40,000 |
  | Custom | contact sales | contact sales |

  A third-party source gives Developer at $50/month and Team at $225/month (Snippet, unverified). Separately, Consensys announced on 9 Sep 2026 that MetaMask will spin out by the end of 2026, and Infura's placement in that split is not confirmed (Fortune, The Block, Snippet).
- **About the threshold:** 100,000 `eth_call`s a day × 26 CU ≈ 2.6M CU/day ≈ 78M CU/month. On Alchemy PAYG that is roughly **$40/month** (my calculation from the Opened figures). That load fits easily on a shared plan, so 100k calls/day does **not** mark the point where a dedicated node becomes necessary. Teams choose dedicated or self-hosted nodes for other reasons:
  - sustained throughput (CU/s) and rate-limit headroom
  - archive and trace methods
  - latency or co-location needs
  - data-residency or compliance requirements
  - avoiding dependence on a single provider
- **Suggested wording:** "We size RPC on throughput, method mix (archive and trace calls cost far more), and failure tolerance, not on a calls-per-day number. Production apps use at least two independent providers (for example Alchemy plus QuickNode or Infura, or a self-hosted node), with health-checked failover (viem `fallback` transport). A dedicated or self-hosted node is added when sustained throughput, archive/trace access, latency, or compliance needs justify it."
- **Supporting evidence:**
  - The AWS us-east-1 outage on 20 Oct 2025 degraded Infura mainnet and L2 JSON-RPC endpoints and some Alchemy services (Infura and Alchemy status pages, Snippet).
  - The Kelp DAO exploit (Apr 2026) worked by poisoning a verifier's RPC nodes and then DDoS-ing the healthy ones to force failover (LayerZero statement, Opened). That makes RPC integrity, not only uptime, an architecture concern.

### 5. "The Graph protocol subgraph"; "custom indexer for data volumes that exceed The Graph's capacity"
**Verdict: Partly outdated. "Exceeds The Graph's capacity" is a weak or unverifiable framing.**
- The Graph's hosted service shut down at 10:00 PT on **12 Jun 2024**. All subgraphs now run on The Graph Network, the decentralized network on Arbitrum, or on third-party subgraph hosts (thegraph.com Sunrise FAQ, Snippet).
- The **Horizon** protocol upgrade went live in Dec 2025 and generalizes the network beyond subgraphs (Snippet). Current products: Subgraphs, **Substreams** (parallelized streaming), Firehose, and **Amp** (an SQL database for blockchain data, targeted for Q4 2026, status unverified) (Snippet).
- **Alternatives active in 2026**, all from vendor or third-party comparisons (Snippet):
  - **Ponder**: open-source TypeScript, EVM-only, self-hosted
  - **Envio HyperIndex**: HyperSync-backed, EVM plus some non-EVM chains
  - **Goldsky**: managed subgraphs plus Mirror streaming to your own database
  - **SubQuery**
  - **SQD (formerly Subsquid)**: broad chain coverage
  - **Dune and Allium**: analytics and warehouse

  Treat speed benchmarks as vendor claims. Envio's benchmark is run by Sentio, and SQD's comparison is SQD's own.
- **Suggested wording:** "Indexing: a subgraph (on The Graph Network or a managed host like Goldsky) for standard event-driven reads. A self-hosted indexer (Ponder, Envio, SQD) when we need custom joins, sub-second freshness, our own Postgres, or control over reorg handling and cost. Raw-data pipelines (Substreams, Goldsky Mirror) feed analytics warehouses."

### 6. "TransparentUpgradeableProxy vs UUPS"; "24–72 hour timelock"
**Verdict: Accurate concept, but it needs OpenZeppelin 5.x specifics. The timelock range is reasonable but is a design choice, not a standard.**
- In OZ Contracts 5.x, `TransparentUpgradeableProxy` **deploys its own ProxyAdmin** in its constructor. The admin is immutable, and the ProxyAdmin owner is set through `initialOwner`. The OZ docs say "our recommendation is now shifting towards UUPS proxies" and note that Transparent costs more to deploy (OZ proxy API docs, Opened). The Upgrades plugin docs warn against reusing an existing ProxyAdmin (Snippet).
- OZ 5.0 (5 Oct 2023) moved upgradeable contracts to **ERC-7201 namespaced storage**. Upgrading a v4 deployment to v5 in place is unsafe because the storage layouts differ (OZ 5.0 announcement and release notes, Snippet; Medium analysis, Snippet).
- No authoritative source mandates a 24–72h timelock. OZ `TimelockController` takes any `minDelay`. Present the range as a typical choice, and pair it with monitoring so a malicious queued upgrade gets noticed. The Drift Protocol attack (1 Apr 2026, ~$280–285M) used pre-signed multisig approvals and a rapid admin takeover. Reports suggest no timelock was in place, but that is single-source (KuCoin flash, Snippet, unverified).
- **Suggested wording:** "Upgradeability: UUPS by default (OpenZeppelin's current recommendation), Transparent proxy where a separate admin is preferred. ERC-7201 namespaced storage, storage-layout checks in CI via the OZ Upgrades plugins, upgrade rights held by a multisig behind a timelock (often 24–72 hours, sized to how quickly users need to be able to exit), and monitored queue events."

### 7. "Storing user PII on-chain conflicts with CCPA and GDPR"
**Verdict: Accurate in substance. Update it with the EDPB guidelines and current US state law count.**
- **EDPB Guidelines 02/2025 on processing of personal data through blockchain technologies** (EDPB PDF, Opened):
  - Version history: v1.1 adopted 8 Apr 2025 for public consultation (14 Apr–9 Jun 2025); **v2.0 (final) adopted 7 Jul 2026**.
  - Para 48: "In general, it is not advisable to store personal data on the blockchain, and it should not be stored in the content of transactions."
  - Para 49: public blockchains only "if public access to the blockchain is necessary."
  - Suggested techniques: off-chain storage with on-chain hashes or cryptographic commitments, and encryption.
  - A DPIA is mandatory where the processing is likely high-risk (s.4.9).
  - Rights to erasure and objection "must be complied with by design" (para 102).
- **US:** CCPA/CPRA gives Californians a right to delete. That right is technically hard to honor for data written to an immutable ledger, which is the same reasoning the EDPB applies. As of late 2026, about **24 states** have comprehensive consumer privacy laws. 2026 enactments: Alabama, Louisiana, Oklahoma, Vermont (MultiState, 28 Oct 2026, Snippet). Counts vary from 20 to 24 by source and date, so cite as "about two dozen" or check the IAPP tracker.
- **Suggested wording:** "Personal data stays off-chain. The chain holds only salted hashes or commitments and pointers, so deleting the off-chain record makes the on-chain reference meaningless. This follows the EDPB's 2025 blockchain guidelines (final version July 2026) and supports deletion rights under CCPA/CPRA and the roughly two dozen US state privacy laws."

### 8. "1,000+ production systems since 2014"
**Verdict: Unverifiable** (company claim, no public evidence). Either remove it or support it with a verifiable portfolio or case-study count.

### 9. "React Query, Zustand or Jotai"
**Verdict: Fine. Update one name.** React Query was renamed **TanStack Query** with v4 (14 Jul 2022), and v5 has been the current major since 17 Oct 2023 (TanStack blog, Snippet). Zustand and Jotai are neutral, accurate choices. Suggested wording: "TanStack Query for server/chain state; Zustand or Jotai for local UI state."

---

## Appendix B. Evidence table

Accessed = 2026-12-04 for all rows. O = Opened, S = Snippet.

| # | Claim as it should be written | URL | Publisher | Pub date | O/S | Conf |
|---|---|---|---|---|---|---|
| 1 | WalletConnect v1.0 was shut down on 28 Jun 2023 | https://walletconnect.com/blog/walletconnect-v1-0-has-now-been-shut-down | WalletConnect | 2023-06-28 | O | H |
| 2 | WalletConnect Inc. rebranded as Reown (Sep 2024). The WalletConnect Network continues with the WCT token | https://www.businesswire.com/news/home/20240917513556/en | BusinessWire / WalletConnect | 2024-09-17 | S | H |
| 3 | @web3modal packages are deprecated in favor of @reown/appkit | https://docs.reown.com/advanced/walletconnect-deprecations | Reown docs | undated | S | M |
| 4 | wagmi v3: connector deps are optional peers, TS ≥5.9.3, useAccount→useConnection | https://wagmi.sh/react/guides/migrate-from-v2-to-v3 | wevm / wagmi | undated | O | H |
| 5 | wagmi installs with viem 2.x | https://wagmi.sh/react/installation | wagmi | undated | S | M |
| 6 | React Query was renamed TanStack Query in v4 (Jul 2022). v5 released Oct 2023 | https://tanstack.com/blog/announcing-tanstack-query-v5 | TanStack | 2023-10-17 | S | H |
| 7 | Gnosis Safe rebranded to Safe and raised $100M | https://safe.global/blog/gnosis-safe-raises-usd100-million-rebrands-to-Safe | Safe | 2022-07-12 | S | H |
| 8 | FBI attributes the ~$1.5B Bybit theft (~21 Feb 2025) to DPRK "TraderTraitor" | https://www.ic3.gov/PSA/2025/psa250226 | FBI IC3 | 2025-02-26 | S | H |
| 9 | Bybit: a Safe developer's Mac was compromised, then AWS session tokens were used to inject JS into Safe{Wallet}'s S3-hosted front end. Safe contracts were not vulnerable | https://www.bleepingcomputer.com/news/security/lazarus-hacked-bybit-via-a-breached-safe-wallet-developer-machine/ | BleepingComputer | 2025-03 | S | H |
| 10 | Bybit technical analysis of the tampered front end and the malicious delegatecall to a new implementation | https://www.nccgroup.com/research/in-depth-technical-analysis-of-the-bybit-hack/ | NCC Group | 2025 | S | M |
| 11 | Radiant Capital (16 Oct 2024, ~$50M): malware on 3 developers' devices. The Safe UI showed legitimate transactions while malicious ones were signed | https://medium.com/@RadiantCapital/radiant-post-mortem-fecd6cd38081 | Radiant Capital | 2024-12 | S | H |
| 12 | WazirX (18 Jul 2024, ~$230–235M): 4-of-6 multisig (5 WazirX keys + Liminal). Liminal disputes the cause | https://techcrunch.com/2024/07/18/indias-wazirx-confirms-security-breach-after-230-million-suspicious-transfer | TechCrunch | 2024-07-18 | S | H (amount) / M (cause) |
| 13 | Kelp DAO (18 Apr 2026, ~$290–292M): 1-of-1 DVN. Two RPC nodes used by the LayerZero DVN were compromised (op-geth swapped) and healthy RPCs were DDoS'd to force failover. Preliminary attribution: Lazarus/TraderTraitor | https://layerzero.network/blog/kelpdao-incident-statement | LayerZero | 2026-04-19 | O | H |
| 14 | Kelp disputes LayerZero's account: says 1-of-1 was LayerZero's documented default. In May 2026 LayerZero apologized and said its DVN should not act as sole verifier | https://www.theblock.co/post/400629 | The Block | 2026-05-09 | S | M |
| 15 | Drift Protocol (1 Apr 2026, ~$280M; PeckShield $285M): admin takeover using pre-signed multisig approvals obtained by social engineering. Not a contract bug | https://www.theblock.co/post/396183/drift-280m-exploit-zachxbt-circle | The Block | 2026-04-02 | S | H |
| 16 | Drift links the attack to a roughly six-month social-engineering operation by suspected DPRK actors (same as Radiant) | https://www.theblock.co/post/396361 | The Block | 2026-04 | S | M |
| 17 | Chainalysis: >$3.4B stolen in 2025 (Jan–early Dec). Bybit $1.5B. DPRK ≥$2.02B | https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/ | Chainalysis | 2025-12-18 | O | H |
| 18 | TRM H1 2026: ~$972M stolen across 207 hacks. Infrastructure/operational compromises were ~15% of incidents but ~76% of value. Smart-contract exploits: 125 incidents, a small share of value | https://www.trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion | TRM Labs | 2026-07-01 | O | H |
| 19 | CertiK H1 2026: $1.316B across 344 incidents. Wallet compromise $444.5M (33), phishing $366.3M (63), code vulnerabilities $151.6M (204) | https://www.certik.com/blog/certik-hack3d-h1-2026-report | CertiK | 2026-07-06 | O | H |
| 20 | Pectra activated 7 May 2025 (epoch 364032): EIP-7702 plus EIP-7691 (blobs target 6 / max 9) | https://ethereum.org/roadmap/pectra | ethereum.org | updated | S | H |
| 21 | Fusaka activated 3 Dec 2025 (slot 13,164,544). Headline feature PeerDAS. BPO1 (9 Dec 2025): blob target/max 10/15. BPO2 (7 Jan 2026): 14/21 | https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement | Ethereum Foundation | 2025-11-06 | S | H |
| 22 | Fusaka included EIP-7918 (blob base-fee floor tied to execution cost) | https://www.growthepie.com/answers/are-ethereum-l2-fees-getting-cheaper | growthepie (via search) | 2026 | S | M |
| 23 | EIP-7951 (secp256r1/P-256 precompile at 0x100, 3,450 gas) supersedes RIP-7212 and was included in Fusaka, enabling native passkey verification on L1. RIP-7212 was already on major L2s | https://eips.ethereum.org/EIPS/eip-7951 | Ethereum EIPs | — | S | M-H |
| 24 | Glamsterdam: headline EIP-7732 (ePBS) and EIP-7928 (block-level access lists). Live on Sepolia since 6 Oct 2026. Hoodi on 15 Dec 2026 19:12 UTC. Mainnet not scheduled | https://ethereum.org/roadmap/glamsterdam/ | ethereum.org | site updated 2026-12-03 | O | H |
| 25 | Core devs set the Glamsterdam Hoodi date. No mainnet date established | https://www.theblock.co/news/ecosystems/2026-11-27-ethereum-devs-schedule-glamsterdam-upgrade-hoodi-447051 | The Block | 2026-11-27 | O | H |
| 26 | EIP-7702 saw over 11,000 authorizations in the first week after Pectra | https://www.theblock.co/post/354414 | The Block | 2025-05-15 | S | H |
| 27 | Wintermute: >80% of early EIP-7702 delegations went to copy-pasted "sweeper" contracts draining leaked-key wallets | https://www.theblock.co/post/356481 | The Block | 2025-06 | S | M |
| 28 | ERC-4337: ~1.28B cumulative UserOperations and ~66.6M accounts (BundleBear data, Sep 2026) | https://www.analyticsinsight.net/cryptocurrency-analytics-insight/what-is-account-abstraction-in-ethereum-and-how-does-it-simplify-crypto-transactions | Analytics Insight (citing BundleBear) | 2026-09 | S | L-M |
| 29 | L2BEAT was renamed ETHBEAT on 4 Nov 2026. l2beat.com redirects to ethbeat.org. The team says data and methodology are unchanged | https://cryptobriefing.com/l2beat-rebrands-ethbeat-privacy-staking/ + 301 redirect observed | Crypto Briefing; ethbeat.org | 2026-11 | S (+ redirect verified) | H |
| 30 | ETHBEAT rollups list (7D, viewed 4 Dec 2026): Base $12.91B, Arbitrum One $7.77B, OP Mainnet $1.31B (all Stage 1). Among 22 listed rollups: 13 Stage 0, 6 Stage 1, 3 Stage 2 (Aztec, Facet, Cartesi PRT Honeypot). Sum of listed rollups ≈ $25.5B | https://ethbeat.org/scaling/summary | ETHBEAT (ex-L2BEAT) | live | O | M (page headline TVS rendered $0; sum is computed) |
| 31 | Arbitrum One, OP Mainnet, and Base have live permissionless fault proofs and are Stage 1 | https://www.theblock.co/post/383329/2026-layer-2-outlook | The Block | 2025-12-23 | S | H |
| 32 | Cross-L2 median user fee: 20¢ (Feb 2024, pre-Dencun) → 1.9¢ (Apr 2024) → 0.13¢ (Jan 2026, post-Fusaka) → 0.16¢ (Nov 2026) | https://www.growthepie.com/answers/are-ethereum-l2-fees-getting-cheaper | growthepie | 2026-12 | O | M-H |
| 33 | Base announced (Feb 2026) it is moving from the OP Stack to its own unified stack (base/base) while staying OP Stack-spec compatible. Base V1 hard fork reported on mainnet 28 May 2026 | https://www.theblock.co/post/390380 | The Block | 2026-02 | S | H (announcement) / M (V1 date via Chainstack) |
| 34 | Avalanche9000/Etna activated 16 Dec 2024. Subnets became "Avalanche L1s" with lower validator costs (no Primary Network staking requirement) | https://www.theblock.co/news/ecosystems/2024-12-16-anticipated-avalanche9000-upgrade-goes-live-reducing-costs-and-making-it-easier-to-launch-avalanche-subnets-331101 | The Block | 2024-12-16 | S | H |
| 35 | RaaS: Conduit and Caldera are the leading managed rollup providers (OP Stack / Arbitrum Orbit). Gelato RaaS supports OP Stack, Orbit, Polygon CDK, and ZK Stack. Chain counts are vendor-reported and inconsistent | https://docs.conduit.xyz/rollups/overview ; https://docs.gelato.cloud/rollup-as-a-service | Conduit; Gelato | undated | S | M (no counts) |
| 36 | Solana Firedancer (full client) launched on mainnet in Dec 2025 (Breakpoint). Stake share in 2026 reported at ~12–17% | https://cryptobriefing.com/jump-firedancer-ends-frankendancer-support/ | Crypto Briefing | 2026 | S | M |
| 37 | Solana Alpenglow phase 1 (Votor) activated on mainnet at epoch 1064, 21 Oct 2026. Target finality ~150 ms vs ~12.8 s, not yet shown as sustained | https://solana.com/upgrades/alpenglow | Solana Foundation | 2026-10 | S | M-H |
| 38 | Celestia and EigenDA: live throughput claims vary (Celestia roughly 1.3–5 MB/s live; EigenDA V2 marketed up to 100 MB/s). EigenDA relies on a committee/restaking trust model | https://blockeden.xyz/blog/2026/02/24/modular-blockchain-wars-data-availability/ | BlockEden (secondary) | 2026-02-24 | S | L |
| 39 | Hyperledger Fabric v3.0 GA (Sep 2024) added BFT ordering (SmartBFT). v2.5 remains LTS. v3.1.x is the current line (v3.1.4, Feb 2026) | https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available | LF Decentralized Trust | 2024-09 | S | H |
| 40 | Fabric 2026 annual report: "v2.5 LTS … v3.x release line now in active production use" | https://lf-decentralized-trust.github.io/governance/project-updates/2026/2026-annual-Hyperledger-Fabric | LFDT governance | 2026 | S | M |
| 41 | Besu (LFDT project) ships on a 26.x calendar versioning line (e.g. 26.10.0 with Amsterdam/Glamsterdam Hoodi config). Repo moved to besu-eth/besu | https://github.com/besu-eth/besu/releases | Besu | 2026 | S | M |
| 42 | DTCC and Digital Asset partnered (Dec 2025) to tokenize DTC-custodied US Treasuries on the Canton Network | https://www.dtcc.com/news/2025/december/17/dtcc-and-digital-asset-partner-to-tokenize-dtc-custodied-us-treasury-securities | DTCC | 2025-12-17 | S | H |
| 43 | Broadridge DLR (repo on Canton) reported ~$350B+ average daily volume. Network-wide volume figures vary by source and are vendor-reported | https://messari.io/report/canton-network-wall-street-s-blockchain | Messari | 2026 | S | M |
| 44 | Filecoin Onchain Cloud announced 18 Nov 2025 (verifiable storage, retrieval, and payments). Mainnet launch planned Jan 2026 and later reported live | https://filecoin.io/blog/introducing-filecoin-onchain-cloud-verifiable-developer-owned-infrastructure | Filecoin Foundation | 2025-11-18 | S | M-H |
| 45 | Arweave: "pay once, store forever" model funded by a storage endowment. The 200-year figure is a model assumption (≥0.5%/yr storage-cost decline), not a guarantee | https://docs.arweave.org/developers/development/overview ; https://ar.io/articles/what-is-arweave/ | Arweave docs; ar.io | undated | S | M |
| 46 | Infura terminated its IPFS service on 15 Aug 2026 (single source, unverified) | https://www.rootdata.com/Projects/detail/Infura?k=MjE0NQ%3D%3D | RootData | 2026 | S | L |
| 47 | Alchemy plans: Free 30M CU/mo at 300 CU/s; PAYG $0.525/M CU at 10,000 CU/s; Enterprise custom | https://www.alchemy.com/docs/reference/pricing-plans | Alchemy | live | O | H |
| 48 | Alchemy CU costs: eth_call 26, eth_blockNumber 10, eth_getLogs 60, eth_getBalance 20, eth_sendRawTransaction 40 | https://www.alchemy.com/docs/reference/compute-unit-costs | Alchemy | live | O | H |
| 49 | Infura: Free 3M credits/day (500/s), Developer 15M/day (4,000/s), Team 75M/day (40,000/s), Custom | https://docs.infura.io/get-started/pricing/ | Infura / Consensys | live | O | H |
| 50 | Infura outage, 11 Nov 2020: unpatched Geth versions split from the chain. MetaMask was affected, and Binance and others paused ETH/ERC-20 withdrawals | https://www.theblock.co/post/84232/ethereum-infrastructure-provider-infura-is-down | The Block | 2020-11-11 | S | H |
| 51 | AWS us-east-1 outage (20 Oct 2025) degraded Infura JSON-RPC (Ethereum, Base, Arbitrum, OP, Linea, etc.) and some Alchemy services | https://status.infura.io/incidents/pwgyw2552rwk ; https://status.alchemy.com/incidents/r2mydjkxq86s | Infura; Alchemy status pages | 2025-10-20 | S | M-H |
| 52 | The Graph hosted service endpoints stopped at 10:00 PT on 12 Jun 2024. Queries now go through The Graph Network | https://thegraph.com/blog/sunsetting-hosted-service/ | The Graph | 2024 | S | H |
| 53 | The Graph Horizon went live in Dec 2025, generalizing the network to multiple data services (Substreams, Amp). Amp milestones targeted for Q4 2026 (status unverified) | https://thegraph.com/blog/horizon-upgrade-live/ | The Graph | 2025-12 | S | M |
| 54 | OZ Contracts 5.x: TransparentUpgradeableProxy deploys its own ProxyAdmin, the admin is immutable, and OZ's "recommendation is now shifting towards UUPS" | https://docs.openzeppelin.com/contracts/5.x/api/proxy | OpenZeppelin | live | O | H |
| 55 | OZ Contracts 5.0 adopted ERC-7201 namespaced storage for upgradeable contracts | https://www.openzeppelin.com/news/introducing-openzeppelin-contracts-5.0 ; https://ercs.ethereum.org/ERCS/erc-7201 | OpenZeppelin; ERCs | 2023-10-05 | S | H |
| 56 | OpenZeppelin Defender: sign-ups closed 30 Jun 2025, final shutdown 1 Jul 2026. Replacements are the open-source, self-hosted OpenZeppelin Monitor and Relayer | https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender | OpenZeppelin | 2025-06-30 | O | H |
| 57 | Forta now centres on Forta Firewall (pre-execution transaction screening). Hypernative and Tenderly are active monitoring and alerting options | https://forta.org/blog/forta-2025-a-breakout-year-for-on-chain-risk-management-infrastructure | Forta | 2025-12 | S | M |
| 58 | EDPB Guidelines 02/2025 on blockchain: v1.1 adopted 8 Apr 2025; v2.0 adopted 7 Jul 2026. "In general, it is not advisable to store personal data on the blockchain" (para 48). Erasure and objection rights "must be complied with by design" (para 102) | https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf | EDPB | 2026-07-07 | O | H |
| 59 | About 24 US states have comprehensive consumer privacy laws (2026 additions: AL, LA, OK, VT) | https://www.multistate.us/insider/2026/10/28/twenty-four-states-now-have-comprehensive-consumer-privacy-laws | MultiState | 2026-10-28 | S | M |
| 60 | GENIUS Act effective date is the earlier of 18 Jan 2027 or 120 days after final regulations. Regulators missed the 18 Jul 2026 rulemaking deadline | https://www.theblock.co/post/408843 ; https://www.law.cornell.edu/uscode/text/12/5913 | The Block; LII | 2026-07 | S | H |
| 61 | SEC Trading & Markets staff statement (13 Apr 2026) on "Covered User Interfaces": no objection to non-custodial front ends for crypto asset securities operating without broker-dealer registration if conditions are met (fixed, non-volume-based fee; no solicitation; disclosures). Non-binding; withdrawn after 5 years absent Commission action | https://www.sec.gov/newsroom/speeches-statements/staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized-prepare-staff-statement-regarding-broker-dealer-registration-certain-user-interfaces-utilized | US SEC | 2026-04-13 | O | H |
| 62 | ADRs originate with Michael Nygard's 2011 "Documenting Architecture Decisions". adr.github.io is the community hub | https://adr.github.io/ | ADR GitHub org | — | S | H |
| 63 | C4 model (Simon Brown): Context, Containers, Components, Code diagrams; notation- and tool-independent | https://c4model.com/ | Simon Brown | — | S | H |
| 64 | STRIDE (Spoofing, Tampering, Repudiation, Information disclosure, DoS, Elevation of privilege) is the threat-categorization method used in the Microsoft SDL and Threat Modeling Tool | https://learn.microsoft.com/azure/security/develop/threat-modeling-tool-threats | Microsoft Learn | — | S | H |

---

## Appendix C. Not verified / could not fetch

- **"1,000+ production systems since 2014"**: company claim, no public evidence found.
- **Bybit primary post-mortems** (Safe's statement on X; the Sygnia and Verichains reports): only press coverage was read. The amount is reported anywhere from $1.4B to $1.5B. Use "about $1.5B (FBI)".
- **Drift "2-of-5 multisig, no timelock"**: single low-quality source (KuCoin flash). Do not publish.
- **Safe{Wallet} naming date**: not established. Only the 2022 Safe rebrand is confirmed.
- **Gelato RaaS 2025–26 status**: no sunset notice found, but no current chain count either. Conduit and Caldera chain counts are vendor or secondary claims and conflict (60+ vs 300+).
- **Superchain / Arbitrum Orbit / ZK Stack chain counts**: sources conflict badly. Not usable.
- **Cosmos SDK current version and status**: not researched (time).
- **ERC-4337 totals**: only via secondary sites citing BundleBear. The BundleBear dashboard was not opened.
- **EIP-7702 current (2026) delegation counts**: none found. Only 2025 figures.
- **EIP-7951 mainnet activation**: inferred from inclusion in Fusaka (activated 3 Dec 2025). The EIP page and Alchemy guide were not opened.
- **L2BEAT/ETHBEAT headline TVS**: the summary page rendered $0 for the total. The ≈$25.5B sum covers the 22 listed rollups only.
- **Alpenglow**: the Solana Foundation page was seen only as a snippet. Observed finality after activation is not established. Do not claim "150 ms finality" as achieved.
- **Infura dollar prices and IPFS shutdown (15 Aug 2026)**: third-party only. Infura's post-split ownership (Consensys/MetaMask split by end of 2026) is unconfirmed.
- **Celestia and EigenDA live throughput and fees**: secondary blogs only, with inconsistent figures. Check the ETHBEAT DA pages before citing numbers.
- **Canton network-wide volume** ($1.5T / $6T / $9T): vendor-reported and inconsistent. Only the DTCC partnership (Dec 2025) is solid.
- **US state privacy law count**: ranges from 20 to 24 by source and date. The IAPP tracker was not opened.
- **GENIUS Act**: no amendment to the effective date found as of mid-2026 sources. Final rules status after Sep 2026 not verified.
- **Infura credit cost table**: the MetaMask docs URL returned 404.
- **wagmi v3 release date and exact viem peer range**: not found on the migration page.
