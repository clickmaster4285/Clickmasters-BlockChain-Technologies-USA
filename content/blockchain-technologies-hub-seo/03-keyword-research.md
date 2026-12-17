# 03 — Keyword Research

**Research date:** 2 December 2026

## Method and metric availability

- **Search volume, keyword difficulty and CPC are unavailable.** No keyword-metrics tool was available in this session; the Ubersuggest connector is not authorised. Every metric cell below says **"Unavailable"**. Nothing is estimated.
- **Evidence used:**
  - live web searches on 2 Dec 2026 (US results) to see which result types rank and what intent they serve;
  - ClickMasters sitemaps and titles, to measure overlap;
  - competitor hub labels (file 02).
- **Action item:** pull Search Console queries for `/technologies`, the 12 guides and the comparison pages before finalising.

## 1. SERP observations (2 Dec 2026)

| Query | Observed results | Intent |
|---|---|---|
| blockchain technologies | NIST publications, Wikipedia, IBM "What is blockchain?", Cloudflare, academic taxonomies (arXiv), Deloitte technical primer, ACM | **Informational** (what the technology is). Not a platform-selection SERP |
| blockchain platforms comparison for development | arXiv comparative study of 65 platforms, academic theses, Nordic APIs "Comparing 10…", TechTarget "Top 9 smart contract platforms to consider in 2026", G2 category, agency blogs | **Comparison / commercial investigation** |
| which blockchain should I build on, layer 1 vs layer 2 | Helius "L1 vs L2 landscape", Arbitrum enterprise blog, Chainstack docs "how to choose the right blockchain network", Alchemy, Crossmint, Fortune | **Comparison / informational** (developer and product decision) |

**Takeaways**
1. "Blockchain technologies" (the current title term) is mostly an **educational** query, and the results are led by NIST, IBM and Wikipedia. A development-company hub is a poor match for it.
2. Selection intent sits with **"blockchain platforms"**, **"blockchain platform comparison"** and **"how to choose a blockchain"**. These SERPs are thinner and mix academic, agency and protocol content, which leaves room for a well-sourced hub.
3. Layer 1 vs layer 2 is a strong sub-intent, and ClickMasters already has `/comparison/layer1-vs-layer2-blockchain`. The hub should link to it, not compete with it.

## 2. Primary keyword candidates

| Keyword | Intent | Volume | KD | Source / date | Fit and overlap |
|---|---|---|---|---|---|
| blockchain technologies | Informational | Unavailable | Unavailable | SERP, 2 Dec 2026 | Matches the current title, but the SERP is educational; `/technologies/what-is-blockchain` competes |
| **blockchain platforms** | Commercial investigation / comparison | Unavailable | Unavailable | SERP, 2 Dec 2026 | Matches the selection purpose; no other ClickMasters page targets it |
| blockchain platform comparison | Comparison | Unavailable | Unavailable | SERP | Good secondary; `/comparison` hub and pairwise pages overlap partly |
| how to choose a blockchain platform | Informational / decision | Unavailable | Unavailable | SERP (consulting project) | Good as an H2 |
| blockchain technology stack | Commercial / navigational | Unavailable | Unavailable | Current eyebrow text | Weak demand signal; developer jargon |
| best blockchain for development | Comparison | Unavailable | Unavailable | — | "Best" framing conflicts with honest guidance |

**Recommendation: primary keyword `blockchain platforms`**, phrased on the page as "blockchain platforms compared" or "choosing a blockchain platform".
- It matches the hub's selection purpose.
- It is distinct from the education page (`what-is-blockchain`), the solutions hub ("blockchain solutions"), consulting ("blockchain consulting services") and development services.
- It also covers the URL `/technologies` semantically.
- **Secondary:** "blockchain platform comparison", "how to choose a blockchain platform", "blockchain technologies" (retained in the H1/intro for continuity).
- Validate with Search Console once data is available.

## 3. Secondary and supporting keywords

| Keyword | Group | Intent | Volume | KD | Placement |
|---|---|---|---|---|---|
| blockchain platform comparison | Comparison | Comparison | Unavailable | Unavailable | H2 / comparison table |
| how to choose a blockchain platform | Selection | Informational | Unavailable | Unavailable | H2 "How to choose" |
| layer 1 vs layer 2 | Architecture | Comparison | Unavailable | Unavailable | Group intro → /comparison/layer1-vs-layer2-blockchain |
| public vs permissioned blockchain | Architecture | Comparison | Unavailable | Unavailable | Group intro → network-type comparison |
| EVM compatible chains | Technical | Informational | Unavailable | Unavailable | Comparison field "Execution environment" |
| Ethereum layer 2 networks | Category | Informational | Unavailable | Unavailable | Group heading |
| application-specific blockchain / appchain | Category | Informational | Unavailable | Unavailable | Group heading |
| enterprise blockchain platform / permissioned DLT | Category | Commercial | Unavailable | Unavailable | Group heading |
| smart contract languages (Solidity, Rust) | Technical | Informational | Unavailable | Unavailable | Comparison field |
| blockchain transaction finality / throughput / fees | Technical | Informational | Unavailable | Unavailable | "Reading the numbers" section |

## 4. Platform and comparison terms (owned by guides or comparison pages; route only)

| Term | Owner |
|---|---|
| ethereum development / ethereum blockchain development | /technologies/ethereum-blockchain-development |
| solana development | /technologies/solana-development |
| polygon development | /technologies/polygon-blockchain-development |
| arbitrum development | /technologies/arbitrum-development |
| base blockchain development | /technologies/base-blockchain-development |
| bnb chain development | /technologies/bnb-chain-development |
| avalanche development | /technologies/avalanche-blockchain-development |
| cosmos sdk development | /technologies/cosmos-blockchain-development (service: /services/cosmos-sdk-appchain-development) |
| immutable x / immutable zkevm development | /technologies/immutable-x-development |
| polkadot development / substrate | /technologies/polkadot-development |
| hyperledger fabric development | /technologies/hyperledger-development (service: /services/hyperledger-fabric-network-setup) |
| what is blockchain | /technologies/what-is-blockchain |
| ethereum vs solana | /comparison/ethereum-vs-solana (duplicate: /comparison/ethereum-vs-solana-dapp) |
| hyperledger fabric vs ethereum | /comparison/hyperledger-fabric-vs-ethereum (duplicates: /comparison/ethereum-vs-hyperledger, …-enterprise) |
| arbitrum vs optimism vs base | /comparison/arbitrum-vs-optimism-vs-base |
| zksync vs arbitrum vs optimism | /comparison/zksync-vs-arbitrum-vs-optimism |
| hedera vs solana vs avalanche | /comparison/hedera-vs-solana-vs-avalanche |
| hyperledger vs corda | /comparison/hyperledger-vs-corda |
| hardhat vs foundry | /comparison/hardhat-vs-foundry |
| layer 1 vs layer 2 | /comparison/layer1-vs-layer2-blockchain |

## 5. Long-tail and question queries

| Query | Intent | Volume | Hub treatment |
|---|---|---|---|
| how to choose a blockchain platform for my project | Decision | Unavailable | "How to choose" section |
| should I build on layer 1 or layer 2 | Decision | Unavailable | Group intro + link |
| is Solana or Ethereum better for my app | Comparison | Unavailable | Link to the comparison page; no verdict on the hub |
| what is an appchain | Informational | Unavailable | One line in the group intro |
| public or permissioned blockchain for enterprise | Decision | Unavailable | One line + link |
| why TPS numbers are misleading | Informational | Unavailable | "Reading performance numbers" section |
| do I need a blockchain at all | Decision | Unavailable | Link to consulting and the database comparison |
| which blockchain has the lowest fees | Comparison | Unavailable | Explain fee variability; link to guides |

## 6. Intent classification

| Intent | Keywords | Owner |
|---|---|---|
| Comparison / selection (hub) | blockchain platforms; blockchain platform comparison; how to choose a blockchain platform | **/technologies** |
| Informational (education) | what is blockchain; blockchain technology explained | /technologies/what-is-blockchain |
| Platform-specific | [platform] development | Individual guides |
| Pairwise comparison | X vs Y | /comparison/* |
| Commercial (build) | blockchain development services; hire blockchain developer | /services/blockchain-development-services; /hire |
| Commercial (advice) | blockchain consulting services | /services/blockchain-consulting |
| Navigational (problems) | blockchain solutions | /solution |
| Tools | hardhat vs foundry, tools | /tools, /comparison/hardhat-vs-foundry |

## 7. Keyword map (overlap prevention)

| Page | Owns | Must not target |
|---|---|---|
| **/technologies** | blockchain platforms (compared / how to choose) | "what is blockchain"; "[platform] development"; "blockchain development services"; "blockchain solutions" |
| /technologies/what-is-blockchain | what is blockchain | platform comparison |
| /technologies/[platform] | [platform] development | generic "blockchain platforms" |
| /comparison/* pairwise | X vs Y | the generic hub term |
| /comparison (hub) | blockchain comparisons (all topics) | "blockchain platforms" as title lead |
| /services/blockchain-development-services | blockchain development services | — |
| /services/blockchain-consulting | blockchain consulting services | — |
| /solution | blockchain solutions | — |
| Technology-specific service pages (/services/cosmos-sdk-appchain-development, /services/hyperledger-fabric-network-setup) | specific build services | guide-level "[platform] development" terms. **Overlap with the guides; recommend distinct intents (guide = overview, service = engagement scope)** |
| /tools, /glossary, /resources | tool and reference terms | — |

**Anchor rules:**
- Link to each guide with "[Platform] development guide" or "[Platform] guide". Don't use "blockchain platforms" to point at any page other than `/technologies`.
