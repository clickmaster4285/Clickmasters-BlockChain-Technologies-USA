# 04 — Audience and Search Intent

## 1. Audience segments

| Segment | Who | What they need from the page | What makes them leave |
|---|---|---|---|
| Startup CTOs and technical founders | Decided to build; choosing chain, wallets and infrastructure | A clear decision list, current tooling, a fixed-scope sprint and price | Generic layer diagrams, dated tool names, no price |
| Enterprise and solution architects | Designing a blockchain component inside an existing estate | Data placement under privacy law, permissioned vs public, integration, governance, documentation their architecture board accepts (ADRs, C4) | Crypto-native jargon with no governance or compliance angle |
| Teams with an existing design or codebase | Preparing for audit, launch or a scale-up | An architecture review with prioritized findings in weeks | Only full-build offers |
| Investors, auditors and risk reviewers | Checking whether a team's design is sound | Evidence of how keys, upgrades and infrastructure are controlled | Undated hack statistics, no incident evidence |

## 2. Search intent

- **Primary intent: commercial investigation with a strong informational component.** "Blockchain architecture design" searchers want to understand what good architecture covers, then whether to hire someone to do it. The current SERP is mostly informational (papers, explainers), with no page selling an architecture engagement.
- **Secondary intents:** "dapp architecture" and "web3 architecture" (practitioner explainers), "blockchain architecture review" (commercial), "blockchain architecture diagram" (image).
- **Excluded intents:** feasibility and vendor selection, proxy how-tos, chain comparisons, storage comparisons, bridge, oracle and key-management deep dives (file 03).
- **Format that matches:** a hub page with a definition card, decision tables, a layer model with H3s, incident evidence, a deliverables list, a staged method, a price table and standalone FAQ answers. Ranking explainers run 1,900–6,500 words; this page has about 3,200 body words plus FAQs.

## 3. Buyer questions and where they are answered

| Question (file 03) | Answered in |
|---|---|
| What is blockchain architecture design? | Definition card; FAQ 1 |
| What are the layers of a blockchain application? | Layers H2 and table, five H3s |
| Does a dApp still need a backend? | "Off-chain services" H3; anti-patterns |
| RPC endpoint vs indexer? | "Data and indexing" H3; infrastructure table; FAQs 9–10 |
| What goes on-chain vs off-chain? | Data placement H2; FAQ 6 |
| How long does an architecture phase take? | FRAME table; cost table; FAQ 3 |
| How much does it cost? | Cost table with Clutch comparison; FAQ 2 |
| What deliverables? | "What You Receive"; FAQ 4 |
| Do I even need a blockchain? | Scope section links to consulting and the database comparison |
| Which blockchain? | Network table; FAQ 5 |
| Should contracts be upgradeable? | Upgrades H2; FAQ 7 |
| Do users need a wallet? | Wallets, Accounts and Keys H2 |
| How is security handled in architecture? | Failure modes; signing flow; threat model; FAQ 8 |
| Consulting before development? | Scope section; "not the right fit" |
| Can an existing design be reviewed? | Cost table; FAQ 11 |

## 4. Content requirements derived

1. Separate this page's scope (technical design after the decision to build) from consulting (whether and with whom).
2. Lead with evidence that most 2025–2026 losses came from keys, interfaces, providers and verifiers, so architecture is a security decision.
3. Give a layer model that avoids "layer 1/layer 2" naming collisions.
4. Decision tables for network and data placement that link to the comparison pages instead of repeating them.
5. Current tooling and status (Reown AppKit, Safe, UUPS default, ERC-7201, The Graph Network, Defender shutdown, EIP-7702, Fusaka).
6. Named, web3-specific deliverables (ADRs, C4, STRIDE threat model, key and role matrix, data map, infrastructure plan with costs).
7. A published price and duration for an architecture engagement, consistent with the startups page.
8. Twelve FAQs that answer on their own.
