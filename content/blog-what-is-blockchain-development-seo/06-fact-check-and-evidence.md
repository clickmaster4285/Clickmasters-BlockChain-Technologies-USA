# 06 — Fact-Check and Evidence

**Checked:** 5 December 2026. "Opened" = read with WebFetch on 5 Dec 2026. "Re-used" = verified for `content/blockchain-engineering-seo/06` or `content/blockchain-development-startups-seo/06` on 4–5 Dec 2026 and used here with the same wording and source (link re-checked with curl on 5 Dec 2026: 200, except The Block 403 to automated requests).

## 1. Company claims

| Claim | Verdict |
|---|---|
| Building blockchain systems since 2014 | Approved; used in the partner section and the footer line |
| 1,000+ projects | Approved (partner section) |
| Mutual NDA before first call | **Rejected — not used** |
| Named proprietary method (e.g. STRATA) | **Rejected — not used** |
| Post-launch support from $5,000 a month | **Rejected — not used** |
| Certifications, named clients, guarantees | None used |

The post contains no `[CONFIRM]` notes. Ownership-of-keys advice in the partner checklist is phrased as a buyer question, not as a company promise.

## 2. Claims on the page

| # | Claim (as written) | Source | Date | Status | Conf. |
|---|---|---|---|---|---|
| 1 | NIST: blockchains are "tamper evident and tamper resistant digital ledgers implemented in a distributed fashion" | [NIST IR 8202](https://csrc.nist.gov/pubs/ir/8202/final) | Oct 2018 | Opened | High |
| 2 | "Smart contracts cannot be deleted by default, and interactions with them are irreversible" | [ethereum.org smart contracts](https://ethereum.org/developers/docs/smart-contracts/) | Page updated 25 Feb 2026 | Opened | High |
| 3 | "Ethereum-based smart contracts cannot, by default, access information stored outside the blockchain" | [ethereum.org oracles](https://ethereum.org/developers/docs/oracles/) | Page updated 16 Nov 2026 | Opened | High |
| 4 | Fabric and Besu hosted by LF Decentralized Trust; Fabric 3.0 released September 2024 with a BFT ordering service | [LF Decentralized Trust](https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available) | 16 Sep 2024 | Re-used (engineering 06 #3–4) | High |
| 5 | Pectra live 7 May 2025 with EIP-7702 | [Ethereum Foundation](https://blog.ethereum.org/2025/04/23/pectra-mainnet) | 23 Apr 2025 | Re-used | High |
| 6 | Fusaka live 3 December 2025 | [Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement) | 6 Nov 2025 | Re-used | High |
| 7 | OpenZeppelin closed Defender sign-ups June 2025; shutdown planned 1 July 2026 | [OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender) | 2025 | Re-used (sign-ups closed 30 Jun 2025) | High |
| 8 | Electric Capital: 31,869 active Ethereum developers, 17,708 Solana, 11,036 Bitcoin (period to Sep 2025); 16,000+ new Ethereum developers Jan–Sep 2025; Solana Foundation representative said data may be outdated | [Cointelegraph](https://cointelegraph.com/news/ethereum-attracted-16k-new-developers-9-months) | 17 Oct 2025 | Opened | Med–High (secondary report of Electric Capital data) |
| 9 | CertiK H1 2026: $1.316B lost, 344 incidents; wallet compromise $444.5M; phishing $366.3M; code vulnerabilities $151.6M, 204 incidents | [CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report) | 6 Jul 2026 | Re-used | High |
| 10 | Chainalysis: >$3.4B stolen in 2025, ~44% Bybit | [The Block](https://www.theblock.co/news/regulation/2025-12-18-crypto-hack-2025-chainalysis-382477) | 18 Dec 2025 | Re-used | Med–High |
| 11 | OWASP Smart Contract Top 10: 2026 — SC01 access control, SC02 business logic, SC10 proxy & upgradeability (also SC03 oracle manipulation, SC04 flash-loan, SC08 reentrancy in the diagram) | [scs.owasp.org/sctop10](https://scs.owasp.org/sctop10/) | 2026 edition (press releases dated Feb 2026) | Opened | High |
| 12 | Most DeFi audits $25K–$100K; re-audit $5K–$20K; Rust/Solana +25–40% | [Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026) | upd 13 Nov 2026 | Re-used | Med (vendor market reference) |
| 13 | Languages: Solidity/Vyper (EVM), Rust (Solana), Go (Cosmos SDK, Fabric chaincode) | Site pages (smart contract, cosmos, enterprise) and official docs | — | Internal + common knowledge | High |
| 14 | Tool names in the stack table (Foundry, Hardhat, Slither, WalletConnect, ERC-4337, EIP-7702, viem, wagmi, Chainlink, Pyth, Alchemy, Infura, QuickNode, Sepolia) | Site pages (`smart-contract-development`, `web3-mobile-app-development`, `blockchain-qa-testing-strategy`, `blockchain-oracle-integration`) | 5 Dec 2026 | Internal | High |
| 15 | All prices and timelines | Site pages, see file 05 §4 | 5 Dec 2026 | Internal | — |

## 3. Considered and not used

- Coursera/Glassdoor $136,000 median blockchain developer pay; BLS 15% software developer growth (career intent; would invite job-seeker traffic).
- PixelPlex/Grand View market-size forecasts (forecasts; not needed).
- ScienceSoft "$50,000–$2,000,000+" (vendor's own range; ours are scoped).
- Avalanche "27% of developers" survey stat (secondary, undated).
- OWASP 2026 dataset size (122 incidents, ~$905.4M) — reported only by a blog summary; not opened at source.
- Cost-guide case study ("34%") and "95% coverage" rule (unsourced, file 05 §5).

## 4. Evidence appendix (opened 5 Dec 2026)

- https://csrc.nist.gov/pubs/ir/8202/final
- https://ethereum.org/developers/docs/smart-contracts/
- https://ethereum.org/developers/docs/oracles/
- https://cointelegraph.com/news/ethereum-attracted-16k-new-developers-9-months
- https://scs.owasp.org/sctop10/ (and https://owasp.org/www-project-smart-contract-top-10/, which still shows the 2025 list)
- Competitor pages listed in file 02
