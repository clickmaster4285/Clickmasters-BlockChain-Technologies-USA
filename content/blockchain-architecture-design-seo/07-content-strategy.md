# 07 — Content Strategy

## 1. Summary

Replace the legacy process template (about 600 body words, one empty H2, two FAQs, dated tool names, a June 2025 date) with a content page that sells and explains a standalone architecture engagement. No competitor offers one with scope, deliverables, duration and price; the page fills that gap while answering the informational questions the SERP currently serves with dated papers and explainers.

## 2. Positioning

"Architecture is where most blockchain losses are decided." The page presents Clickmasters as the team that designs the whole system around the contracts: keys, signing workflows, interfaces, providers, data placement and upgrades. That is where 2024–2026 losses actually happened (Bybit, Radiant, WazirX, Drift, Kelp DAO). The output is documentation another team or auditor can use, which supports the "no lock-in" message.

## 3. Differentiation (from file 02 gaps)

| Gap | How the page fills it |
|---|---|
| No standalone architecture engagement page | Cost table (review, sprint, full design), FRAME method, CTA for a review |
| No web3-specific deliverables | "What You Receive": ADRs, C4, STRIDE threat model, data map, key and role matrix, infrastructure plan, test and audit plan, build plan |
| No chain decision procedure | Network table with "good for / watch for" and rollup stage, linking to comparisons |
| No privacy-aware data placement | Data placement table; EDPB 2026 guidance; US state laws |
| Indexing advice stuck at The Graph | Indexing H3, infrastructure table and FAQ 10 |
| No account abstraction | Wallets, Accounts and Keys H2 (smart accounts, EIP-7702 and its phishing risk) |
| No key management or signing workflow | Failure mode 1; keys H3; signing-flow diagram; FAQ 8 |
| Upgrades framed as how-to only | Upgrades H2 as a design decision; links to the patterns page |
| No RPC reliability guidance | Infrastructure table; cost-per-call example; Kelp DAO RPC poisoning |
| No monitoring or incident response | Keys and operations H3; Defender replacement |
| Anti-patterns without evidence | Anti-pattern table tied to incidents |
| Undated pages | Every figure dated; page "current to 4 December 2026" |

## 4. Outline (as published)

H1 → hero, CTA, trust bullets, At a glance → What Our Blockchain Architecture Design Covers → Why Most Blockchain Losses Are Architecture Failures (incident table) → Three Failure Modes (3 H3s) → The Layers of a Blockchain Application (table + 5 H3s) → Choosing the Network → Data Placement and Privacy → Wallets, Accounts and Keys → Upgrades and Admin Control → Indexing, RPC and Infrastructure → Architecture Anti-Patterns to Avoid → What You Receive → The FRAME Delivery Method → Cost and Timeline Ranges → When We Are Not the Right Fit → Comparison → Related → FAQs (12) → Discuss Your Blockchain Architecture.

## 5. Keep / change / remove

| Item | Action | Reason |
|---|---|---|
| Four-layer model | Kept, renamed and extended to five layers | "Layer 1/Layer 2" collided with chain terminology; keys and operations were missing |
| Contract interaction graph, minimal on-chain state | Kept | Sound |
| Immutable vs proxy trade-off | Kept, updated for OZ 5.x | UUPS now the default recommendation; ERC-7201 |
| The Graph / custom indexer | Rewritten | Hosted service ended 2024; reason for custom indexers is control |
| WalletConnect 2.0, Gnosis Safe | Renamed | Reown AppKit; Safe |
| RPC 100,000 calls/day threshold, Alchemy Growth tier | Removed | Misleading and outdated |
| Anti-patterns (4) | Kept, expanded to 8 | Tied to incidents |
| PII on-chain | Kept, sourced | EDPB 2026, US state laws |
| "1,000+ production systems since 2014" | `[CONFIRM]` | Unverified |
| Template summary, empty H2, June 2025 date | Removed | Content page template |

## 6. Trust and evidence plan

- Primary sources first: TRM, CertiK, Chainalysis, FBI, LayerZero, EDPB, OpenZeppelin, Alchemy, The Graph, ethereum.org/EF, ETHBEAT, growthepie.
- Security incidents described by failure type and dated; amounts marked approximate.
- Disputed causes (WazirX) and single-source details (Drift) are flagged or left out.
- Company claims and prices marked `[CONFIRM]`.
- Not legal advice; regulatory items limited to architecture effects.

## 7. Conversion plan

- Three entry offers by size: a review (1–2 weeks), a scoping sprint (2–3 weeks) and a full design (4–8 weeks).
- CTAs: "Book a Free Strategy Call" and "Request an architecture review".
- "What happens next" ends in a fixed-scope proposal.
- "Not the right fit" routes feasibility questions to consulting and audits to audit firms.
