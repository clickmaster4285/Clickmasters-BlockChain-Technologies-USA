# Partner pages: SERP competitor review (15 Dec 2026)

Method: WebSearch (standard), one or two buyer queries per partner, then WebFetch on one non-vendor page where the fetch succeeded. Search volumes are **unavailable**: no keyword tool was connected (Ubersuggest needs re-authorisation), so none are quoted. Result types: V = vendor's own site/docs, C = comparison/aggregator blog, A = agency/service page, F = forum/audit-contest finding, N = news.

## Cross-cutting findings
- The SERPs for these partner names belong to **the vendors themselves plus comparison or aggregator blogs** (spark.money, chainscorelabs, rfp.wiki, G2, dev.to). In every query a competitor vendor writes "X vs Y" (QuickNode, Alchemy and Fireblocks all publish their own comparisons). Generic agency "partner" pages did not rank for any query.
- What ranks is **decision content**: cost drivers, when to use and when not to, limitations, checklists, migration steps. Most of it is thinly sourced, and the gaps lists below show where an honest page can do better.
- Content that ranks and is reused across sites is **vendor-neutral**: it names the alternatives (Infura/QuickNode, Dynamic/Web3Auth, BitGo/Copper, Solady, fuzzing). A partner page that never mentions an alternative will look like boilerplate.

## How other dev agencies present partners
- **HackBG** (https://hack.bg/): a client claim ("Chainlink ... and 80+ other projects trust us with their code"), a named testimonial from a Chainlink Labs VP, a logo strip, a dedicated "Chainlink Integrations" service page and **five Chainlink case studies**. It claims **no program tier or badge**. Its proof is work samples.
- **Eiger/Equilibrium** is the "first accredited systems integrator for Fireblocks". The claim is backed by Fireblocks' own blog (https://www.fireblocks.com/blog/eiger-becomes-first-accredited-systems-integrator-for-fireblocks) and a roundtable post (https://equilibrium.co/writing/roundtable-discussion-regarding-the-fireblocks-si-partnership). Tier claims appear **only when the vendor publishes them**.
- **Systango** (https://systango.com/services/web3-and-blockchain-development) lists "Fireblocks development" as an integration capability, not a partnership.
- Fireblocks runs formal partner tiers (consultant/SI and technology partners: https://www.fireblocks.com/partners/services). An agency should not imply a tier unless it is listed there.
- **Takeaway:** describe what we build with each partner (integration scope, a case study, a code-level checklist). Claim a program tier or endorsement only if the vendor lists us. Per memory, the partnerships are confirmed but unsourced vendor statistics are still not allowed.

## 1. Trail of Bits (audits)
Query: "Trail of Bits smart contract audit cost process"
| # | Result | Type |
|---|---|---|
| 1 | eco.com support article on audit process/cost/tools | C |
| 2 | spark.money audit cost compared by firm and scope (https://www.spark.money/tools/crypto-smart-contract-audit-cost-comparison) | C |
| 3 | getastra top blockchain auditing companies | C (listicle) |
| 4 | sherlock.xyz "Smart Contract Audit Cost" (https://sherlock.xyz/post/smart-contract-audit-cost) | V (competing auditor) |
| 5 | hacken.io audit companies compared 2026, quillaudits, pixelplex | V/A |

- Trail of Bits publishes **no price list**. Aggregators quote about $25k per engineer-week and $80k–$200k+ per engagement. The figures conflict with each other, so we should not repeat them as facts.
- **Fetched: Sherlock.** H2s: what an audit covers, auditing models (fixed-team vs dynamically sourced), collaborative audits vs contests, cost breakdown, budgeting. Its scenario table runs from under $20k (simple staking) to $100k+ (DeFi with mid-audit changes). It also suggests a quote-comparison table: reviewed commit, reviewer-days, fix-review rounds, scope-change triggers, follow-up phases. FAQ: how early to book, collaborative vs contest, duration, is one audit enough, what happens after. Gaps: no named-firm data, no typical fix-review rounds, no explanation of how to prepare the code.
- **Our gap:** audit-readiness work an agency does before a Trail of Bits engagement (frozen commit, specs, invariants, fuzz harness, a threat model matching ToB's methodology), what we handle during the fix-review round, and when a contest or a smaller firm is the better fit.

## 2. Certora (formal verification)
Query: "Certora formal verification when to use vs audit" and "Certora Prover pricing CVL learning curve"
- Top results: certora.com white paper and /audits and /pricing (V), **Trail of Bits "Why fuzzing over formal verification"** (https://blog.trailofbits.com/2024/03/22/why-fuzzing-over-formal-verification/), dev.to decision-framework posts (C, the fetch returned 404), Avalanche integrations page (V), arXiv paper, chainscorelabs FV budgeting guides (C).
- Facts: the Prover is free to use with metered or enterprise plans, and Certora open-sourced the Prover in 2025 (https://certora.com/blog/certora-goes-open-source). Specs are written in CVL. One practitioner estimates "2–4 weeks to productive", which is opinion only.
- **Fetched: ToB blog.** Heading outline: proving the absence of bugs / finding bugs (DAI invariant, Compound V3 Comet) / is FV doomed? / writing good invariants. Its table: two bugs first found with Certora were reproduced by the Echidna fuzzer in minutes. FV limitations it lists: code rewriting, hand-written summaries, bounded loops, solver timeouts on nonlinear maths, expertise cost. Its criteria: use FV only after invariant-driven development and extensive fuzzing.
- **Our gap:** an honest "when Certora is worth it" checklist (high TVL, invariant-heavy maths, code that changes often so rules are re-run), what fuzzing alone covers, our invariant → fuzz → CVL workflow, and what a Certora report does *not* prove (spec gaps, summarised calls).

## 3. Cooley LLP (legal counsel)
Query: "Cooley blockchain lawyers token launch" and "best crypto law firms token launch how to choose"
- Top results are mostly **Cooley's own pages** (https://www.cooley.com/services/industry/blockchain-technology-tokenization, 2024 "Token Launch Roadmap" event), then 2017–19 news (Tezos defence, SAFT white paper, https://www.cooley.com/news/insight/2017/2017-10-24-saft-project-whitepaper).
- The generic query returns listicles (coingape, blockchainreporter, blocksurvey, clutch), Mondaq guides, magna.so token-launch prep (https://magna.so/blog-posts/token-launch-legal-and-ops-prep-guide-recommended-service-providers) and the Hackernoon "choosing blockchain counsel" piece. The mirror.xyz "Vetting Web3 Attorneys" fetch returned 403.
- Buyer questions: is my token a security, utility or something else, and does SEC/CFTC oversight apply? What about an opinion letter? How do airdrop and LP mechanics affect the analysis? Which entity and jurisdiction? What about the custody model and payment flow? Red flags: guaranteed licences, "one-stop" claims.
- **Our gap:** the **division of labour** between engineering and counsel: what we hand to lawyers (token mechanics spec, vesting/lockup contracts, admin-key inventory, upgrade powers) and which design choices change the legal analysis. State plainly that we give no legal advice. No unsourced claims about Cooley's track record beyond its own pages.

## 4. AWS (Hyperledger Fabric, CloudHSM, KMS)
Query: "Hyperledger Fabric on AWS after Amazon Managed Blockchain"
- Top results are all AWS: AMB Fabric guides, old 2019–2021 blog posts, the discontinued Blockchain Templates, and the **end-of-support notice** (https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html).
- **Fetched (V, essential):** "AMB will stop accepting new customers on **October 29, 2026**... access ends **September 29, 2027**." Fabric options: another managed Fabric network, **self-managed Fabric on EC2/EKS**, or an AWS database. The 8 migration stages are discovery, architecture and identity strategy, destination build, dry run, quiesced extraction (including private data), replay preserving attribution, validation and cutover, decommission. State and identities are **rebuilt, not copied**. For EVM access, AWS names Alchemy, QuickNode and Kaleido as third-party providers.
- **Our gap (strong):** most ranking content is outdated AMB tutorials. A current page should cover the AMB-to-self-managed Fabric (EKS) migration, the CA/MSP identity strategy, using CloudHSM/KMS for Fabric CA and signing keys (check PKCS#11 support), and cost/ops trade-offs. **The existing page must not present AMB as a new-build option.**

## 5. Alchemy (RPC)
Query: "Alchemy vs Infura vs QuickNode"
| # | Result | Type |
|---|---|---|
| 1 | dev.to "Web3 API providers compared" (https://dev.to/cryptomedia/web3-api-providers-compared-alchemy-vs-infura-vs-quicknode-13d4) | C |
| 2 | QuickNode "Infura vs Alchemy vs QuickNode 2026" (https://www.quicknode.com/blog/deep-dive-comparison-infura-alchemy-quicknode) | V (competitor) |
| 3 | G2 alchemy-vs-quicknode / alchemy-vs-infura | C (reviews) |
| 4 | Alchemy "best Ethereum RPC providers", "alchemy vs quicknode" | V |
- **Fetched: dev.to.** H2s cover market position, Infura enterprise, QuickNode performance, pricing and scalability, DX, enterprise trends. Table columns: request volume, chains, free tier, paid entry, enterprise price, differentiator. FAQ angles: best for DeFi, best for regulated firms, are the tiers comparable (no, CU vs credits vs requests), do teams use more than one provider (yes). Gaps: unsourced numbers, stale pricing, no methodology.
- Points from QuickNode's page that we should verify before reuse: billing units differ (Alchemy compute units, QuickNode credits, Infura daily quota that resets 00:00 UTC). Log-heavy and trace-heavy workloads price differently.
- **Our gap:** an architecture view instead of a price table: CU budgeting for our workload types, multi-provider failover (viem fallback transport), rate-limit and 429 handling, archive/trace needs, webhooks vs polling, and when to self-host (AWS Node Runners).

## 6. Magic and Privy (embedded wallets)
Query: "Magic vs Privy embedded wallet comparison"
- Results: spark.money embedded-wallet comparison (C), devrels comparison (C), QuickNode builders-guide compare pages (V-hosted), startupik "Magic vs WalletConnect vs Privy" (C), Fireblocks "compare embedded wallet infrastructure/recovery" reports (V), web3aiblog Privy/Web3Auth/Turnkey/Para (C), The Defiant WaaS 2026 (N).
- **Fetched: devrels comparison** (https://devrels-dk9.pages.dev/articles/privy-dynamic-magic-crossmint-comparison). Table columns: positioning, key management, pricing model, chains, ownership/regulatory. Key-management summary: Privy uses TEE plus sharding; Magic offers managed, self-hosted or hybrid sharding. Quick picks: Privy for consumer scale, Magic for enterprise and sharding control. FAQ: largest scale, longest-running (Magic, 2018), gasless, EU posture. Gaps: no pricing, no recovery comparison, no comparison of custody models.
- **Ownership changes rank highly and buyers care about them.** Sources report Stripe acquired Privy and Payward (Kraken) acquired Magic's wallet business. **Verify against primary press releases before stating.**
- **Our gap:** recovery and export flows, key-custody model and its regulatory implications, MAU vs signature pricing at scale, vendor lock-in and migration (exporting keys), pairing with account abstraction (ERC-4337/7702) and an external-wallet connector.

## 7. Fireblocks (MPC custody)
Query: "Fireblocks integration for crypto exchange" and "Fireblocks vs Copper vs BitGo"
- The integration query is dominated by **Fireblocks' own pages** (exchange buyer's guides, Network Link, /use-case/exchanges, customer stories) plus news items (CoinDesk on Coinbase Intl and Crypto.com, Finance Magnates on Bitstamp).
- The comparison query returns Fireblocks "compare-*" reports (V), spark.money custody comparison (C), coinsdo competitors (C, fetch 404), rfp.wiki (C), Silence Labs "MPC custody landscape" (C), CB Insights.
- **Fetched: rfp.wiki Fireblocks vs Copper** (https://www.rfp.wiki/crypto/custody-security/institutional-custody-services/fireblocks/copper). Outline: scores, pricing, TCO, roughly 30 capability criteria (key management, policy governance, qualified custody, insurance, settlement connectivity, uptime), vendor health, FAQ. Weaknesses it lists for Fireblocks: sales-quoted enterprise and Off Exchange fees, steep policy-setup learning curve, uneven docs for niche chains, overbuilt for light use, qualified custody (Trust) as a separate product. Its FAQ cites Essentials at $999/mo and custom plans from $36k/yr. **That is third-party data; verify before use.**
- **Our gap:** the integration work itself: vault/account structure per user vs omnibus, deposit-address generation, webhook reliability and idempotency, Policy Engine (TAP) design, API co-signer setup, Travel Rule hooks, reconciliation with the exchange ledger, and testnet/sandbox limits.

## 8. Chainlink (oracles)
Query: "Chainlink price feed best practices stale price check"
- Results: Cyfrin "Chainlink Oracle Security Considerations" (Medium, which returned 403; dev.to mirror fetched: https://dev.to/0xsaff/chainlink-oracle-security-considerations-4o2c), Robinhood Chain and Sui oracle docs, Ackee blog (404), Pyth best practices, **CodeHawks/Code4rena audit findings** (F, several), ChainScore guide, docs.chain.link Data Streams best practices (V), spark.money heartbeat glossary.
- **Fetched: Cyfrin/0xsaff.** 13 checks: stale `updatedAt` vs per-feed heartbeat, L2 sequencer uptime feed, no global heartbeat, prefer tight deviation feeds, VRF confirmations above reorg depth, call `decimals()`, verify feed addresses, oracle front-running, try/catch around reverts with a replaceable feed, depeg of bridged assets (WBTC/BTC), min/max answer bounds, freezing inputs after a VRF request, VRF re-request abuse. Gaps: no sequencer code sample, no fallback-oracle design.
- The audit-contest findings that rank show buyers search for this as a **bug class**.
- **Our gap:** a consumer-contract checklist with a code snippet, a fallback/circuit-breaker design, Data Feeds vs Data Streams vs CCIP selection, and a monitoring runbook.

## 9. OpenZeppelin (contract libraries)
Query: "OpenZeppelin contracts v5 vs Solady"
- Results: rya-sge ERC-20 library comparison (C, https://rya-sge.github.io/access-denied/2026/02/13/erc20-library-comparison-openzeppelin-solady-solarity), OZ v5 release notes, changelog, backwards-compatibility docs and forum threads (V/F), Medium "upgrading v4 to v5 is unsafe" (C). No head-to-head comparison page dominates the SERP.
- **Fetched: rya-sge.** Outline: architecture, features, gas, security and validation, SafeERC20 vs SafeTransferLib, extensibility and hooks, ecosystem, selection criteria. Trade-off table: OZ has strict checks, ERC-6093 errors, many audits, readable code and the `_update` hook. Solady is assembly-heavy, skips some zero-address/overflow checks, is cheaper (about 66% deployment saving in one benchmark), has Permit2 on by default, and its hooks differ (overriding `_transfer` does not affect `transfer`). Gaps: no same-version benchmark, audit coverage not mapped to versions.
- **Key pitfall that ranks:** v5 uses ERC-7201 namespaced storage, so **upgrading a v4 proxy to v5 in place is unsafe**.
- **Our gap:** when we pick OZ vs Solady (upgradeable/regulated vs gas-critical hot paths), mixing both, v4→v5 migration, and the OZ Upgrades plugin plus storage-layout checks in CI.

## Buyer questions for FAQs (from the SERPs)
1. How much does a Trail of Bits audit cost, and how long is the wait? (Give no figures; explain the cost drivers and the quote form.)
2. Is one audit enough? Audit vs contest vs formal verification: which do we need?
3. When is Certora formal verification worth it over fuzzing?
4. Does a Certora proof mean the contract is bug-free?
5. Is our token a security, and when should counsel be engaged? Does the agency give legal advice?
6. What happens to Hyperledger Fabric on AWS now that AMB is ending, and how do we migrate?
7. Alchemy vs Infura vs QuickNode: which, and should we use more than one?
8. Magic vs Privy: who holds the keys, how does recovery work, and can users export?
9. How long does a Fireblocks integration take for an exchange, and what does it cost?
10. How do I check for stale Chainlink prices, and what about L2 sequencer downtime?
11. OpenZeppelin vs Solady: is Solady safe? Can I upgrade v4 contracts to v5?

## Natural heading phrasings seen in ranking pages
- "When to use X (and when not to)" / "X vs Y: which should you choose?"
- "How the X audit process works" / "What a smart contract audit actually covers"
- "How costs break down" / "What drives the cost"
- "Migration options" / "How to migrate" (AWS wording)
- "Security considerations" / "Common integration pitfalls" / "Checklist"
- "Limitations" / "Writing good invariants is the key"
- "Key management model" / "Recovery" / "Pricing model"
- "Selection criteria and recommendations"

## Recommended page pattern (to fill the gaps honestly)
Use this structure for each page: what the partner does, then when we recommend it, when we do not and what we suggest instead (named alternatives), then how we integrate it (scope and deliverables), then integration pitfalls (a technical checklist), then decision criteria (a table), then a case study or example, then a partner-specific FAQ.
- Keep everything unique per partner and cut the shared boilerplate.
- No program-tier or endorsement claims unless the vendor's partner directory lists us.
- No price or statistic without a source.
