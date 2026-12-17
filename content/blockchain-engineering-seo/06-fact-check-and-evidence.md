# 06 — Fact-Check and Evidence

**Checked:** 5 December 2026. "Opened" means the page was read with WebFetch on 5 December 2026. "Re-used" means the claim was verified on 4 December 2026 for `content/blockchain-development-startups-seo/06-fact-check-and-evidence.md` and is used here with the same wording and source. "Snippet" means seen only in search results.

There is no existing page, so §1 of the usual format (live claims) is replaced by the site's existing claims this page repeats.

## 1. Site claims repeated on this page

| # | Claim | Where it comes from | Verdict |
|---|---|---|---|
| 1 | Building blockchain systems since 2022; 1,000+ projects | Style guide §1; used across the site | Approved positioning, not independently verified; **[CONFIRM]** |
| 2 | Mutual NDA before the first call | Style guide §1 | Company policy; **[CONFIRM]** |
| 3 | Code, repositories and admin keys owned by the client; no keys held after handover | Startups and architecture pages; services hub FAQ "Who owns the code" | Company policy, consistent across pages |
| 4 | "We do not audit our own code for launch" | Startups page | Company policy, consistent |
| 5 | Post-launch support from $5,000 a month | /process; startups ([CONFIRM] there) | **[CONFIRM]** |
| 6 | STRATA method name | New on this page; phases identical to /process | **[CONFIRM]** name |

## 2. Claims on the new page

| # | Claim (as written) | Source | Date | Conf. |
|---|---|---|---|---|
| 1 | Survey: characteristics of blockchain-based systems raise new challenges across the lifecycle and require "an extensive improvement of conventional software engineering" | [arXiv 2105.01881](https://arxiv.org/abs/2105.01881), Fahmideh et al., "Engineering Blockchain Based Software Systems: Foundations, Survey, and Future Directions" (v1 5 May 2021, v2 10 Apr 2023) | Opened | High |
| 2 | TimelockController "gives time for users of the controlled contract to exit before a potentially dangerous maintenance operation is applied" | [OpenZeppelin docs](https://docs.openzeppelin.com/contracts/5.x/api/governance) | Re-used | High |
| 3 | LF Decentralized Trust launched 16 Sep 2024; Hyperledger projects became LF Decentralized Trust projects; Hyperledger Besu renamed Besu | [Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members) | Opened (press release dated 16 Sep 2024) | High |
| 4 | Hyperledger Fabric 3.0 released September 2024 with a BFT ordering service based on SmartBFT | [LF Decentralized Trust](https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available) (16 Sep 2024); GitHub release notes 17 Sep 2024 (snippet) | Opened | High |
| 5 | H1 2026: $1.316B lost, 344 incidents; wallet compromise $444.5M; phishing $366.3M; code vulnerabilities $151.6M, 204 incidents | [CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report) | Re-used (2026-07-06) | High |
| 6 | >$3.4B stolen in 2025; Bybit ~44% | [The Block on Chainalysis](https://www.theblock.co/news/regulation/2025-12-18-crypto-hack-2025-chainalysis-382477) | Re-used (2025-12-18) | Med–High (secondary) |
| 7 | Simple token audit $5K–$20K; most DeFi $25K–$100K; re-audit $5K–$20K; Rust/Solana +25–40% | [Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026) | Re-used (upd. 2026-11-13) | Med (vendor market reference) |
| 8 | 93.9% of bug bounty programs running 5+ years paid a critical | [Immunefi](https://immunefi.com/blog/research/nearly-every-long-running-bug-bounty-program-on-immunefi-has-found-a-critical-bug/) | Re-used (2026-04-20) | High |
| 9 | Pectra live 7 May 2025 with EIP-7702 | [Ethereum Foundation](https://blog.ethereum.org/2025/04/23/pectra-mainnet) | Re-used | High |
| 10 | Fusaka live on mainnet 3 December 2025 | [Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement); [The Block](https://www.theblock.co/news/ecosystems/2025-12-03-fusaka-rollout-ethereum-twice-year-hard-fork-schedule-381285) (activation slot 13,164,544, 21:49 UTC) | Search results; EF announcement title and The Block report agree | High |
| 11 | Glamsterdam on Sepolia since 6 Oct 2026; mainnet date not set (as of Dec 2026) | [ethereum.org roadmap](https://ethereum.org/roadmap/glamsterdam/) ("Mainnet date not yet set"; Hoodi fork scheduled 15 Dec 2026; page updated 16 Oct 2026, site updated 3 Dec 2026) | Opened | High; **re-verify monthly** (an undated Forklog item reports a postponement to 2027) |
| 12 | Holesky shut down; Sepolia for applications; Hoodi for validators | [Ethereum Foundation](https://blog.ethereum.org/2025/09/01/holesky-shutdown-announcement) | Opened. Post (1 Sep 2025) ties shutdown to two weeks after Fusaka finalized on Holesky (Fusaka activated on Holesky 1 Oct 2025 per The Block), so mid-October 2025. The diagram labels Sep 2025 as "shutdown announced" | High |
| 13 | Defender sign-ups closed 30 Jun 2025; shutdown planned 1 Jul 2026 | [OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) | Re-used | High |
| 14 | Six-track descriptions (Cosmos SDK + CometBFT + IBC; WalletConnect/embedded wallets; Solidity, Vyper, Rust, Go; Fabric/Besu; Chainlink and Pyth) | Child pages' own copy (`data/content-pages/*.json`) | 5 Dec 2026 | Internal |
| 15 | Timelines: PoC 3–6 wk; MVP 2–4 mo; production 4–9 mo; enterprise/consortium 6–12+ mo; public appchain 6+ mo | /services/blockchain-development-services; /process; cosmos page | 5 Dec 2026 | Internal; planning ranges, not quotes |
| 16 | Six phases with lengths 1–3 wk / 2–8 wk / 3–6 wk / 2–6 mo / 3–10 wk / ongoing | /process hub table | 5 Dec 2026 | Internal, identical |

## 3. Company prices used (all internal, see file 05 §3)

| Figure | Source page |
|---|---|
| Architecture review $5K–$15K; sprint $8K–$20K; full design $25K–$60K | /process/blockchain-architecture-design |
| Single contract $10K–$40K incl. review | /services/blockchain-development-startups (smart contract cost guide rows) |
| Wallet connection $17K–$40K; iOS + Android app $60K–$140K | /services/web3-mobile-app-development |
| Testnet MVP $40K–$90K | /services/blockchain-development-startups |
| Enterprise pilot $100K–$200K | /cost/enterprise-blockchain-cost (H2) |
| Testing sprint $12K–$35K, 2–5 weeks | /services/blockchain-qa-testing-strategy |
| Post-launch support from $5K/month | /process ([CONFIRM]) |

## 4. Claims considered and not used

- ScienceSoft's market-size forecast ($20.16B in 2024 to $393.42B by 2032): a forecast, and not needed.
- Clutch "average project $10,000–$49,999" (snippet only).
- Coursera/Glassdoor blockchain engineer salary ($152,000 median total pay): career intent; would invite job-seeker traffic.
- Nethermind figures (400+ audits; Fusaka EIPs): about a competitor; not needed.
- Hashnode's distinction ("building a blockchain is engineering, building on one is development"): a blog post, not authoritative; the page states its own usage instead.
- Glamsterdam features (ePBS EIP-7732, BALs EIP-7928): accurate per ethereum.org but too detailed for a pillar.
- A named or anonymized case study with KPIs (style guide §7): no verified project; site case studies are illustrative (`nav-config.ts` note). Linked as illustrative only.

## 5. Evidence appendix (URLs opened 5 Dec 2026)

- https://arxiv.org/abs/2105.01881
- https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members
- https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available
- https://ethereum.org/roadmap/glamsterdam/
- https://blog.ethereum.org/2025/09/01/holesky-shutdown-announcement
- https://www.scnsoft.com/blockchain/development/services; https://www.toptal.com/services/blockchain-development; https://serokell.io/blockchain-development; https://www.nethermind.io/blockchain-core-engineering; https://clutch.co/developers/blockchain/service-guide; https://www.coursera.org/articles/blockchain-engineer (competitor/SERP research)
