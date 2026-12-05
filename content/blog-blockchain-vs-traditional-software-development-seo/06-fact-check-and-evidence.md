# 06 — Fact Check and Evidence

**Checked:** 5 December 2026. Clickmasters timelines and prices from live cost pages (file 05 §4).

## 1. Company claims

Approved only: "since 2014", "1,000+ projects". No NDA, support-retainer or client-result claims.

## 2. External claims on the page

| # | Claim | Source | Date | Confidence |
|---|---|---|---|---|
| 1 | Contracts "are immutable by design, which prevents any updates to the business logic once the contract is deployed" | [ethereum.org, upgrading](https://ethereum.org/developers/docs/smart-contracts/upgrading/) | Edited 21 Oct 2025 | High |
| 2 | Transparent proxies keep upgrade/admin logic in the proxy; UUPS in the implementation, cheaper to deploy, removable | [OpenZeppelin 5.x proxy docs](https://docs.openzeppelin.com/contracts/5.x/api/proxy) | Current | High |
| 3 | EIP-1967 standard storage slot for the logic address | [EIP-1967](https://eips.ethereum.org/EIPS/eip-1967) | Final, 2019 | High |
| 4 | Diamonds: modular, upgradable; motivation includes the 24 KB limit | [EIP-2535](https://eips.ethereum.org/EIPS/eip-2535) | Final, 2020 | High |
| 5 | Nomad ≈ $190M, Aug 2022, upgrade marked 0x00 as trusted root | [Nomad RCA](https://medium.com/nomad-xyz-blog/nomad-bridge-hack-root-cause-analysis-875ad2e5aacd); Coinbase analysis (>$186M) | 1–2 Aug 2022 | Medium–High |
| 6 | OWASP SC Top 10 2026 includes "Proxy & Upgradeability Vulnerabilities" (SC10) | [OWASP](https://scs.owasp.org/sctop10/) | ~Feb 2026 | High (list) |
| 7 | Parity library self-destruct froze ≈ 513,774 ETH, Nov 2017 | [Parity postmortem](https://medium.com/paritytech/a-postmortem-on-the-parity-multi-sig-library-self-destruct-63daca3a4cf7) (ETH figure from consistent secondary sources) | 6 Nov 2017 | Medium–High |
| 8 | The DAO drained of >3.6M ETH; hard fork July 2016 | [ethereum.org history](https://ethereum.org/history/) | 2016 | High |
| 9 | Euler ≈ $197M, 13 Mar 2023; recoverable funds returned | [The Block](https://www.theblock.co/post/224705/euler-hacker-returns-funds) | Mar–Apr 2023 | High |
| 10 | Ronin: 5 of 9 validator keys; 173,600 ETH + 25.5M USDC | [Ronin blog](https://roninchain.com/blog/posts/back-to-building-ronin-security-breach-6513cc78a5edc1001b03c364) (quote via search text; direct fetch 404) | Mar 2022 | High |
| 11 | Chainalysis: >$3.4B stolen Jan–early Dec 2025; Bybit $1.5B | [Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/) | 18 Dec 2025 | High |
| 12 | CertiK H1 2026: 344 incidents; code vulnerabilities 204 incidents/$151.6M; wallet compromise $444.5M; phishing $366.3M | [CertiK H1 2026](https://www.certik.com/blog/certik-hack3d-h1-2026-report) | 6 Jul 2026 | High |
| 13 | Echidna is an Ethereum smart contract fuzzer | [GitHub](https://github.com/crytic/echidna) | Current | High |
| 14 | Invariant testing quote | [Foundry docs](https://getfoundry.sh/forge/invariant-testing) | Current | High |
| 15 | Certora Prover verifies smart contracts | [Certora docs](https://docs.certora.com/en/latest/) | Current | High |
| 16 | Zou et al.: 20 interviews + 232-developer survey; "no effective way to guarantee the security of smart contract code" | [IEEE TSE](https://ieeexplore.ieee.org/document/8847638) | 2019 online / 2021 print | High |
| 17 | EDPB Guidelines 02/2025 v2.0 adopted 7 Jul 2026; para 48 and 50 quotes | [EDPB PDF](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) | 7 Jul 2026 | High |
| 18 | Ethereum 12 s slots; ≈15 min finality | [ethereum.org PoS](https://ethereum.org/developers/docs/consensus-mechanisms/pos/), [single-slot finality](https://ethereum.org/roadmap/single-slot-finality/) | Current | High |
| 19 | Visa: up to 83,000 transaction messages per second | [Visa](https://corporate.visa.com/en/sites/visa-perspectives/security-trust/inside-visa-global-commerce-engine.html) | 29 Oct 2025 | High |
| 20 | EIP-170: 24,576-byte contract code limit | [EIP-170](https://eips.ethereum.org/EIPS/eip-170) | 2016 | High |
| 21 | Block gas limit ≈ 60M on 5 Dec 2026 | [gaslimit.pics](https://gaslimit.pics/) (59,999,943) | 5 Dec 2026 | High |
| 22 | Gas definition quote | [ethereum.org gas](https://ethereum.org/developers/docs/gas/) | Edited 23 Nov 2026 | High |
| 23 | DefiLlama: Solidity ≈ 89% of DeFi TVL, Rust ≈ 8% | [DefiLlama languages](https://defillama.com/languages) (API, 4 Dec 2026: 89.05% / 7.90%) | 4 Dec 2026 | High |
| 24 | Electric Capital: ≈23,613 monthly active crypto developers, under 0.1% of developers | [Blockworks](https://blockworks.co/news/electric-capital-report-solana-developers) (0.0875% of 27M) | Dec 2024 | Medium (secondary) |

## 3. Checked and not used

- Solana slot time (now ~200 ms), transaction size (1,232 / 4,096 bytes) and compute limits: solana.com returned HTTP 429; only search-snippet text; language versions disagree.
- Ethereum gas limit above 60M or Glamsterdam 200M target: not live.
- TRM Labs 2025 total (~$2.7B): different scope; Chainalysis used.
- SWC Registry: unmaintained since 2020; OWASP cited instead.
- DAO attack day (17 Jun 2016): not confirmed on a primary page; month only.
