# 07 — Content Strategy and Hub Outline

## 1. Hub purpose and search intent

- **Purpose:** a **technology-selection hub**. It helps visitors understand the main kinds of blockchain platforms, compare the platforms ClickMasters covers on consistent criteria, read performance claims correctly, and move on to the right guide, comparison or conversation.
- **Intent:** comparison and commercial investigation ("blockchain platforms", "blockchain platform comparison", "how to choose a blockchain platform").
- **It is not:**
  - a "what is blockchain" explainer (`/technologies/what-is-blockchain` owns that);
  - a service page;
  - the solutions hub (`/solution` owns "by business need");
  - a pairwise comparison (`/comparison/*` owns those).

## 2. Keyword targets

| Role | Keyword | Placement |
|---|---|---|
| Primary | **blockchain platforms** | Title, H1, intro, meta |
| Secondary | blockchain platform comparison; how to choose a blockchain platform; blockchain technologies | H2s, intro |
| Supporting | Ethereum layer 2 networks; application-specific blockchains; permissioned blockchain; EVM; finality; throughput; fees | Group headings and comparison fields |
| Platform terms | [platform] development | Anchors to guides only |

## 3. SEO title and meta description

- **Title (≈58 chars):** `Blockchain Platforms Compared: How to Choose | Clickmasters`
- **Meta description (≈155 chars):** `Compare Ethereum, layer 2s, Solana, appchain frameworks and Hyperledger Fabric on security, finality, fees and tooling, and learn how to choose for your project.`

## 4. H1 and outline

**H1:** Blockchain Platforms: Compare Options and Choose the Right One for Your Project

Intro (no heading):
- What the hub does.
- Jump links.
- "The right platform depends on your requirements, and sometimes no blockchain is needed."

**H2 Start with four platform types**
- A table with 4 rows: Ethereum L1 and layer 2s · Other public L1s · Application-specific chain frameworks · Permissioned enterprise ledgers. Columns: what it is, typical fit, main trade-off.

**H2 Ethereum and Ethereum layer 2s**
- H3 per technology (Ethereum, Base, Arbitrum), using the card format in §6.

**H2 Other public networks**
- H3 per technology (Solana, BNB Chain, Polygon PoS, Immutable zkEVM — conditional).

**H2 Application-specific chain frameworks**
- H3 per technology (Cosmos SDK, Avalanche L1s, Polkadot SDK).

**H2 Permissioned enterprise ledgers**
- H3 Hyperledger Fabric.

**H2 How to choose a blockchain platform**
- A short numbered sequence (from file 05 §5): requirement questions, hard constraints, shortlist, prototype, operations.

**H2 How to read throughput, fee and finality claims**
- 4–5 bullets on measurement context.

**H2 Compare platforms side by side**
- Links to the existing pairwise comparison pages.

**H2 New to blockchain?**
- One paragraph plus a link to `/technologies/what-is-blockchain` and the database comparison.

**H2 Discuss your technology requirements**
- CTA.

## 5. Grouping and card order

The grouping follows the network model, because that is the first architectural decision (file 05 §2). Within each group, cards run from most established to more specialised. The order is not a ranking, and the page should say so.

| Group | Cards (order) | Rationale |
|---|---|---|
| Ethereum and layer 2s | Ethereum → Base → Arbitrum | Settlement layer first, then the two Stage 1 rollups (ordered by ETHBEAT value secured on 2 Dec 2026; not a ranking of quality) |
| Other public networks | Solana → BNB Chain → Polygon PoS → Immutable zkEVM | Each has its own validator or operator set. Polygon PoS is an EVM chain with Ethereum checkpoints, not a rollup (confirmed in file 04). **Immutable X was deprecated in 2026.** Show the card as "Immutable zkEVM" only if the client confirms the offering and the guide is retargeted; otherwise remove it |
| Appchain frameworks | Cosmos SDK → Avalanche L1s → Polkadot SDK | All three let teams launch dedicated chains |
| Permissioned | Hyperledger Fabric | Only permissioned guide on the site |

"Blockchain" (fundamentals) is **not** a platform card. It moves to the "New to blockchain?" section.

## 6. Consistent comparison fields per card

| Field | Content rule |
|---|---|
| Type | L1 / L2 (rollup type) / validium / appchain framework / permissioned DLT |
| Execution environment and languages | e.g., EVM (Solidity, Vyper); SVM (Rust); CosmWasm or Go modules; Fabric chaincode (Go, Java, JavaScript) |
| Security model | Own validator set / settles to Ethereum with proof system X / shared security / known member organisations |
| Finality | Qualitative plus source (e.g., "economic finality after ~2 epochs"); for rollups, soft vs L1 finality |
| Typical fit | 1 line |
| Watch for | 1 line on limitations or status |
| Links | Guide · related comparison |

**No raw TPS, fee or TVL figures on cards.** Those change constantly and are often theoretical. Where a figure is useful, it goes in the guide with a date and source. The hub links to live sources (ETHBEAT — formerly L2BEAT, DefiLlama, official docs) in the "reading the numbers" section.

## 7. Internal links (detail in file 10)

- 11 platform guides plus the fundamentals page.
- Pairwise comparisons: Ethereum vs Solana; Arbitrum vs Optimism vs Base; zkSync vs Arbitrum vs Optimism; Hedera vs Solana vs Avalanche; Hyperledger vs Corda; Hyperledger Fabric vs Ethereum; Layer 1 vs Layer 2; public vs private vs consortium; Hardhat vs Foundry.
- Next steps:
  - architecture design;
  - Cosmos SDK appchain service;
  - Hyperledger Fabric network setup service;
  - consulting;
  - development services;
  - the solutions hub;
  - the audit process;
  - contact.

## 8. CTA placement

| Position | CTA | Purpose |
|---|---|---|
| Intro | Text link: "Not sure where to start? Discuss your requirements" | Early exit |
| After "How to choose" | "Get help shortlisting platforms" → /services/blockchain-consulting | Undecided visitors |
| End | "Discuss your technology requirements" → /contact; secondary "Explore development services" → /services/blockchain-development-services | Conversion |

**Avoid "Book a free strategy call"** unless the client confirms the offer, since the homepage claim is unverified.

## 9. Content to exclude

| Exclude | Where it belongs |
|---|---|
| Platform tutorials, architecture deep dives, code | Guides |
| Raw TPS, fee and TVL numbers without context | Guides (dated and sourced) or nowhere |
| Superlatives ("largest", "fastest-growing", "standard") without a source and date | Nowhere |
| Company counts ("1,000+ projects", "11 years") | Nowhere until verified |
| Client claims (e.g., "we build … for clients targeting Asian markets") | Needs confirmation; guides only |
| "What is blockchain" explanation | /technologies/what-is-blockchain |
| Service scope, pricing, timelines | Service pages |
| Use-case routing | /solution |

## 10. Length

About 1,600–2,000 words: 11 cards at roughly 70–90 words each, plus a short type table, a how-to-choose section, a measurement section and comparison links. That is enough to compare without turning into tutorials. The current page is about 760 words of mostly unsupported figures.
