# Batch 00 findings (about, blogs hub, 13 blog articles)

Pages audited: 15 of 15. Average score 80.0. Strong: AML red flags 89, wallet testing 86, build-an-app 85, RWA provider 85, Ledger/Trezor 85. Weakest: blogs hub 65, about 67.

## Section-level observations

**Blog articles (13).** These are well above the site average: specific, dated, sourced, with tables, code, FAQs and "current to <date>" stamps. Strengths: they say when blockchain is the wrong tool, label illustrative code, give explicit disclaimers, and cover retired tools correctly (Truffle, Goerli, Hosted Graph, OZ escrow). Pattern problems:
- Every article ends with the same boilerplate: "Clickmasters has built blockchain systems since 2022 and delivered more than 1,000 projects. Depending on the project, our teams cover:" followed by a service list. It appears nearly verbatim on cost-factors, vs-traditional, build-an-app, choose-the-right-blockchain and transforming-industries. The claim matches owner facts, but the block is template filler.
- The "Keep reading" block on all 13 posts shows the same three posts (Patient Consent, How to Choose a Dev Company, Admin Keys/Multisig). Related-article linking is not topical.
- Author is always "Clickmasters Blockchain Team" with no named person or credentials. Weak E-E-A-T for the compliance, security and regulatory posts.
- Date stamps make many figures time-bound (5, 11, 12 Dec 2026). A large number of Dec 2026 and future-dated external statistics could not be verified (see below).
- Exact-match anchors that point to loosely related pages, e.g. "custom blockchain development services" and "custom blockchain networks" both link to /services/cosmos-sdk-appchain-development; "blockchain integration solutions" links to /process/blockchain-oracle-integration.

**Hub /blogs.** Useful intro and "Read by goal" path, but 55% of its phrases are shared with /resources/blockchain-guides and the 18 cards are a flat list.

**About.** Thin on verifiable facts. See issue 1 below.

## Critical and high-impact issues

1. **/about** (unsupported company claim). Quote: "Most of our clients are in the United States, in finance, real estate and enterprise operations." Client mix/count was not supplied by the owner; the same sentence is repeated in the FAQ. Also "One project lead from discovery to support" and the stat tile "Code and keys owned by the client 100%" are stated as universal. Fix: reword as a market focus ("we focus on US companies") and present process commitments as defaults in the proposal, not facts.
2. **/about** (unsupported company claim). "Team extension: Our engineers join your sprints" resembles the uncorroborated dedicated-developer model; "Book a Free Strategy Call" implies a free consultation (repeated on /blogs: "Book a free strategy call ... no commitment"). Fix: match to the corroborated models (fixed-scope builds, dedicated teams, advisory retainers) and drop "free" unless the owner confirms.
3. **/blogs/how-to-choose-a-blockchain-development-company** (outdated). "L2BEAT's stages framework" while /blogs/how-to-choose-the-right-blockchain says "ETHBEAT (formerly L2BEAT)". Web search: L2BEAT rebranded to ETHBEAT on 4 Nov 2026 (l2beat.com redirects). Fix: rename and update the link.
4. **/blogs/how-to-build-a-blockchain-application** (outdated). Contract uses `pragma solidity ^0.8.24;` and the page says "the contract and tests below compile and pass" as of 5 Dec 2026; Solidity 0.9.0 shipped 8 Dec 2026 and ^0.8.24 will not compile on it. Also "Hardhat 3, released in August 2025" (that was the beta; web search shows stable came later, around 3.7/3.8). The CB Insights stat is cited to Fortune 2014. Fix: state the compiler version tested, add a 0.9.0 note, correct Hardhat 3 wording, refresh the failure stat.
5. **/blogs/blockchain-development-cost-factors** (unverifiable statistic, circular sourcing). Most prices ("$8,000-$20,000 architecture sprint", "$500-$5,000 a month node hosting", audit ranges) are cited to Clickmasters' own cost guides. The three sample budgets are arithmetically correct but only sum those ranges. Dated third-party items such as "Clutch ... updated 21 September 2026" and "CertiK ... $1.32 billion across 344 incidents" could not be verified. Fix: keep the "indicative ranges, not quotes" label, add the basis for the ranges (project types, dates), and verify external figures at publish time.
6. **/blogs/how-blockchain-is-transforming-industries** (unverifiable statistics). RWA.xyz "$14.31 billion ... 123 assets", Circle "$73.9 billion USDC ... 30 September 2026", "GIA agreed on 29 May 2026 to take a 30% stake" in Tracr, RealT quote from 20 Mar 2026, Kinexys "$4 trillion". Cited and dated, which is good, but cannot be independently confirmed here; spot-check before the next refresh.
7. **/blogs/how-to-choose-the-right-blockchain** (unverifiable). "Alpenglow ... live since 21 October 2026", Base moved to its own stack, "Corda Enterprise 4.14 includes a Solana notary", CLARITY Act cloture failed 15 Sep 2026, Electric Capital developer counts. Same recommendation: spot-check.
8. **/blogs/crypto-wallet-security-testing-checklist** (missing info). No EIP-7702 delegation/authorization testing (live since 7 May 2025) in the smart-account section, a major current wallet attack vector. Fix: add a short section.
9. **/blogs/integrate-ledger-trezor-web3-app** (missing info). dApp path ignores Reown AppKit (Web3Modal successor). SDK versions/dates unverifiable. Strength: it discloses that code was not run on devices.
10. **/blogs/blockchain-vs-traditional-software-development** (outdated-ish). "Electric Capital counted about 23,613 monthly active crypto developers in November 2024" on a Dec 2026 page; gas-limit and DefiLlama share snapshots unverifiable.
11. **/blogs/how-to-choose-a-blockchain-development-company** (weak trust, editorial). It tells buyers "Project counts and logos are easy to claim and hard to check" and to demand deployed contracts, references and sample architecture docs, while the site publishes no verifiable client evidence. Fix: link to a sample redacted architecture document or state plainly that case studies are illustrative.
12. **/blogs/enterprise-blockchain-proof-of-concept** (thin on specifics). Evasive answers on duration and cost, no sources or examples, success-criteria thresholds are placeholders. It is accurate but generic; add duration/cost ranges and a worked example.
13. **/blogs/how-to-scope-a-defi-protocol-mvp** and **/blogs/nft-marketplace-architecture** (missing info). DeFi page omits Aave v4 (live Mar 2026) and defers time/cost; NFT page is EVM/Seaport-only with no 2026 market context or costs.

## Cannibalization and merge candidates

| Pages | Shared intent | Evidence | Call |
|---|---|---|---|
| /blogs/how-to-choose-a-blockchain-development-company vs /howto/how-to-choose-blockchain-development-company | "how to choose a blockchain development company" | The cost-factors post links to the /howto/ URL with the same anchor text; both are on-site | High. Merge candidate (needs evidence): compare the /howto/ page, keep the stronger one, or differentiate (checklist vs how-to) |
| /blogs/blockchain-development-cost-factors vs /cost/blockchain-development-cost (+ estimator) | "blockchain development cost" | Post says "For price ranges by project type, see our blockchain development cost guide" and uses that guide's numbers | High. Keep both only if the blog stays about pricing models/running costs and the cost page owns ranges |
| /blogs vs /resources/blockchain-guides | guides hub | 55.5% shared 5-grams, closest page 48.2% | Medium. Differentiate or merge candidate (needs evidence) |
| /blogs/how-blockchain-is-transforming-industries vs /listicles/best-blockchain-use-cases-enterprise and /comparison/blockchain-use-cases-proven-roi | blockchain use cases across industries | Blog links to both as deeper dives | Medium |
| /blogs/how-to-choose-the-right-blockchain vs /comparison/ethereum-vs-solana, /comparison/layer1-vs-layer2-blockchain, /technologies | which blockchain | Profile table repeats comparison topics | Medium |
| /blogs/how-to-scope-a-defi-protocol-mvp vs /howto/how-to-build-defi-protocol-step-by-step | building a DeFi protocol | Different angle (scoping vs build steps) | Medium-low |
| /about vs /services/why-choose-clickmasters and /services/clickmasters-difference | why us / trust | 18.4% phrase overlap | Low |

## Pages to improve rather than remove

All 15 should be kept. Priority improvements: /about (fix claims), /blogs/how-to-choose-a-blockchain-development-company (ETHBEAT name, evidence tension, cannibalization), /blogs/how-to-build-a-blockchain-application (Solidity 0.9.0 note), /blogs (differentiate from guides hub), /blogs/enterprise-blockchain-proof-of-concept (add specifics), cost-factors (source ranges). Strong pages to leave as they are: /blogs/crypto-aml-red-flags, /blogs/crypto-wallet-security-testing-checklist (add EIP-7702), /blogs/how-to-evaluate-rwa-tokenization-platform-provider, /blogs/integrate-ledger-trezor-web3-app.

## Verification notes

Web searches used: 2 (L2BEAT to ETHBEAT rebrand confirmed 4 Nov 2026; Hardhat 3 was released as beta then went stable later). All other judgements are reviewer knowledge; Dec 2026 and later figures flagged UNVERIFIABLE were not checked.
