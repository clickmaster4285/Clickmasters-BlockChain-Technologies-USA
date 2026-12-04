# 06 — Fact-Check and Evidence

**Checked:** 4 December 2026. "Fetched" means the page was loaded and read (HTTP 200). "API" means GitHub REST API or npm registry data. "Snippet" means only a search excerpt was seen. Every external URL cited on the page returned 200 to `curl` on 4 December 2026 (27 of 27).

## 1. Claims on the live page

| # | Live claim | Verdict | Evidence |
|---|---|---|---|
| 1 | "95%+ line coverage is the industry standard minimum" | **False as stated.** No standard sets a figure. Trail of Bits: unit-test coverage "had no effect on the number or severity of security flaws"; "even test suites that achieve 100% code coverage can miss critical vulnerabilities". OpenZeppelin's guidance asks for well-tested code and coverage that "never goes down", with no number | [secure-contracts.com](https://secure-contracts.com/program-analysis/index.html) (fetched); [Trail of Bits 2025](https://blog.trailofbits.com/2025/09/18/use-mutation-testing-to-find-the-bugs-your-tests-dont-catch/) (fetched) |
| 2 | `--fuzz-runs 10000` "for thorough coverage" | Misleading. Run count is a budget, not coverage. Foundry defaults: fuzz runs 256; invariant runs 256, depth 500; `fail_on_revert` true for fuzz, false for invariant | [Foundry config reference](https://getfoundry.sh/config/reference/testing) (fetched) |
| 3 | Fork test pinned to block 19,000,000 | Practice correct. Foundry: "Always use `--fork-block-number` for reproducible tests." The example's truncated address is unusable | [Foundry fork testing](https://getfoundry.sh/forge/tests/fork-testing) (fetched) |
| 4 | Testnet soak 1–2 weeks catches interest rounding | Plausible practice; rounding errors are better targeted by invariant and fuzz tests (Balancer v2) | [Trail of Bits on Balancer](https://blog.trailofbits.com/2025/11/07/balancer-hack-analysis-and-guidance-for-the-defi-ecosystem/) (fetched) |
| 5 | "OpenZeppelin Defender" integration | **Outdated.** Sign-ups closed 30 June 2025; shut down 1 July 2026; Monitor and Relayer open-sourced | [OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) (fetched) |
| 6 | "Tenderly Web3 Actions" monitoring pseudo-config | Not rendered; Tenderly Forks deprecated 31 March 2025 in favor of Virtual TestNets | [Tenderly changelog](https://tenderly.co/blog/changelog/forks-deprecation-scheduled) (fetched) |
| 7 | Template timeline and "Quick estimate" | Generic template values; replaced | — |
| 8 | Entry internal links | Three URLs that do not exist on the site | Sitemap list (521 paths) |

## 2. Claims on the new page

| Claim | Verdict | Source |
|---|---|---|
| CertiK H1 2026: $1.32B lost in 344 incidents; code vulnerabilities $151.6M across 204 incidents, the most frequent cause | Verified ($1,315,676,432; $151,591,472) | [CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report) (fetched) |
| TRM H1 2026: 207 hacks, $972M; 125 smart contract exploits; infrastructure ~76% of value | Verified | [TRM Labs](https://www.trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) (fetched) |
| Only 20% of protocols in Halborn's 2025 top-100 hacks were audited | Verified. Other studies measure differently (CoinGecko: audited protocols 88.44% of dollars stolen since Jan 2025; an H1 2026 preprint: 67.6% of hacks outside audit scope), so the page cites Halborn's figure with its scope | [Halborn](https://www.halborn.com/reports/top-100-defi-hacks-2025) (fetched) |
| Euler, March 2023, ~$197M; donate function without health check | Verified amount and cause; "the change had been audited" removed (not on the cited page) | [BlockSec](https://blocksec.com/blog/euler-finance-incident-the-largest-hack-of-2023) (fetched) |
| Penpie, September 2024, ~$27M, reentrancy in `_harvestBatchMarketRewards` | Verified | [Halborn](https://www.halborn.com/blog/post/explained-the-penpie-hack-september-2024) (fetched) |
| Cetus, May 2025, ~$223M; wrong mask in an overflow check; audits did not catch it | Verified (OtterSec and MoveBit did not find it; Zellic's scope excluded the library) | [Dedaub](https://dedaub.com/blog/the-cetus-amm-200m-hack-how-a-flawed-overflow-check-led-to-catastrophic-loss/), [BlockSec](https://blocksec.com/blog/cetus-incident-one-unchecked-shift-drains-223m-largest) (fetched) |
| Resupply, June 2025, ~$9.8M; 1 wei of collateral after an exchange-rate manipulation | Verified against Halborn ($9.8M; 1 wei). Corrected from $9.6M and "10M reUSD" | [Halborn](https://www.halborn.com/blog/post/explained-the-resupply-hack-june-2025) (fetched) |
| Balancer v2, November 2025, "more than $100M", rounding direction, bug present for years | Verified (Trail of Bits). Figures conflict: Check Point $128M; Balancer's own post-mortem reportedly ~$94.8M (blocked, 403). Page uses "more than $100M" | [Trail of Bits](https://blog.trailofbits.com/2025/11/07/balancer-hack-analysis-and-guidance-for-the-defi-ecosystem/) (fetched) |
| Truebit, January 2026, ~$26M, old contract | Verified ($26.4M) | [Halborn January 2026](https://www.halborn.com/blog/post/month-in-review-top-defi-hacks-of-january-2026) (fetched) |
| Secret Network / Axelar, June 2026, ~$4.7M, checks commented out | Verified ($4.67M) | [Halborn June 2026](https://www.halborn.com/blog/post/month-in-review-top-defi-hacks-of-june-2026) (fetched) |
| A surviving mutant led Trail of Bits to a high-severity issue (Arkis, TOB-ARK-10) | Verified | [Trail of Bits 2025](https://blog.trailofbits.com/2025/09/18/use-mutation-testing-to-find-the-bugs-your-tests-dont-catch/) (fetched) |
| mewt for Rust and other languages (April 2026) | Verified | [Trail of Bits 2026](https://blog.trailofbits.com/2026/04/01/mutation-testing-for-the-agentic-era/) (fetched; not linked on page) |
| Foundry defaults 256 / 256 / 500 | Verified | Foundry config reference (fetched) |
| Chimera runs one property set under Foundry, Echidna, Medusa, Halmos | Verified (snippet + repo API) | [Recon-Fuzz/chimera](https://github.com/Recon-Fuzz/chimera) |
| Sepolia default app testnet; Hoodi for validators; Holesky retired 2025 | Verified. The EF's March 2025 post gave Sepolia an expected end of life of 30 September 2026, but ethereum.org still recommends it with no end date | [ethereum.org networks](https://ethereum.org/developers/docs/networks/) (fetched); [EF Hoodi post](https://blog.ethereum.org/2025/03/18/hoodi-holesky) (fetched) |
| Glamsterdam live on Sepolia since 6 October 2026; raises code size limit (EIP-7954, 24 KiB → 64 KiB) and reprices state creation (EIP-8037); mainnet unscheduled | Verified | [ethereum.org Glamsterdam](https://ethereum.org/roadmap/glamsterdam/) (fetched) |
| EIP-7702 breaks `tx.origin == msg.sender` assumptions | Verified | [EIP-7702](https://eips.ethereum.org/EIPS/eip-7702) (fetched) |
| Fusaka 3 December 2025; EIP-7825 per-transaction cap 16,777,216 gas | Verified | [Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement) (fetched) |
| wagmi mock connector can force connection, signing and chain-switch errors | Verified | [wagmi](https://wagmi.sh/core/api/connectors/mock) (fetched) |
| viem test client (anvil/hardhat/ganache modes; mine, impersonate) | Verified | [viem](https://viem.sh/docs/clients/test) (fetched; not linked) |
| Synpress v4, Playwright-first | Verified (npm 4.1.2, January 2026) | npm (API) |
| bankrun deprecated, "use LiteSVM instead" | Verified | [solana-bankrun](https://github.com/kevinheavey/solana-bankrun) (fetched) |
| LiteSVM, Mollusk, Trident current | Verified (LiteSVM npm 1.6.3, 1 Dec 2026; Mollusk in Solana docs; Trident 0.12.0) | npm, GitHub API, solana.com (snippet) |
| Rust/Solana audits +25–40% | Verified (vendor reference) | [Sherlock](https://www.sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026) (fetched) |
| Most DeFi audits $25,000–$100,000; re-audit $5,000–$20,000 | Verified (vendor reference); matches the DeFi and startups pages | Sherlock (fetched) |
| Immunefi critical payouts: median $20,000, mean $114,355 | Verified | [Immunefi](https://immunefi.com/blog/research/nearly-every-long-running-bug-bounty-program-on-immunefi-has-found-a-critical-bug/) (fetched) |
| EVMbench: best agents detected up to 45.6%; re-evaluation on 22 real incidents: no end-to-end exploit; "cannot replace human judgment" | Verified from the arXiv abstract. The OpenAI page gives 71.0% exploit score for its best agent; the detect figure was not visible in the page text, so the page cites arXiv for numbers | [arXiv 2603.10795](https://arxiv.org/abs/2603.10795) (fetched); [OpenAI](https://openai.com/index/introducing-evmbench/) (fetched) |
| QASource three-person QA team $12,000–$15,000 a month | Verified on the page the URL now serves (generic QA) | [QASource](https://qasource.com/blockchain-testing-services) (fetched) |
| Hardhat 3 stable since 3.7.0 (28 May 2026); latest 3.24.0 | Verified; Hardhat 2 end of life the earlier of Hegota or 1 June 2027. Not stated on the page beyond naming Hardhat 3 | GitHub release (fetched); npm (API); [Hardhat](https://hardhat.org/docs/reference/hardhat-2-end-of-life) (fetched) |
| Tool versions: Foundry v1.10.1; Echidna v2.4.0; Medusa v1.5.1; Slither 0.11.6; Aderyn v0.6.8; Kontrol v1.0.255; Certora Prover open source (Feb 2025) | Verified; not stated on the page (versions change) | GitHub releases and API |
| Halmos | Last release v0.3.3 (31 July 2025). Named as an option for symbolic checks, not presented as the default | GitHub API |

## 3. Company claims (`[CONFIRM]`)

| Claim | Status |
|---|---|
| Building blockchain systems since 2014; 1,000+ projects | Unverified company positioning |
| Mutual NDA before the first call | Unverified policy |
| PROVE method name, stages and durations | New; company to approve |
| Prices: review $4,000–$10,000; sprint $12,000–$35,000; release QA setup $8,000–$20,000; retainer from $6,000 a month | New; company to approve. Reasoning: sprint sits below the cheapest DeFi audits ($25,000+) and around 2–6 engineer-weeks; retainer comparable to one QA engineer plus campaign compute |

## 4. Claims deliberately left out

- Zoth (March 2025, ~$8.4M): a deployer-key compromise, not a code bug.
- Drift and Kelp DAO (April 2026): operational, mentioned only as losses testing would not prevent.
- Code4rena: wound down in May 2026; not presented as an option.
- "Balancer shut down in March 2026": single low-quality source.
- A "$400K AI agent bounty": single dev.to post.
- Cyfrin/Secureum testing guidance, SMTChecker status, Olympix: not researched; not mentioned.
- No numeric coverage target attributed to OpenZeppelin or anyone else.

## 5. Evidence appendix

| Claim | Value | Source | Status |
|---|---|---|---|
| Foundry latest | v1.10.1, 26 Nov 2026 | https://github.com/foundry-rs/foundry/releases | Fetched + API |
| Foundry v1.0 | February 2025 | https://www.paradigm.xyz/2025/02/announcing-foundry-v1-0 | Snippet |
| Fuzz / invariant defaults | 256; 256 runs × 500 depth | https://getfoundry.sh/config/reference/testing | Fetched |
| Fork pinning | "Always use --fork-block-number" | https://getfoundry.sh/forge/tests/fork-testing | Fetched |
| createSelectFork overloads | url; url+block; url+txHash | https://getfoundry.sh/reference/cheatcodes/create-select-fork | Fetched |
| Hardhat 3 stable | 3.7.0, 28 May 2026 | https://github.com/NomicFoundation/hardhat/releases/tag/hardhat%403.7.0 | Fetched |
| Hardhat 2 end of life | Earlier of Hegota or 1 Jun 2027 | https://hardhat.org/docs/reference/hardhat-2-end-of-life | Fetched |
| Echidna | v2.4.0, 4 Nov 2026 | https://github.com/crytic/echidna/releases | Fetched |
| Medusa | v1.5.1, 11 Mar 2026; v1 Feb 2025 | https://github.com/crytic/medusa/releases | Fetched |
| Halmos | v0.3.3, 31 Jul 2025 | https://github.com/a16z/halmos/releases | API |
| Certora Prover | Open source Feb 2025, GPL-3.0 | https://github.com/Certora/CertoraProver | API |
| Kontrol | v1.0.255, Jun 2026 | https://github.com/runtimeverification/kontrol | API |
| Slither | 0.11.6, 28 Jul 2026 | https://github.com/crytic/slither/releases | Fetched |
| Aderyn | v0.6.8, 22 Jan 2026 | https://github.com/Cyfrin/aderyn | API |
| slither-mutate | Native since Slither 0.10.2 | Trail of Bits 2025 post | Fetched |
| Gambit | MIT, last commit May 2025 | https://github.com/Certora/gambit | Fetched |
| vertigo-rs | Foundry support | https://github.com/RareSkills/vertigo-rs | Fetched |
| Tenderly Forks | Deprecated 31 Mar 2025 | https://tenderly.co/blog/changelog/forks-deprecation-scheduled | Fetched |
| Defender | Shut down 1 Jul 2026 | OpenZeppelin news | Fetched |
| Hoodi | Mar 2025; end of life 30 Sep 2028 | https://blog.ethereum.org/2025/03/18/hoodi-holesky | Fetched |
| Holesky | Retired Sep 2025 | https://blog.ethereum.org/2025/09/01/holesky-shutdown-announcement | Fetched |
| Synpress | 4.1.2, Jan 2026 | npm | API |
| Trident | 0.12.0, Nov 2025 | https://github.com/Ackee-Blockchain/trident | API |
| Code4rena | Wind-down announced 13 May 2026 | The Block | Snippet |
| Cantina competitions | Pools from tens of thousands to >$2M | https://cantina.xyz/solutions/competitions | Snippet |
| Zealynx | $6,000 per auditor-week | https://www.zealynx.io/blogs/audit-pricing-2026 | Snippet |
| Chainalysis 2025 | >$3.4B stolen | https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/ | Snippet |
| Pectra | 7 May 2025 | https://blog.ethereum.org/2025/04/23/pectra-mainnet | Snippet |
