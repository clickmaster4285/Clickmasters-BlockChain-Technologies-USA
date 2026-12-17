# 08 — Recommended Page Draft (publication-ready)

This is the full page draft. Its body is identical to `11-page-content.md`, which is the source compiled into the site by `scripts/content-pages/build.mjs`.

## Metadata

| Field | Value |
|---|---|
| URL | /services/blockchain-engineering (new) |
| SEO title (58 chars) | Blockchain Engineering Services, End to End \| Clickmasters |
| Meta title in registration (43 chars, suffix added by the template) | Blockchain Engineering Services, End to End |
| Meta description (140 chars) | Blockchain engineering services from architecture to operations: smart contracts, custom chains, apps, enterprise networks and integrations. |
| H1 (64 chars) | Blockchain Engineering Services: From Architecture to Production |
| Breadcrumb | Home › Services › Blockchain Engineering |
| Primary keyword | blockchain engineering services (head term: blockchain engineering) |
| Secondary keywords | blockchain engineering company; blockchain engineering firm; what is blockchain engineering; blockchain engineering vs blockchain development; blockchain software engineering; end-to-end blockchain engineering; blockchain systems engineering; blockchain infrastructure engineering; blockchain engineering lifecycle |
| Schema | Service, BreadcrumbList, FAQPage (12) |
| OG image | /images/blockchain-engineering/og-blockchain-engineering.webp |

## `[CONFIRM]` markers

1. "Founded in 2022" and "1,000+ projects" (hero bullet and "What Blockchain Engineering Covers"); no named client on the site.
2. "Mutual NDA before the first call" (hero bullet; CTA says "NDA signed before the first call").
3. STRATA method name (lifecycle section). Phases and lengths are copied from `/process`.
4. Post-launch support from $5,000 a month (cost table and FAQ 11).

---

# Page body

# Blockchain Engineering Services: From Architecture to Production

**Blockchain engineering is the work of designing, building, securing and running a complete blockchain system: the network it runs on, the smart contracts, the services and apps around them, the integrations with your existing systems, and the keys and monitoring that keep it safe after launch.** For a business, this means one team owns the whole system and its failure modes, not just the code that goes on-chain. This page explains the discipline end to end and sends you to the right specialist service.

**[Book a Free Strategy Call](/contact)** · [See the engineering lifecycle](#the-blockchain-engineering-lifecycle)

- Building blockchain systems since 2022
- Six engineering tracks, one accountable team
- Code, repositories and admin keys owned by you

> - **What it is:** blockchain engineering covers the whole system: network choice, smart contracts, off-chain services and indexing, apps and wallets, integrations and oracles, security, and operations after launch.
> - **Who it is for:** CTOs, product leads and enterprise architects who need a blockchain product built and run, and founders who are not yet sure which kind of blockchain work they need.
> - **Key trade-off:** a focused proof of concept takes weeks. A production system that holds real value needs an architecture, an independent audit, key controls and monitoring, which typically means 4–9 months and a separate audit budget. Most losses come from skipping the parts around the code.

---

## What Blockchain Engineering Covers

This page is for buyers who know they need blockchain work but not yet which kind: a smart contract, a custom chain, an app, an enterprise network or an integration. Most arrive with one of three questions. What does a complete blockchain system involve? Which of these services do we actually need? And what will it take to run it safely once it is live?

Researchers treat building blockchain-based systems as its own branch of software engineering. A survey led by Mahdi Fahmideh found that the characteristics of these systems raise new challenges across the development lifecycle and require "an extensive improvement of conventional software engineering" ([arXiv](https://arxiv.org/abs/2105.01881)). The reasons are practical. Deployed contracts are hard to change. Every transaction is public. Several organizations or thousands of strangers may run the same software. And the system holds value that attackers can take in a single transaction.

Clickmasters has built blockchain systems since 2022 across 1,000+ projects. On an engineering engagement, the first deliverable is a written architecture: which network, what goes on-chain, who holds which keys, how upgrades happen, how the system connects to your existing software, and what will be monitored after launch.

### Engineering, development and core protocol work

The terms overlap, and vendors use them loosely. Here is how we use them on this site.

| Term | What it means | Where to go |
|---|---|---|
| Blockchain engineering | The whole system and its lifecycle: architecture, contracts, apps, integrations, security and operations | This page |
| Blockchain development | Building a blockchain product, usually contracts plus the app around them | [Blockchain development services](/services/blockchain-development-services) |
| Core protocol engineering | Writing node clients, consensus and the chain software itself | [Custom blockchain development with Cosmos SDK](/services/cosmos-sdk-appchain-development) for app-specific chains |
| Blockchain engineer (job) | A role that designs and builds blockchain systems | [Hire blockchain developers](/hire) |

## Find the Right Service: Six Blockchain Engineering Tracks

Each track below has its own detailed page. Use this table to find yours, then read the short summary that follows.

| If you need to… | Track | Detailed page |
|---|---|---|
| Build a blockchain product end to end, from contracts to app | Blockchain development | [Blockchain development services](/services/blockchain-development-services) |
| Run your own chain with its own fees, validators and rules | Custom blockchain development | [Cosmos SDK appchain development](/services/cosmos-sdk-appchain-development) |
| Put wallets and on-chain assets in an iOS or Android app | Blockchain app development | [Web3 mobile app development](/services/web3-mobile-app-development) |
| Write or fix the on-chain logic that holds value | Smart contract development | [Smart contract development services](/services/smart-contract-development) |
| Share one record across companies, suppliers or regulators | Enterprise blockchain development | [Enterprise blockchain solutions](/services/enterprise-blockchain-solutions) |
| Connect contracts to prices, APIs, ERP or other systems | Blockchain integration | [Blockchain oracle integration](/process/blockchain-oracle-integration) |

If you are not sure any of these fit, start with [blockchain consulting](/services/blockchain-consulting) or our guide to [when to use blockchain over a database](/services/blockchain-vs-traditional-database). Sometimes the right answer is a conventional system, and we will say so.

### Blockchain development

The general-purpose track: contracts, backend services, web front end, wallet sign-in and indexing, built as one product. Choose it when you have a product idea and need a team to take it from feasibility to launch. Typical planning ranges are a proof of concept in 3–6 weeks, an MVP in 2–4 months and a production platform with an independent audit in 4–9 months. Our [blockchain development services](/services/blockchain-development-services) page covers engagement types, industries and the full process.

### Custom blockchain development

Building your own application-specific chain instead of deploying contracts on someone else's. This makes sense when a product needs control of transaction ordering, fees, validator economics or upgrades. It also means you run validators, relayers and chain upgrades for as long as the chain exists. We build these on the Cosmos SDK with CometBFT consensus and IBC. A public proof-of-stake appchain usually takes six months or more. See [Cosmos SDK appchain development](/services/cosmos-sdk-appchain-development).

### Blockchain app development

The part users touch. On mobile that means wallet connection or embedded wallets with email or passkey login, readable transaction signing, fast reads of chain data and passing App Store and Google Play review. Adding wallet connection to an existing app typically costs $17,000–$40,000, and a full iOS and Android app for a Web3 product $60,000–$140,000. See [Web3 mobile app development](/services/web3-mobile-app-development). Browser-based products are covered under [dApp development](/services/dapp-development).

### Smart contract development

The on-chain logic in Solidity, Vyper, Rust or Go: tokens, DeFi, NFTs, governance, escrow and enterprise workflows. This is where code bugs cost money directly, so the work centers on permissions, upgrade design, fuzz and invariant testing, and delivering code an independent auditor can review efficiently. A single standard contract typically costs $10,000–$40,000 including review. See [smart contract development services](/services/smart-contract-development).

### Enterprise blockchain development

Permissioned networks for processes that cross company lines, such as trade settlement, supplier records or claims, on Hyperledger Fabric, Besu and similar ledgers. Most of the effort sits outside the ledger: partner onboarding, governance agreements, identity, privacy and ERP integration. Our cost guide treats a $100,000–$200,000 pilot as the usual entry point. See [enterprise blockchain solutions](/services/enterprise-blockchain-solutions).

### Blockchain integration

Smart contracts cannot see prices, interest rates, shipment scans or anything else off-chain. Integration brings that data in through oracles such as Chainlink and Pyth, or custom oracles, and connects the chain to ERP, banking and KYC systems. Each integration must define what the contract does when data is late, wrong or missing. See [blockchain oracle integration](/process/blockchain-oracle-integration).

## The Layers of a Blockchain System

Every blockchain product, whatever the track, is built from the same layers. Problems usually start where two layers meet and nobody owns the join.

| Layer | Main engineering decisions | Detailed page |
|---|---|---|
| Network and consensus | Public chain, layer 2, appchain or permissioned ledger; finality and fees | [Blockchain platforms compared](/technologies) |
| Smart contracts | What is on-chain, roles and permissions, upgrade path | [Smart contract development](/services/smart-contract-development) |
| Off-chain services and indexing | RPC providers, indexers, event processing, databases | [Blockchain architecture design](/process/blockchain-architecture-design) |
| Integrations and oracles | Price feeds, APIs, ERP and banking connections, failure handling | [Blockchain oracle integration](/process/blockchain-oracle-integration) |
| Apps and wallets | Web and mobile apps, wallet type, signing and recovery | [Web3 mobile app development](/services/web3-mobile-app-development) |
| Keys, security and operations | Multisig and timelock, monitoring, incident response, upgrades | [Smart contract audit process](/process/smart-contract-audit-process) |

### On-chain or off-chain

Put on-chain only what must be shared, verified or held by users without trusting you: balances, transfer rules, settlement and proofs. Keep profiles, documents, analytics and personal data off-chain, storing a hash on-chain if proof is needed. Public chains are permanent and visible to everyone, which matters for privacy laws and trade secrets. Our [architecture design](/process/blockchain-architecture-design) page explains data placement in detail.

### Keys and admin control

Whoever holds the admin keys can upgrade, pause or drain the system. Admin roles belong in a multisig with signers on separate hardware devices, behind a timelock. OpenZeppelin's TimelockController adds a delay between a proposal and its execution, which "gives time for users of the controlled contract to exit before a potentially dangerous maintenance operation is applied" ([OpenZeppelin](https://docs.openzeppelin.com/contracts/5.x/api/governance)). See our guide to [crypto wallet key management](/process/crypto-wallet-key-management).

## Choosing Where to Build: Public Chain, Layer 2, Appchain or Permissioned Ledger

The network decision shapes cost, security and how hard it is to change course later. Most products fit one of four types.

| Platform type | Good for | Watch for |
|---|---|---|
| Ethereum layer 2 (Base, Arbitrum, OP Mainnet) | Most consumer, payments and DeFi products: low fees, Ethereum tools and wallets | Sequencer and bridge assumptions; liquidity split across layer 2s |
| Public layer 1 (Ethereum, Solana) | High-value settlement on Ethereum; high-frequency, low-fee apps on Solana | Higher fees on Ethereum; Rust skills and higher audit costs on Solana |
| Your own appchain (Cosmos SDK) | Products that need their own fee market, ordering or validator rules | Validators, relayers and chain upgrades are yours to run |
| Permissioned ledger (Hyperledger Fabric, Besu) | Several known organizations sharing one record with access control | Governance and partner onboarding set the pace; fewer outside users |

Hyperledger projects now sit under LF Decentralized Trust, which the Linux Foundation launched on 16 September 2024; Hyperledger Besu was renamed Besu at the same time ([Linux Foundation](https://www.linuxfoundation.org/press/linux-foundation-decentralized-trust-launches-with-17-projects-100-founding-members)). Hyperledger Fabric 3.0, released the same month, added a Byzantine fault tolerant ordering service based on SmartBFT ([LF Decentralized Trust](https://www.lfdecentralizedtrust.org/announcements/version-3.0-of-hyperledger-fabric-an-lf-decentralized-trust-project-now-available)). Our [blockchain platforms hub](/technologies) compares the options on the same criteria, and the [Ethereum vs Hyperledger Fabric comparison](/comparison/ethereum-vs-hyperledger-fabric-enterprise) covers the common enterprise choice.

Pick the network where your users, partners and liquidity already are. Moving later is possible, but it costs a migration and a new audit.

## The Blockchain Engineering Lifecycle

We run every track through the same six phases. Each ends with a document or software you can review and a written gate before the next phase starts. The phases and lengths match our [blockchain development process](/process) guide.

1. **Scope.** Decide whether the product needs a blockchain at all, and which kind. Output: scope summary, risk list and a recommendation, sometimes not to build. 1–3 weeks.
2. **Threat model and architecture.** Choose the network, data placement, contracts, keys, upgrade path and integrations, and list how each could fail. Output: architecture decision records, threat model, key plan and an estimate. 2–8 weeks.
3. **Risk proof.** Optional. Build the riskiest part on a testnet. Output: working prototype and findings. 3–6 weeks.
4. **Assemble and test.** Contracts, services, apps and integrations, with unit, fuzz and invariant tests running on every change. Output: code frozen for audit, testnet releases. 2–6 months.
5. **Third-party audit and launch.** Independent audit of a frozen commit, fixes reviewed, staged launch with value caps. Output: audit report, runbooks, live keys and monitoring. 3–10 weeks.
6. **Always-on operations.** Monitoring, incident response, upgrades and re-audits. Output: monthly security and usage summary. Ongoing.

These lengths are for one product on one chain and assume discovery is done first. Consortium networks, custom chains and multi-chain products take longer. Our [blockchain architecture design](/process/blockchain-architecture-design) page covers phase 2 in depth, and [blockchain QA and testing services](/services/blockchain-qa-testing-strategy) covers phase 4.

## Security Engineering Across the Stack

An audit checks contract code. Most money is lost elsewhere. In the first half of 2026, CertiK counted $1.316 billion lost across 344 incidents. Wallet compromise ($444.5 million) and phishing ($366.3 million) caused far more loss than code vulnerabilities ($151.6 million), although code flaws were the most frequent type, with 204 incidents ([CertiK](https://www.certik.com/blog/certik-hack3d-h1-2026-report)). Chainalysis counted more than $3.4 billion stolen in 2025, about 44% of it in the February hack of the Bybit exchange ([The Block](https://www.theblock.co/news/regulation/2025-12-18-crypto-hack-2025-chainalysis-382477)).

Security engineering therefore covers every layer:

- **Contracts:** least-privilege roles, fuzz and invariant tests, static analysis and an independent audit before real value.
- **Keys:** multisig admin roles, hardware signers, timelocks, and no single person able to move funds.
- **Integrations:** oracle staleness and bounds checks, fallback behavior, and limits on what one bad input can do.
- **Apps and people:** readable signing prompts, phishing-resistant sign-in and least-privilege access to cloud and deployment tools.
- **Operations:** on-chain alerts, a written incident runbook and a pause path that has been rehearsed.

Audit budgets follow code size, novelty and language. Sherlock's 2026 market reference puts simple token audits at $5,000–$20,000, most DeFi audits at $25,000–$100,000 and each re-audit pass at $5,000–$20,000, with Rust and Solana work costing 25%–40% more ([Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)). One audit is not the end. Immunefi found that 93.9% of bug bounty programs running for five years or more have paid at least one critical report ([Immunefi](https://immunefi.com/blog/research/nearly-every-long-running-bug-bounty-program-on-immunefi-has-found-a-critical-bug/)). Our [smart contract audit process](/process/smart-contract-audit-process) explains how to prepare. We do not audit our own code for launch.

## Operating a Blockchain System After Launch

A blockchain system keeps changing after launch, even if your code does not. The networks underneath it upgrade on their own schedule, and tools you depend on can be withdrawn.

- **Network upgrades.** Ethereum's Pectra upgrade went live on 7 May 2025 and added EIP-7702 smart account features to ordinary wallets ([Ethereum Foundation](https://blog.ethereum.org/2025/04/23/pectra-mainnet)). Fusaka followed on 3 December 2025 ([Ethereum Foundation](https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement)). The next upgrade, Glamsterdam, has run on the Sepolia testnet since 6 October 2026, and its mainnet date was not set as of December 2026 ([ethereum.org](https://ethereum.org/roadmap/glamsterdam/)). Each one needs a compatibility check.
- **Test networks.** Holesky has been shut down; Sepolia is the application testnet and Hoodi is for validator testing ([Ethereum Foundation](https://blog.ethereum.org/2025/09/01/holesky-shutdown-announcement)).
- **Tooling.** OpenZeppelin closed new sign-ups to its Defender monitoring service on 30 June 2025 and planned the shutdown for 1 July 2026 ([OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender)). Monitoring built on it had to move.
- **Your own upgrades.** Every contract upgrade repeats phases 4 and 5 at a smaller scale: tests, review, often a re-audit, then a timelocked release.
- **Recovery.** Node, RPC and indexer outages need a written plan. See [blockchain disaster recovery planning](/services/blockchain-disaster-recovery-planning).

## Three Blockchain Engineering Failure Modes

### 1. Engineering the contract but not the system

A contract passes its audit, but the deployer key sits on one laptop, the indexer misses events during a node outage, or the oracle keeps reporting a stale price. Each layer was built by a different team and nobody owned the joins. The fix is one architecture document covering every layer, with a named owner for each.

### 2. Choosing the network before the problem

Teams pick a chain because of a grant, a trend or a developer's habit, then discover that their partners, liquidity or compliance needs are elsewhere. A custom chain is the costliest version of this mistake, because validators and upgrades become a permanent operating cost. Decide what must be trusted and by whom first, then choose the network.

### 3. Treating launch as the finish line

Network upgrades, tool shutdowns, new attack patterns and your own feature changes all arrive after launch. Projects that budget nothing for operations end up running unmonitored contracts that hold real value. Plan monitoring, incident response and re-audits as part of the original budget.

## Cost and Timeline Ranges by Engineering Track

All figures are starting points in USD for the scope described, taken from our service pages and cost guides. They are not quotes, and they assume a completed scoping phase. Audit fees are paid to the independent auditor.

| Engagement | Typical range | Typical timeline |
|---|---|---|
| Architecture review of an existing design | $5,000–$15,000 | 1–2 weeks |
| Architecture and scoping sprint, one product on one chain | $8,000–$20,000 | 2–3 weeks |
| Full architecture design, several services or chains | $25,000–$60,000 | 4–8 weeks |
| Single smart contract (token, vesting, escrow), including review | $10,000–$40,000 | 3–8 weeks |
| Wallet connection added to an existing mobile app | $17,000–$40,000 | 3–6 weeks |
| Testnet MVP: contracts, web app, wallet sign-in and indexer | $40,000–$90,000 | 8–14 weeks |
| iOS and Android app for a Web3 product | $60,000–$140,000 | 10–16 weeks |
| Enterprise blockchain pilot | $100,000–$200,000 | 12–20 weeks |
| Production platform with an independent audit | By scope after discovery | 4–9 months |
| Custom appchain or oracle integration | Quoted after discovery | Appchains usually 6+ months for public proof of stake |
| Audit-readiness testing sprint | $12,000–$35,000 | 2–5 weeks |
| Independent audit (paid to the audit firm) | Most DeFi audits $25,000–$100,000; re-audits $5,000–$20,000 per pass | Set by the audit firm; book weeks ahead |
| Post-launch support | Scoped to the system after launch | Ongoing |

Running costs are separate: RPC and indexing plans, validator incentives on your own chain, oracle fees, gas sponsorship, monitoring, bug bounty rewards and legal review. For budgets by product type see the [blockchain development cost guide](/cost/blockchain-development-cost), the [smart contract development cost guide](/cost/smart-contract-development-cost) and the [enterprise blockchain cost guide](/cost/enterprise-blockchain-cost).

What moves the price most:

- How much custom on-chain logic you need, compared with audited libraries
- Value at risk, which sets testing and audit depth
- Number of chains, apps and integrations
- Custody and compliance requirements
- Whether you run your own network, validators or oracles

## Ways to Work With Us

- **Full build.** We own the system from scoping to launch and hand over code, documents and keys.
- **Team extension.** Our engineers join your sprints and usually own the on-chain layer and its integrations, while your team owns the wider product.
- **Architecture only.** We design and document the system; your team or another vendor builds it.
- **Takeover or rescue.** We review contracts, infrastructure and keys another team left behind, then fix, re-test and prepare them for audit.

If you would rather hire your own engineers, see [hire blockchain developers](/hire). If you are a startup deciding what to build first, see [blockchain development for startups](/services/blockchain-development-startups).

## When We Are Not the Right Fit

- The product works with a database and no party needs to verify it independently.
- You need an independent audit of code someone else wrote: use an audit firm. See our list of [smart contract auditors](/listicles/top-smart-contract-auditors).
- You need a token launched to a fixed date, regardless of readiness.
- You want custody of user funds without the licenses or partners to support it.
- You need work on Ethereum client software or consensus research; that is specialist core-protocol work.

## Clickmasters Compared With a Typical Blockchain Vendor

| Question | Typical vendor | Clickmasters |
|---|---|---|
| Where the project starts | A feature list and a quote | A written architecture and threat model, and sometimes a recommendation not to use a blockchain |
| Scope of responsibility | Contracts only; integrations and operations left to you | Every layer, from network to monitoring, with a named owner for each |
| Network choice | The chain the team already knows | Chosen from users, partners, trust model and running cost |
| Security | "Audit included," often by the same team | Testing in every phase, plus an independent audit of a frozen commit |
| Keys and code | Agency holds deployer keys | You own repositories, deployer wallets and the multisig from day one |
| After launch | Support ends at handover | Monitoring, incident response, network-upgrade checks and re-audits |
| Prices | One figure with no scope | Ranges by engagement, with what each includes |
| Sources | Undated statistics | Sourced, dated facts; illustrative case studies labeled as such |

## Related Services and Guides

- [Blockchain advisory and security](/services/blockchain-advisory-security) for feasibility, architecture review, audit readiness, key management and incident response.
- [Web3 and digital asset development](/services/web3-digital-assets) for tokens, stablecoin payments, NFTs, wallets, exchanges and tokenized assets.
- [Blockchain development for businesses](/services/blockchain-development-for-businesses) for the right starting point by business type, from startups and small businesses to banks and enterprises.
- [Blockchain project planning](/services/blockchain-project-planning) for deciding whether you need a blockchain and turning the idea into a build-ready plan before development starts.
- [The ClickMasters difference](/services/clickmasters-difference) for what to expect from a blockchain development partner and how to check any partner's claims.
- [Blockchain quality and outcomes](/services/blockchain-quality-outcomes) for the quality gates, outcome measures and post-launch support we work to.
- [Blockchain development process](/process) for the six phases in detail.
- [Blockchain architecture design](/process/blockchain-architecture-design) for phase 2 deliverables and pricing.
- [Blockchain QA and testing services](/services/blockchain-qa-testing-strategy) for audit-readiness testing.
- [Cross-chain bridge architecture](/process/cross-chain-bridge-architecture) for products that span networks.
- [Blockchain consensus mechanisms](/process/blockchain-consensus-mechanisms) for how network choice affects finality.
- [Blockchain solutions by use case](/solution) for problems organized by industry and stage.
- [Illustrative blockchain case studies](/case-studies) for example engagements by industry; they are illustrative, not verified client results.

## Frequently Asked Questions

### What are blockchain engineering services?

Blockchain engineering services design, build, secure and run a complete blockchain system. That includes choosing the network, writing smart contracts, building the backend, indexing and apps, integrating oracles and existing business systems, setting up keys and admin controls, and monitoring the system after launch. A development service may cover only part of that.

### How much do blockchain engineering services cost?

It depends on the track and scope. An architecture and scoping sprint typically costs $8,000–$20,000. A single audited smart contract is about $10,000–$40,000, a testnet MVP $40,000–$90,000, and an enterprise pilot $100,000–$200,000. Independent audits are extra, most often $25,000–$100,000 for DeFi code. You get a phased quote after scoping.

### How long does a blockchain engineering project take?

A proof of concept takes 3–6 weeks, an MVP on a testnet 2–4 months, and a production platform with an independent audit 4–9 months from scoping to launch. Enterprise consortium networks and public appchains often take 6–12 months or more, because partner onboarding, validators and audits cannot be rushed safely.

### What is the difference between blockchain engineering and blockchain development?

Blockchain development usually means building a product: contracts plus the app around them. Blockchain engineering is the wider discipline that also covers network choice, integrations, key management, security across every layer and operations after launch. On this site, engineering is the umbrella and development is one of six tracks under it.

### Which service should I start with?

If you know what you need, use the table in the "Find the right service" section above. If you are unsure whether blockchain fits at all, start with an architecture and scoping sprint or [blockchain consulting](/services/blockchain-consulting). Both can end with a recommendation not to build on-chain.

### Should we build on a public chain, a layer 2, our own chain or a private network?

Most consumer, payments and DeFi products fit an Ethereum layer 2 such as Base, Arbitrum or OP Mainnet. Several known organizations sharing a record fit a permissioned ledger such as Hyperledger Fabric. Build your own appchain only when you need control of fees, ordering or validators and can run them long term.

### When do we need a custom blockchain instead of smart contracts?

Only when a smart contract on an existing chain cannot give you what the product needs: your own fee market, transaction ordering, validator set or upgrade schedule. A custom chain adds permanent operating work, including validators, relayers and chain upgrades. Most products are better served by contracts on an existing network.

### How do you connect a blockchain to our ERP or other systems?

Through integration services that listen to contract events and call your systems' APIs, and through oracles that bring outside data on-chain. Each connection defines what happens when data arrives late, looks wrong or stops. For permissioned networks, integration with ERP and finance systems is often the largest part of the work.

### Do we need an independent smart contract audit?

Yes, before contracts hold real value. Internal tests and reviews catch many bugs, but an independent firm should audit a frozen commit, and the fixes should be reviewed. Budget for re-audits of major upgrades and a bug bounty once real value is at stake. We do not audit our own code for launch.

### Who owns the code, contracts and admin keys?

You do. Repositories, deployer wallets, multisig signers and cloud accounts are set up under your organization from day one, and we hold no keys after handover. Ask any vendor the same question before signing, because recovering admin keys from a former agency is slow and sometimes impossible.

### What happens after launch?

The system needs monitoring, incident response, upgrades and checks against network changes, such as Ethereum's Pectra and Fusaka upgrades or the shutdown of the Holesky testnet. Post-launch support is scoped to the system, and each major contract upgrade goes through testing and usually a re-audit.

### Can you take over a blockchain project another team started?

Yes. We start with an architecture review, typically $5,000–$15,000 over 1–2 weeks, covering contracts, infrastructure, keys and integrations. The output is a list of findings and fixes. Then we can fix, re-test and prepare the code for audit, or hand the plan to your team.

---

## Discuss Your Blockchain Engineering Project

Book a 30-minute call with a solution architect. Here is what happens next:

1. We review what you are building, who must trust whom, and what already exists.
2. We recommend the track, network and engagement type, or tell you a conventional system is enough.
3. You receive a written scope and estimate for the first phase, with ranges for the phases after it.

**[Book a Free Strategy Call](/contact)** · [Request an architecture review](/contact)

*This page is general information, current to 5 December 2026. Clickmasters Blockchain Technologies, building blockchain systems since 2022.*
