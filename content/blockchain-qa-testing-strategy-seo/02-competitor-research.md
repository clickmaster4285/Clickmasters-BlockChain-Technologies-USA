# 02 — Competitor Research

**Researched:** 4 December 2026. Eight target queries plus nine supporting searches; 17 pages fetched (5 failed, listed in §5). The search tool is not a live Google results page, so the lists show what the index returned, not exact positions. No People Also Ask boxes were visible; the questions in §6 come from FAQ blocks on ranking pages and question-style results. Word counts are estimates.

## 1. What ranks, by query

| Query | What appears (deduplicated) | Dominant type |
|---|---|---|
| blockchain testing services | G2 (Blocsys), UK G-Cloud (GetSwarms), TestingXperts, ScienceSoft contact page, TestFort, Webisoft, ThinkSys, DeviQA, Cigniti (dead), QAwerk, Canarys, BugRaptors, QASource (dead), ImpactQA, a1qa, Appsierra, TestMatick | Generalist QA-agency service pages |
| blockchain QA testing | TestRail blog (2018), Medium, dev.to, ACCELQ, QASource blogs, arXiv, QATestLab, TestDevLab, Softeq, QA Madness, Rootstrap, TestFort, a1qa blog | Dated blog explainers |
| smart contract testing services | ethereum.org "Testing smart contracts" | Docs; Google reads this as informational |
| blockchain testing strategy | InfoQ, arXiv, LogRocket, PMC paper, Apriorit, Nagarro, Guru99, DevOps.com, Testlio, Abstracta, TestFort, ThinkSys | Old explainers and papers; no strong commercial page |
| smart contract fuzz testing | arXiv (ItyFuzz, sFuzz, IR-Fuzz, a 2024 fuzzer benchmark, SAEFUZZ 2026) | Academic |
| dapp testing | arXiv, Fiveable, ethereum.org testnet tutorial, MetaMask test-dapp, Aztec and Hedera docs, DZone, Rootstock tutorial | Docs and tutorials; no agency pages |
| web3 QA testing company | DeviQA, QATestLab, ThinkSys, Protofire, Fiverr, QA Wolf, Contra, Clutch (WeQA), QA Madness, BugRaptors | Agency pages plus freelancer gigs |
| invariant testing smart contracts | arXiv (InvSol, InvCon+, SmartOracle), Trail of Bits "The call for invariant-driven development" (Feb 2025) | Academic plus one practitioner post |

**Takeaway:** commercial queries go to generalist QA agencies whose pages say little about fuzzing, invariants or forks. Technical queries go to docs and papers. Only Protofire joins method and offer, and it leaves fuzzing, invariants and monitoring out of scope. Two former competitors (Cigniti, QASource) now redirect to generic pages while still indexed, and "blockchain QA testing" is topped by a 2018 post.

## 2. Pages analyzed

| # | Page | Words | Type | Covers | Lacks | Stated facts | Freshness |
|---|---|---|---|---|---|---|---|
| 1 | [Protofire QA](https://protofire.io/services/qa-testing/) | ~3,000 | Web3 agency service | Forks pinned to a block, Sepolia runs, mocked wallet in CI (wagmi mock, EIP-1193 stub), real-wallet runs (Synpress, Safe), wallet matrix from analytics, ERC-1271/6492, EIP-6963, screen-vs-chain checks, release report, DORA and MAS TRM, "when not a fit", 7 FAQs | Fuzzing, invariants, formal verification, monitoring (explicitly out of scope); no price | Proposal in 1 business day; 60+ networks, 95+ protocols; Clutch 4.8; since 2016 | Reviewed Nov 2026 |
| 2 | [ThinkSys](https://thinksys.com/services/software-testing/blockchain-testing/) | ~2,300 | QA agency service | Mainnet forks, bridges, wallet and signing flows, CI gates, "release readiness and evidence packs", engagement options, 8 FAQs | Fuzzing, invariants, formal verification, named E2E tools | 2-week pilot; 400+ experts company-wide; anonymous cases | © 2026 |
| 3 | [DeviQA](https://www.deviqa.com/industries/web3-application-testing-services/) | ~2,000 | QA agency service | Forked mainnets, exploit simulation; tools Hardhat, Foundry/Anvil, Slither, Echidna, Playwright, Appium, k6; named cases (Ctrl Wallet 1,200+ tests; ~600 E2E wallet tests in 40 min; RPC load across ~20 chains); 11 FAQs | Fuzzing method, invariants, formal verification; generic FAQs; inconsistent numbers | 300+ engineers; free PoC; blockchain since 2019 | 2025–2026 surveys cited |
| 4 | [a1qa](https://www.a1qa.com/services/blockchain-app-testing/) | ~2,200 | QA agency service | Functional, security, performance, integration, compliance, node and consensus, wallets; 10+ FAQs | Invariants, forks, formal verification, chains; dated tools (Truffle, Embark, Manticore) | One case: 2,500+ test cases, 300 defects | No date |
| 5 | [QAwerk](https://qawerk.com/services/blockchain-testing/) | ~1,300 | QA agency service | Functional, API, security, performance, pentest; tools Selenium, JMeter, Truffle, Ganache, Caliper; 6 FAQs | Fuzzing, invariants, forks, chains | 30+ QA engineers; "Get Quote" calculator | © 2026 |
| 6 | [TestFort](https://testfort.com/blockchain-testing) | ~1,100 | QA agency service | Testing types, app types, security approach | Fuzzing, invariants, forks, FAQ; copy reused from an IoT page | 250+ environments | © 2026 |
| 7 | [QASource](https://qasource.com/blockchain-testing-services) | n/a | Redirects to a generic QA-teams page | — | All blockchain content | 3-person QA team ~$12,000–$15,000/month (generic) | — |
| 8 | [Cigniti](https://www.cigniti.com/blockchain-application-testing/) | n/a | 301 to a generic Coforge page | — | — | — | — |
| 9 | [ethereum.org testing](https://ethereum.org/en/developers/docs/smart-contracts/testing/) | ~2,500 | Docs | Unit, integration, property-based, local chain, testnet; testing vs formal verification; testing vs audits and bounties; tools (Foundry, Hardhat, Wake, Ape, Slither, Aderyn, Echidna, Scribble, Mythril) | Fork depth, E2E, mutation testing, QA process, CI, cost | — | Edited 9 Nov 2026 |
| 10 | [Foundry invariant testing](https://getfoundry.sh/forge/invariant-testing) | ~1,200 | Tool docs | Handlers, ghost variables, run config, advanced campaigns (v1.7.0), multi-contract invariants | Business framing, effort, limits | — | Undated |
| 11 | [Trail of Bits invariant-driven development](https://blog.trailofbits.com/2025/02/12/the-call-for-invariant-driven-development/) | ~1,800 | Practitioner blog | Function vs system invariants, documentation tables, invariants for auditor onboarding, monitoring per invariant; Medusa, Echidna, Foundry, Halmos, Certora | Price, frontend, QA process | Related offer: [invariant development as a service](https://blog.trailofbits.com/2023/10/05/introducing-invariant-development-as-a-service/) (2023, no price) | Feb 2025 |
| 12 | [QuillAudits fuzzing and FV](https://www.quillaudits.com/services/formal-verification-and-fuzzing) | ~1,300 | Audit-firm service | 6-phase fuzz and FV process; Echidna, Medusa, Foundry, Chimera; 6 FAQs | E2E, testnet, frontend, price | 1,500+ projects; $3B TVL secured | Undated |
| 13 | [TestRail blog](https://www.testrail.com/blog/testing-blockchain-apps/) | ~1,000 | Vendor blog | General test types | Everything current | — | Oct 2018 |
| 14 | [Frugal Testing outsourcing guide](https://www.frugaltesting.com/blog/how-to-outsource-blockchain-testing-security-cost-and-launch-readiness-guide) | ~3,000 | Blog | In-house vs outsourced table, FAQ | Dollar figures | "1–2 weeks for focused validation" | May 2026 |

Also seen, not fetched: Cyfrin fuzz and invariant posts (429), Consensys Diligence Fuzzing (now diligence.security, 403), TestMu AI (formerly LambdaTest) explainer. BrowserStack has no blockchain page.

## 3. Scores (editorial rubric, /100)

| # | Page | Score |
|---|---|---|
| 1 | Protofire QA | 84 |
| 2 | ethereum.org testing | 75 (intent penalty: informational) |
| 3 | ThinkSys | 74 |
| 4 | DeviQA | 71 |
| 5 | Trail of Bits post | 68 (informational) |
| 6 | a1qa | 66 |
| 7 | QuillAudits | 64 |
| 8 | QAwerk | 60 |
| 9 | Foundry docs | 58 (docs) |
| 10 | Frugal Testing | 55 |
| 11 | TestFort | 52 |
| 12 | TestRail blog | 38 |
| 13 | QASource (generic now) | 30 |
| 14 | Cigniti (redirected) | n/a |

| Criterion (max) | Protofire | ethereum.org |
|---|---|---|
| Intent (20) | 17 | 13 |
| Keyword/on-page (15) | 13 | 13 |
| Depth (15) | 12 | 13 |
| E-E-A-T (15) | 13 | 14 |
| Structure/AEO (10) | 9 | 8 |
| Internal links (10) | 8 | 9 |
| Technical (5) | 3 | 4 |
| Conversion (5) | 4 | 0 |
| Freshness (5) | 5 | 5 |
| **Total** | **84** | **79 → 75 after intent penalty** |

Schema could not be verified for any page (the fetch tool returns rendered text); visible FAQ blocks exist on Protofire, ThinkSys, DeviQA, a1qa, QAwerk, QuillAudits and Frugal Testing.

## 4. Content gaps

1. **A priced QA engagement.** No agency publishes a blockchain QA price.
2. **An invariant-first strategy sold as a service.** Trail of Bits argues for it, Foundry documents it, QuillAudits sells fuzzing; nobody combines invariant design, fuzz campaigns, CI regression and dApp end-to-end testing.
3. **Mutation testing as a test-quality measure.** No competitor mentions it.
4. **When formal verification fits.** No decision rule anywhere.
5. **Frontend and wallet end-to-end depth.** Only Protofire.
6. **Fork-test hygiene.** Pinned blocks, RPC limits, flakiness, archive cost; only Protofire mentions pinning.
7. **Testnet rehearsal.** Keeper and oracle timing, upgrade rehearsals; not covered.
8. **Monitoring as continued testing.** Only Trail of Bits; Protofire excludes it.
9. **Test evidence for auditors.** ThinkSys "evidence packs" is the closest, and generic.
10. **AI-assisted testing with limits.** Only generic mentions.
11. **Upgrade and migration testing.** Storage-layout checks and upgrade rehearsals; barely covered.
12. **Non-EVM coverage.** Solana, Move and Cairo testing tools absent everywhere.
13. **Gas budgets as test assertions.** Passing mention on ethereum.org only.
14. **Testing vs audit vs bug bounty in buyer terms.** Touched by DeviQA and Protofire FAQs; none ties it to budget and order.

## 5. Published prices and timelines

| Source | Figure | Notes |
|---|---|---|
| [QASource](https://qasource.com/blockchain-testing-services) | 3-person dedicated QA team ~$12,000–$15,000/month | Generic QA, not blockchain |
| [UK G-Cloud 15, GetSwarms](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud-15/services/184078564814630) | Test engineer £600 (UK) / £400 (offshore); senior £850 / £550; lead £1,000 / £650 | Day rates (unit implied) |
| [UK G-Cloud, TestingXperts](https://www.applytosupply.digitalmarketplace.service.gov.uk/g-cloud/services/319513680025604) | Test engineer £400 / £120; senior £455 / £135; lead £535 / £160 | Day rates (unit implied) |
| [Clutch blockchain packages](https://clutch.co/developers/blockchain/packages) | Code review from $3,000/month; dev plus security testing from $5,000; $2,499/month with "limited unit testing only"; $16,500/month including a QA engineer | None QA-only |
| ThinkSys | 2-week pilot | No price |
| Frugal Testing | 1–2 weeks for focused validation | No price |
| Protofire | Proposal within 1 business day; "fixed per phase" | No price |

Not found: published testing or fuzzing prices from Trail of Bits, Cyfrin, QuillAudits, OpenZeppelin, a1qa, DeviQA, TestFort or ThinkSys.

Could not fetch: ScienceSoft blockchain testing (404; page appears removed), TestingXperts (403), Diligence Fuzzing (403), Cyfrin blog (429), Cigniti (redirect), QASource (redirect).

## 6. Keyword and question notes

**Related terms:** smart contract testing; blockchain application testing; dApp testing; web3 QA; fuzz testing; stateful vs stateless fuzzing; invariant testing; property-based testing; handler pattern; ghost variables; mainnet fork testing; testnet (Sepolia); local chain (Anvil); end-to-end testing; wallet testing; Synpress; Playwright; release readiness; regression suite; CI gates; static analysis (Slither, Aderyn); symbolic execution (Halmos); formal verification (Certora); mutation testing (Gambit); Echidna; Medusa; Chimera; smart contract audit vs testing; bug bounty; invariant monitoring.

**Buyer questions seen on ranking pages:**
- What do blockchain testing services include?
- How do you test smart contracts before deployment?
- What is the difference between blockchain testing and a smart contract audit?
- How long does blockchain testing take?
- What is the difference between stateful and stateless fuzzing?
- What is invariant testing?
- How is fuzz testing different from formal verification?
- Which wallets should a release be tested with?
- What does a passing test suite not tell us?
- Our repo has no tests and the developer left. Where do we start?
- Can you test on testnets or mainnet forks?
- How much does blockchain testing cost? (no page answers with numbers)

## 7. Implications for the new page

Commercial intent with technical credibility: an invariant-first method that also covers forks, testnets and wallet end-to-end tests; mutation score as a quality measure; a decision rule for formal verification; Solana and other non-EVM tools; an auditor evidence pack; and published price tiers. Target the gaps Protofire leaves (fuzzing, invariants, monitoring, price) and the generalist agencies' lack of method.
