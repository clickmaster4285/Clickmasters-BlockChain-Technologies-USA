# 06 — Fact-Check and Evidence

**Checked:** 4 December 2026. "Fetched" means the figure was found in the text of the cited page by a direct fetch on this date.

## 1. Live page claims

| Claim | Verdict | Action |
|---|---|---|
| "Practical technical knowledge developed from production blockchain architecture and implementation experience" | Unverifiable, generic | Removed |
| "Security considerations are built into every process" | Unsupported as written | Replaced by a phase-by-phase security table |
| "Each guide explains … cost considerations" | False for several legacy guides | Removed |
| Card excerpt "$6 billion to smart contract exploits since 2020" (audit, DeFi cards) | Undated, unsourced; the rewritten audit page dropped it | Audit card now shows the rewritten page's description; DeFi guide still carries it (legacy, see 10 §7) |
| Card excerpt "$4.5 billion in exchange hacks trace almost entirely to key management" | Unsourced; direction supported by 2025–2026 data | Left on the legacy guide; flagged |

## 2. New page claims

| # | Claim | Verdict | Source |
|---|---|---|---|
| 1 | CertiK H1 2026: $1.32B lost across 344 incidents | Verified ($1,315,676,432) | [CertiK](https://www.certik.com/skynet-report/certik-hack3d-h1-2026-report) (fetched) |
| 2 | Code vulnerabilities: 204 incidents, about $152M | Verified ($151,591,472; "highest incident count") | CertiK (fetched) |
| 3 | Wallet compromise: 33 incidents, about $445M | Verified ("over $444 million across 33 incidents"; $444,531,691) | CertiK (fetched) |
| 4 | "A growing share of exploited contracts were more than a year old" | Verified ("A growing proportion of these targeted contracts are more than one year old") | CertiK (fetched) |
| 5 | TRM: about 76% of H1 2026 losses from infrastructure compromise, mainly keys and seed phrases | Verified ("about 76% of losses despite being only about 15% of incidents") | [TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion) (fetched) |
| 6 | Chainalysis 2025: more than $3.4B stolen, about $1.5B in Bybit | Verified ("over $3.4 billion in theft from January through early December 2025 … Bybit alone accounting for $1.5 billion") | [Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/) (fetched). The Block copy returned 403 to curl and was replaced |
| 7 | Bybit was "an operational compromise rather than a contract bug" | Supported: CertiK 2025 classes Bybit under supply chain ($1.45B across 2 incidents) | [CertiK 2025](https://certik.com/blog/hack3d-the-web3-security-report-2025) (research agent) |
| 8 | Sherlock: most DeFi audits $25,000–$100,000; re-audit $5,000–$20,000 per pass; almost every protocol needs at least one remediation review | Verified (all three phrases) | [Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026) (fetched) |
| 9 | Rust and Solana audits cost about 25–40% more | Verified ("25 to 40 percent premium") | Sherlock (fetched) |
| 10 | TekRevol split: discovery and architecture 8–12%, smart contracts 20–25%, QA 12–15%, audit and fixes 8–15% | Verified in the page's table. Its prose says "development 35% to 45%", which groups contracts with backend/frontend; the page quotes the table | [TekRevol](https://www.tekrevol.com/blogs/blockchain-app-development-cost/) (fetched) |
| 11 | OpenZeppelin Defender shut down 1 July 2026; monitor and relayer open-sourced | Verified (QA package, 4 Dec 2026) | [OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) |
| 12 | Glamsterdam on Sepolia since October 2026; changes contract size limit and state-creation gas | Verified (QA package; EIP-7954, EIP-8037) | [ethereum.org](https://ethereum.org/roadmap/glamsterdam/) |
| 13 | "Published lifecycles range from four steps to more than ten" | Supported by file 02 (4, 5, 7, 8 and 11 phases among ranking pages) | File 02 |
| 14 | Phase durations and project timelines | Consistent with `/service/blockchain-development-services` (stage table) and the architecture, testing and startups pages | Site |
| 15 | Architecture $8K–$20K / $25K–$60K; testing sprint $12K–$35K; support from $5K/month | Same figures as the architecture, QA and startups pages, all `[CONFIRM]` there | Site; `[CONFIRM]` |

## 3. `[CONFIRM]` items

1. "Building blockchain systems since 2014".
2. "Mutual NDA before the first call".
3. Phase prices table (architecture sprint, full architecture, testing sprint, support).
4. FAQ 10 support price ("from $5,000 a month").

## 4. Considered and left out

| Item | Reason |
|---|---|
| Clutch hourly rates and CMARIX role rates | Search snippets only; not verified on page |
| SoluLab audit-duration tiers | Conflict with Sherlock's market reference; not needed |
| arXiv 2105.05460 "no recognized lifecycle" | The paper is a review of blockchain governance, not lifecycles; not cited |
| TekRevol project-size budgets ($30k–$1M+) | Belong on the cost guide, not this hub |
| Kelp DAO and Drift amounts | Covered on the QA page; not needed here |
