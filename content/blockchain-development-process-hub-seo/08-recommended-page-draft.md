# 08 — Recommended Page Draft

## Metadata

| Element | Value |
|---|---|
| SEO title | Blockchain Development Process: 6 Phases \| Clickmasters (55 chars) |
| Meta description | The blockchain development process in six phases, from discovery to mainnet: deliverables, exit gates, timelines and cost for each phase, plus 12 guides. (153 chars) |
| H1 | Blockchain Development Process: Six Phases From Idea to Mainnet |
| URL | /process (unchanged) |
| Breadcrumb | Home › Development Process |
| OG image | /images/blockchain-development-process/og-blockchain-development-process.webp |

## `[CONFIRM]` items

1. "Building blockchain systems since 2014"
2. "Mutual NDA before the first call"
3. Phase prices (architecture sprint $8K–$20K, full architecture $25K–$60K, testing sprint $12K–$35K, support from $5K a month)
4. FAQ 10 support price

The published source is `11-page-content.md`; the body below is a copy of it.

---


# Blockchain Development Process: Six Phases From Idea to Mainnet

**Our blockchain development process runs in six phases: discovery, architecture, proof of concept, build and test, audit and launch, then operations.** Each phase ends with documents or software you can review and a written gate that has to pass before the next phase starts. This page explains each phase, how long it takes, what it costs and which of our 12 process guides covers it in depth.

**[Book a Free Strategy Call](/contact)** · [See the six phases](#the-six-phases-at-a-glance)

- Building blockchain systems since 2014 [CONFIRM]
- Written exit gate at the end of every phase
- Security work in every phase, not only the audit
- Mutual NDA before the first call [CONFIRM]

> - **What it is:** the blockchain development process is the sequence of work that takes a product from an idea to contracts running on a live network: deciding whether to use a blockchain, designing the system, proving the risky parts, building and testing, auditing and launching, then operating and upgrading it.
> - **Who it is for:** founders, product owners and enterprise teams planning a blockchain build, and teams that want to check a vendor's process against a clear model.
> - **Key trade-off:** a blockchain release is hard to undo. Contracts holding value are expensive to change after launch, so more of the effort sits before mainnet than in an ordinary software project. A production platform typically takes 4–9 months from discovery to launch.

---

## The Six Phases at a Glance

Published lifecycles range from four steps to more than ten, and most stop at deployment. We use six phases because each one answers a different question and produces something a client can approve. The same model appears on our [blockchain development services](/service/blockchain-development-services) page.

| Phase | Question it answers | Main outputs | Exit gate | Typical length |
|---|---|---|---|---|
| 1. Discovery and feasibility | Should this be on a blockchain at all? | Scope summary, risk list, recommendation | Business case accepted, or a decision not to build | 1–3 weeks |
| 2. Architecture and threat model | How will it work and how could it fail? | Architecture decision records, threat model, key plan, estimate | Open design questions closed; fixed quote agreed | 2–8 weeks |
| 3. Proof of concept (optional) | Does the riskiest part work? | Testnet prototype, findings report | Riskiest assumption proven or the scope changed | 3–6 weeks |
| 4. Build and test | Does the product behave correctly under attack and real use? | Contracts, apps, test suite in CI, testnet releases | Code frozen; invariant and fuzz suites pass | 2–6 months |
| 5. Audit and launch | Is it safe to put real value in it? | Audit report, fixes reviewed, runbooks, staged launch | No open critical or high findings; keys and monitoring live | 3–10 weeks |
| 6. Operate and evolve | Does it stay safe as it changes? | Monitoring, incident response, upgrades, re-audits | Ongoing; every upgrade repeats phases 4 and 5 at smaller scale | Ongoing |

Lengths are for a single product on one chain. Consortium networks, custom chains and multi-chain products take longer.

## 1. Discovery and Feasibility

Discovery starts with the business goal, not the chain. We map the users, assets and parties, the rules between them and who would need to trust whom without a blockchain. If one database run by one company would serve the users as well, we say so. That outcome ends the engagement after the first phase, and it is a common one.

**What happens:** workshops with your team, a review of existing systems and data, a first view of legal questions (token classification, custody, KYC) for your counsel, and a rough budget range.

**You receive:** a scope summary, a list of key risks and open questions, and a written recommendation.

**Gate to phase 2:** the business case holds up, the success metric is agreed, and you accept the budget range.

Related reading: [blockchain consulting](/service/blockchain-consulting), [how to write a blockchain business case](/howto/how-to-write-blockchain-business-case).

## 2. Architecture and Threat Model

Most long-term risk is removed or locked in here. We choose the network, decide what data lives on-chain and off-chain, design the contracts and their admin roles, plan how keys are held and how upgrades happen, and list the ways the system could be attacked. Each decision is written down with the options considered, so it can be reviewed later.

**You receive:** architecture decision records, system diagrams, a threat model, a key and admin-role matrix, contract interface specifications, and a phased estimate.

**Gate to phase 3 or 4:** no open design questions on custody, upgrades or data placement; the estimate is agreed as a fixed quote for the next phase.

Our [blockchain architecture design](/process/blockchain-architecture-design) guide covers this phase in full. For specific decisions, see [crypto wallet key management](/process/crypto-wallet-key-management), [blockchain consensus mechanisms](/process/blockchain-consensus-mechanisms), [blockchain oracle integration](/process/blockchain-oracle-integration) and [cross-chain bridge architecture](/process/cross-chain-bridge-architecture).

## 3. Proof of Concept (When It Is Worth It)

A proof of concept is worth paying for when one assumption carries most of the risk: a new mechanism, an unproven integration, gas costs on a particular network, or throughput for an exchange matching engine. We build the smallest version that tests that assumption on a testnet and report what we found. A standard token, NFT collection or escrow contract does not need one.

**You receive:** a working testnet prototype and a short findings report.

**Gate to phase 4:** the assumption held, or the scope changed to work around it.

## 4. Build and Test

The build runs in short sprints, with a testnet release at the end of each one. Every change goes through peer review and a pipeline that runs the test suite, static analysis and gas reports. Testing is written alongside the code, not after it: the rules the contracts must always keep (for example, "total deposits always cover total claims") are written first and attacked with fuzzers.

**You receive:** testnet demos, access to the repository and issue tracker, a test suite that runs in CI, and progress against the plan.

**Gate to phase 5:** code frozen at a tagged commit; invariant and fuzz campaigns pass; documentation and test evidence ready for the auditor.

See [blockchain testing services](/service/blockchain-qa-testing-strategy) and [smart contract development](/service/smart-contract-development).

## 5. Audit and Launch

Before mainnet, the frozen code goes to an independent audit firm for contracts that will hold meaningful value. We do not audit code we wrote. Audit firms are often booked weeks ahead, so we schedule the audit during phase 2 rather than at the end of the build. Fixes are re-reviewed by the auditor; Sherlock's 2026 pricing reference notes that almost every protocol needs at least one remediation review ([Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)).

In parallel we write deployment scripts, set up multisig wallets and timelocks for admin roles, configure monitoring, and rehearse the full launch on a testnet. Launch is staged: low limits first, raised as the system proves itself.

**You receive:** the audit report, a remediation report, deployment runbooks, an incident response plan and a staged launch plan.

**Gate to mainnet:** no open critical or high findings; fixes re-reviewed; admin keys held in the agreed multisig; monitoring and alerting live; rollback and pause procedures rehearsed.

Our [smart contract audit process](/process/smart-contract-audit-process) guide explains scope, findings and fix review. Use the [audit preparation checklist](/resources/smart-contract-audit-preparation) before booking.

## 6. Operate and Evolve

Launch is the start of a system's riskiest period, not the end of the project. CertiK's H1 2026 report notes that a growing share of exploited contracts were more than a year old ([CertiK](https://www.certik.com/skynet-report/certik-hack3d-h1-2026-report)). We monitor contracts, admin actions and infrastructure, respond to incidents, rotate keys on schedule and ship upgrades through the governance process agreed in phase 2. Every upgrade repeats phases 4 and 5 at a smaller scale: tests, a review of the change, and a rehearsal.

**You receive:** monitoring dashboards and alert rules, an incident runbook, monthly security and usage summaries, and a roadmap for the next release.

Tooling changes too. OpenZeppelin shut down its Defender platform on 1 July 2026 and open-sourced its monitor and relayer ([OpenZeppelin](https://www.openzeppelin.com/news/doubling-down-on-open-source-and-phasing-out-defender)), so monitoring set up around it needed replacing. Ethereum's next upgrade, Glamsterdam, has run on the Sepolia testnet since October 2026 and changes contract size limits and gas costs for creating state ([ethereum.org](https://ethereum.org/roadmap/glamsterdam/)). Operations include tracking changes like these.

See [smart contract upgrade patterns](/service/smart-contract-upgrade-patterns).

## Security Runs Through Every Phase

Code bugs are the most common cause of incidents, but not of losses. In the first half of 2026, CertiK counted $1.32 billion lost across 344 incidents. Code vulnerabilities caused 204 of those incidents but about $152 million of losses. Wallet compromises caused 33 incidents and about $445 million ([CertiK](https://www.certik.com/skynet-report/certik-hack3d-h1-2026-report)). TRM Labs attributed about 76% of H1 2026 losses to infrastructure compromise, mainly stolen private keys and seed phrases ([TRM Labs](https://trmlabs.com/resources/blog/h1-2026-crypto-hacks-reach-record-high-as-losses-fall-below-usd-1-billion)). In 2025, Chainalysis counted more than $3.4 billion stolen, about $1.5 billion of it in the single Bybit theft, an operational compromise rather than a contract bug ([Chainalysis](https://www.chainalysis.com/blog/crypto-hacking-stolen-funds-2026/)).

An audit reviews code. It does not review who holds the keys, how the frontend is hosted or how an upgrade is approved. So the security work is spread across the phases:

| Phase | Security work | Failure it targets |
|---|---|---|
| Discovery | Decide what value the system will hold and who must be trusted | Building a custodial risk you did not need |
| Architecture | Threat model, key and admin-role matrix, upgrade and pause design | Single keys controlling funds; unsafe upgrades |
| Proof of concept | Test oracle, bridge and integration assumptions | Price manipulation; message spoofing |
| Build and test | Invariants, fuzzing, static analysis, peer review | Logic and arithmetic bugs |
| Audit and launch | Independent audit, fix review, multisig and timelock, staged limits | Missed bugs; launch-day mistakes |
| Operate | Monitoring, incident response, key rotation, re-audits after changes | Old code, changed dependencies, stolen keys |

Read [DeFi protocol security](/process/defi-protocol-security) for the attack patterns behind most protocol losses.

## How Long Blockchain Development Takes

| Project shape | Phases used | Typical length |
|---|---|---|
| Feasibility and architecture only | 1–2 | 2–8 weeks |
| Proof of concept | 1–3 | 4–10 weeks |
| MVP on a testnet or with low limits | 1–5 (light audit) | 2–4 months |
| Production platform with an independent audit | 1–6 | 4–9 months to launch |
| Enterprise or consortium network | 1–6, with governance and onboarding work | 6–12 months or more |

These match the ranges on our [blockchain development services](/service/blockchain-development-services) page and are not quotes. Lengths grow with the number of contracts, chains, user-facing apps and integrations, and with non-EVM languages. The most common delays come from late decisions on custody and compliance, audit booking, and scope added after the code freeze.

## What Each Phase Costs

Most published estimates give a total, not a split. One 2026 agency guide puts discovery and architecture at 8–12% of a build budget, smart contracts at 20–25%, QA at 12–15% and the audit with fixes at 8–15% ([TekRevol](https://www.tekrevol.com/blogs/blockchain-app-development-cost/)). Our own phase engagements are priced as follows. [CONFIRM: phase prices]

| Phase or engagement | Typical price | Notes |
|---|---|---|
| Architecture and scoping sprint (phases 1–2) | $8,000–$20,000 | One product on one chain; see the [architecture guide](/process/blockchain-architecture-design) |
| Full architecture design | $25,000–$60,000 | Several contracts and services, custody or compliance needs, or multiple chains |
| Audit-readiness testing sprint | $12,000–$35,000 | Invariants, fuzzing, mutation testing and audit evidence; see [testing services](/service/blockchain-qa-testing-strategy) |
| Independent audit (paid to the audit firm) | Most DeFi audits $25,000–$100,000; each re-audit pass $5,000–$20,000 | Rust and Solana audits cost about 25–40% more ([Sherlock](https://sherlock.xyz/post/smart-contract-audit-pricing-a-market-reference-for-2026)) |
| Post-launch support | From $5,000 a month | Monitoring, upgrades, incident response |

Build costs depend on scope. See the [blockchain development cost guide](/cost/blockchain-development-cost) for budgets by project type, and our [cost calculators](/calculators) for a first estimate.

## How the Process Changes by Project Type

The six phases stay the same, but the critical path moves. Use this table to find the guide for your project.

| Project | Heaviest phases | Main risk to design for | Read next |
|---|---|---|---|
| DeFi protocol | Architecture, build and test, audit | Oracle and price manipulation, economic attacks | [DeFi protocol security](/process/defi-protocol-security), [oracle integration](/process/blockchain-oracle-integration) |
| Crypto exchange | Proof of concept, build and test | Matching correctness and hot wallet keys | [Matching engine](/process/crypto-exchange-matching-engine), [key management](/process/crypto-wallet-key-management) |
| Wallet or custody product | Architecture, operations | Key generation, signing and recovery | [Key management](/process/crypto-wallet-key-management) |
| Asset tokenization | Discovery, architecture | Legal structure and transfer restrictions | [Tokenization legal structure](/process/asset-tokenization-legal-structure) |
| Enterprise or consortium network | Discovery, architecture, operations | Governance between organizations | [Enterprise blockchain governance](/process/enterprise-blockchain-governance), [consensus mechanisms](/process/blockchain-consensus-mechanisms) |
| DAO | Architecture, operations | Governance capture and voting attacks | [DAO governance design](/process/dao-governance-design) |
| NFT platform | Build and test | Royalty and marketplace behavior | [NFT royalty mechanics](/process/nft-royalty-mechanics) |
| Bridge or multi-chain product | Architecture, audit | Message verification and validator keys | [Cross-chain bridge architecture](/process/cross-chain-bridge-architecture) |

Legal and governance work runs alongside the engineering phases, not after them. Tokenization structures and consortium agreements take as long as the build and must be settled before the contracts that enforce them are frozen.

## Common Process Mistakes

- **Starting with the chain instead of the problem.** The network choice follows from users, assets and trust, not the other way around.
- **Treating the audit as the security plan.** An audit reviews one commit of code; key management, admin roles and monitoring are designed earlier and run after.
- **Booking the audit after the build.** Slots are often taken weeks ahead, which turns a finished build into a waiting period.
- **Changing code after the freeze.** Any change after the audit needs a new review.
- **Launching without limits.** Caps on deposits or withdrawals in the first weeks turn an unknown bug into a bounded loss.
- **No owner after launch.** Contracts, dependencies and networks keep changing; someone has to watch them.

## All Process Guides

Each guide covers one part of the process in depth. Three were rewritten in December 2026 (audit process, architecture design and oracle integration); the rest are being updated.

Process guide library grid

## What to Send Us to Start

You do not need a specification. A first call goes further with:

1. A short description of the product, its users and what moves on-chain.
2. Any existing code, designs, white paper or specification.
3. Your target launch date and any fixed events (fundraising, listings, regulatory deadlines).
4. Constraints we must respect: chain, custody model, jurisdictions, compliance requirements.
5. Your budget range, so we can say early what fits.

We reply with the phases your project needs, a range for each, and a fixed quote for the first phase. To compare vendors first, read [how to choose a blockchain development company](/howto/how-to-choose-blockchain-development-company).

## Related Services and Guides

- [Blockchain development services](/service/blockchain-development-services): the full service and team.
- [Blockchain development for startups](/service/blockchain-development-startups): the same process sized for pre-seed to Series A.
- [Blockchain consulting](/service/blockchain-consulting): discovery and feasibility on their own.
- [Blockchain testing services](/service/blockchain-qa-testing-strategy): phase 4 in depth.
- [Hire a smart contract auditor](/hire/hire-smart-contract-auditor): what to look for in phase 5.
- [How to write a blockchain technical specification](/howto/how-to-write-blockchain-technical-specification): inputs for phase 2.

## Frequently Asked Questions

### What are the phases of blockchain development?

We use six: discovery and feasibility, architecture and threat modeling, an optional proof of concept, build and test, audit and launch, and operations. Each phase ends with reviewable outputs and a written gate. Other firms use four to ten steps, but most stop at deployment and leave out operations.

### How long does it take to develop a blockchain application?

An MVP on a testnet or with low limits typically takes 2–4 months. A production platform with an independent audit typically takes 4–9 months from discovery to launch, and an enterprise or consortium network 6–12 months or more. Audit booking and late custody or compliance decisions cause most delays.

### How much does each phase of blockchain development cost?

An architecture and scoping sprint typically costs $8,000–$20,000, and an audit-readiness testing sprint $12,000–$35,000. Most DeFi audits cost $25,000–$100,000, paid to the audit firm, plus $5,000–$20,000 for each re-audit pass. The build itself depends on scope; see our blockchain development cost guide.

### How is blockchain development different from normal software development?

Contracts that hold value are hard to change after launch, and anyone can call them. That moves more work before release: threat modeling in design, property-based testing, an independent audit, staged launches with limits, and upgrade rules agreed in advance. Operations also include key management and on-chain monitoring.

### Do I need a proof of concept?

Only when one assumption carries most of the risk, such as a new mechanism, an unproven integration, gas costs on a specific network or exchange throughput. Standard tokens, NFT collections and escrow contracts can go straight from architecture to build.

### When should the smart contract audit happen?

After the code is frozen and fully tested, and before mainnet. Book the audit firm during the architecture phase, since good firms are often booked weeks ahead. Any change after the audit needs a fix review or a new audit.

### Is one audit enough?

For an unchanged contract, one audit plus a fix review is the usual minimum. Almost every protocol needs at least one remediation review after the first report. Each later upgrade needs its own review, and a bug bounty adds ongoing coverage after launch.

### What causes most blockchain losses: code bugs or stolen keys?

Code bugs cause the most incidents, stolen keys and compromised infrastructure the most money. In H1 2026, CertiK counted 204 code-vulnerability incidents costing about $152 million, against 33 wallet compromises costing about $445 million. That is why key management and monitoring are designed into the process, not added after the audit.

### Should smart contracts be upgradeable?

It depends on the value held and who users must trust. Upgradeable contracts let you fix bugs but add an admin who can change the rules, so they need a multisig, a timelock and a published upgrade policy. We decide this in the architecture phase and record the reasons.

### What does post-launch maintenance involve?

Monitoring contracts, admin actions and infrastructure; responding to incidents; rotating keys; updating dependencies; tracking network upgrades; and shipping changes with tests and reviews. Our support starts from $5,000 a month. [CONFIRM]

### Does my project need a blockchain at all?

Only if several parties who do not fully trust each other need to share records or move value without one party in control, or if users must hold their own assets. If one company can run the database and users accept that, a conventional system is cheaper. Discovery answers this before any build starts.

### Can I bring an existing project into this process partway?

Yes. Many teams come to us with code already written. We start with an architecture and code review (phase 2), add the missing tests (phase 4), then prepare for audit and launch. The review shows which earlier decisions need to be revisited.

## Discuss Your Project

Tell us what you are building and where you are in the process. We will reply with the phases you need, a range for each, and a fixed quote for the first one.

**[Book a Free Strategy Call](/contact)** · [Read the audit process guide](/process/smart-contract-audit-process)
