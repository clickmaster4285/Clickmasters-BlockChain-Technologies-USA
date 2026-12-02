# 02 — Competitor Research

**Research and access date:** 2 December 2026.
**Method:**
- Web searches (US results; observations are qualitative only) for "blockchain platforms", "blockchain technologies", "how to choose a blockchain platform", "layer 1 vs layer 2 comparison", plus vendor queries.
- 21 pages read (9 development or consulting competitors, 12 technology organisations).

**Evidence rules:**
- All metrics and trust signals are **the publishers' own claims as stated**, not verified here.
- No ranking positions.
- Content is summarised for analysis, not for reuse.

**Notable 2026 changes:**
- `l2beat.com` now **301-redirects to ethbeat.org**, with the footer "ETHBEAT (formerly L2BEAT)".
- a16z crypto posts redirect to a16zfrontier.com.

---

## 1. Search observations

| Query | What was observed |
|---|---|
| blockchain platforms | Third-party listicles and directories (Built In, TechTarget "Top 9… 2026", G2, SourceForge, Nordic APIs, KnowledgeHut) and academic papers. **No development-company hub** |
| blockchain technologies | Informational and academic results (NIST, IBM, Cloudflare, Wikipedia, arXiv, Deloitte primer) |
| how to choose a blockchain platform | Alchemy guide; PixelPlex blog; Consensys "30 factors"; Infura; Blaize (Medium); TechTarget; academic frameworks |
| layer 1 vs layer 2 | Exchange and media explainers (Fortune, Binance Square, KuCoin, BeInCrypto). ethereum.org and ETHBEAT were not seen |
| "technologies we use" (vendor) | ScienceSoft, Yalantis, N-iX, Apriorit, ITRex, Toptal, SoluLab, Appinventiv; Itransition hub |

## 2. Development and consulting competitors

| # | Page / URL | Technologies and grouping | Selection criteria and decision support | Structure, FAQ, CTAs | Trust and evidence (claimed) | Gaps |
|---|---|---|---|---|---|---|
| 1 | **ScienceSoft** — https://www.scnsoft.com/technologies-menu/Blockchain (service page with a "Technologies & Tools We Use" section) | 18 networks, grouped by tooling layer (networks, cloud services, languages, testing tools). Still lists Terra (LUNA), POA Network, EOS, Fantom Opera, and AWS Managed Blockchain | Design decisions named (network type, consensus, fork vs from scratch); cost calculator. **No platform comparison** | 12 H2s; FAQ (payback, privacy, choosing a vendor); "Get a cost estimate" | ISO 9001/27001; partner tenure; testimonials; payback "12–18 months" | Stale list; no reasons to pick one chain over another |
| 2 | **Itransition** — https://www.itransition.com/blockchain ("…platforms we use") | 8 platforms, with implied groups | Per-platform metrics, e.g. Solana "4,704" TPS and "$0.00025"; Ethereum figures "as of August 2023" | FAQ covers network types and BaaS | "25+ years"; case studies | **Metrics dated 2023 and unsourced**; one figure garbled |
| 3 | **Itransition selection guide** — https://www.itransition.com/blockchain/smart-contract/platforms (13 Feb 2024) | 13 platforms | **The only competitor with a cross-platform grid**: execution environment, language, Turing completeness, permission type, consensus, TPS | "How to choose" H2; no FAQ | Trilemma graphic sourced | TPS mixes observed and theoretical figures (Solana "5,000–10,000… up to 710,000 in ideal conditions" alongside "65,000") |
| 4 | **PixelPlex** — https://pixelplex.io/services/blockchain/ | ~15 networks grouped by **partner status** (official partner, certified, core developer); **each network links to a dedicated landing page** | None for choosing a chain. The FAQ says buyers should ask "what they have shipped on the network you need, who audited it, and what support follows launch" | "Book a 30-min strategy call" | "47 Blockchain projects launched" vs "450+ completed projects"; "Zero critical exploits in seven years"; Clutch 4.9 | **Best hub-and-spoke architecture**; internally inconsistent figures |
| 5 | **PixelPlex blog** — https://pixelplex.io/blog/how-to-select-the-best-blockchain-platform/ (updated 29 Sep 2026) | ~19 platforms | 14 criteria (security, scalability, cost, ecosystem, decentralisation, compliance, adoption, sustainability, customisation, maturity, interoperability, upgradeability, confidentiality, tokenomics) | No table, no FAQ | Mostly unsourced metrics | Criteria not mapped to chains |
| 6 | **Innowise** — https://innowise.com/services/blockchain/ | "Hire developers" cards mixing a language (Solidity) with chains | None | "Talk to us" | "50+" projects; "virtually impossible to hack" | Absolute security claim |
| 7 | **SoluLab** — https://www.solulab.com/blockchain-development-company/ | Logo wall of 23, including Harmony and Klaytn (since rebranded); nav bucket "Layer 1 & 2" | Cost/timeline table by project type; no platform comparison | FAQ of 10 | "$0-Exploit Guarantee", "10x Faster…" | Overclaiming; stale entries |
| 8 | **Appinventiv** — https://appinventiv.com/blockchain-application-development/ | 18 platforms (incl. Fantom, EOS, Multichain); tech stack in 10 categories | One-sentence criteria ("product requirements, transaction volume, smart contract needs, privacy requirements, and network structure") | — | "99.9% Uptime", "30% Lower contract execution costs" (unsourced); sensible regulatory caveat | No comparison |
| 9 | **Blaize** — https://blaize.tech/ (#technologies section) | 16 chains, ungrouped | None | Contact | "25+ blockchains mastered" | Flat list |
| 10 | **LeewayHertz** — https://www.leewayhertz.com/blockchain-development-company/ | URL now serves **Enterprise AI** content | — | — | — | A former ranking blockchain page has been repurposed |

## 3. Technology organisations

| # | Page / URL | Coverage and grouping | Decision support and methodology | Notes |
|---|---|---|---|---|
| 11 | **ethereum.org Layer 2** — https://ethereum.org/en/layer-2/ (updated 1 Dec 2026) | Ethereum networks (ZKsync Era, Optimism, Base, Linea, Starknet, Scroll, Unichain, Arbitrum One…) | FAQ including "Are all these networks safe?" (advises due diligence and starting small) | Fee figures shown without date or source |
| 12 | **ethereum.org Explore networks** — https://ethereum.org/en/layer-2/networks/ | 11 networks; filters for wallet support and maturity | **Published maturity tiers:** Robust = Stage 2 and ≥$1B TVL; Maturing = Stage 1, ≥$150M and 6+ months; Developing/Emerging = Stage 0 with ETHBEAT risk score. Cites ETHBEAT and growthepie | Value column unlabelled, no timestamp |
| 13 | **ETHBEAT (formerly L2BEAT) summary** — https://ethbeat.org/scaling/summary | Rollups, validiums and optimiums, others | Columns: risks, proof system, **stage**, value secured (7D), **UOPS** (7D). Example: Base Chain Stage 1, $13.45B; Arbitrum One Stage 1, $8.23B. Caveat: "stages do not reflect project security" | Machine-readable versions available |
| 14 | **ETHBEAT risk analysis** — https://ethbeat.org/scaling/risk | Same set | State validation, data availability, exit window, sequencer failure, proposer failure | **The gold standard for falsifiable comparison fields** |
| 15 | **QuickNode chains** — https://www.quicknode.com/chains | "75 chains across 131 networks" | **Facets: L1/L2, EVM/non-EVM**, product, testnets | A model for faceted navigation; no performance claims |
| 16 | **Alchemy** — https://www.alchemy.com/overviews/how-to-choose-a-blockchain (Apr 2023) | 6 chains | 7 questions: throughput, developer resources, go-to-market, language, incentives, tools, security and finality | **Stale data** (e.g., "Ethereum blocks last 15 seconds"; post-Merge slots are 12 s) |
| 17 | **Consensys "30 technical factors"** — https://consensys.com/blog/30-blockchain-platform-technical-factors (Mar 2020) | Ethereum vs Corda examples | 30 factors in 3 groups (DevOps/network/protocol; developer experience; user control/performance/privacy) | The most complete criteria vocabulary; dated |
| 18 | **LF Decentralized Trust projects** — https://www.lfdecentralizedtrust.org/projects | 22 projects; lifecycle (Graduated/Incubating) and technology tags; "project matrix" | Lifecycle status as a maturity signal | Reference taxonomy for permissioned/enterprise projects |
| 19 | **Chainspect** — https://chainspect.app/ | "50+ Networks", "100+ Metrics" | Real-time TPS, block time, finality, Nakamoto coefficient, developer activity | Homepage lacks methodology and doesn't separate observed from theoretical TPS |
| 20 | **Electric Capital Developer Report** — https://www.developerreport.com/ (charts May 2026) | Ecosystem developer counts | Open data via the crypto-ecosystems repo | Figures not captured (rendered client-side) |
| 21 | **a16z State of Crypto 2025** — https://a16zfrontier.com/posts/article/state-of-crypto-report-2025/ (22 Oct 2025) | Ecosystem-level claims (e.g., "Ethereum, combined with its L2s, was the top destination for new developers in 2025"; average L2 cost "under one cent") | Extensive disclosures (holdings, unverified third-party data) | A model for disclosure practice |

## 4. Patterns

- **Grouping:**
  - Competitors mostly use **flat logo walls**.
  - Where they do group, it is by tooling layer, partner status or a vague "Layer 1 & 2".
  - **No competitor groups explicitly by network model (public/permissioned), VM (EVM/non-EVM) or layer.**
  - Technology organisations do use explicit facets: layer, VM, proof system, maturity tier, lifecycle.
- **Comparison fields:**
  - Competitors use consensus, language, TPS, fee and block time, mostly **unsourced and undated**.
  - Organisations use stage, maturity, value secured, UOPS, data availability, exit window, sequencer failure, wallet support, Nakamoto coefficient and developer counts, with **disclosed methodology and time windows**.
- **Metric quality:**
  - Competitor TPS figures mix theoretical and observed values.
  - Several guides are years old (Alchemy 2023, Consensys 2020).
  - Self-claims are inconsistent (PixelPlex).
  - Absolute security claims are common.
- **Freshness:**
  - Logo walls still list defunct or rebranded networks (Terra, POA, EOS, Fantom Opera, Harmony, Klaytn).
  - No competitor hub shows a "last reviewed" date.

## 5. Opportunities for ClickMasters `/technologies`

| # | Opportunity | Why |
|---|---|---|
| O1 | **Group by network model** (Ethereum and L2s · other public networks · appchain frameworks · permissioned ledgers), with VM and language noted per card | No competitor does this; it mirrors the first architecture decision |
| O2 | **Consistent, verifiable comparison fields** (type, execution environment/languages, security model, finality behaviour, fit, watch-for) instead of raw TPS | Avoids the stale-metric trap; follows the ETHBEAT and ethereum.org approach |
| O3 | **Cite live sources for metrics** (ETHBEAT, DefiLlama, official docs) with a "last reviewed" date | Freshness signal no competitor hub has |
| O4 | **A "how to read the numbers" section** (theoretical vs observed TPS; finality layers; dated fees; TVL caveats; "stages ≠ security") | No competitor explains measurement context |
| O5 | **Status notes** for deprecated or renamed products (e.g., Immutable X, Polygon zkEVM, Avalanche subnets → L1s, Hyperledger → LF Decentralized Trust, L2BEAT → ETHBEAT) | Competitors list defunct networks |
| O6 | **Link to the site's existing pairwise comparison pages** | Competitors lack this depth; ClickMasters already has about 20 such pages |
| O7 | **Evidence, not logos.** Only add "what we've shipped on this platform" where the client can verify it | Matches what buyers are told to ask for |
| O8 | **A short how-to-choose sequence plus the database alternative** | Decision support is scattered or dated elsewhere |

## 6. Sources (accessed 2 Dec 2026)

**Read:**
1. https://www.scnsoft.com/technologies-menu/Blockchain
2. https://www.itransition.com/blockchain
3. https://www.itransition.com/blockchain/smart-contract/platforms
4. https://pixelplex.io/services/blockchain/
5. https://pixelplex.io/blog/how-to-select-the-best-blockchain-platform/
6. https://innowise.com/services/blockchain/
7. https://www.solulab.com/blockchain-development-company/
8. https://appinventiv.com/blockchain-application-development/
9. https://blaize.tech/
10. https://www.leewayhertz.com/blockchain-development-company/
11. https://ethereum.org/en/layer-2/
12. https://ethereum.org/en/layer-2/networks/
13. https://ethbeat.org/scaling/summary (redirected from l2beat.com)
14. https://ethbeat.org/scaling/risk
15. https://www.quicknode.com/chains
16. https://www.alchemy.com/overviews/how-to-choose-a-blockchain
17. https://consensys.com/blog/30-blockchain-platform-technical-factors
18. https://www.lfdecentralizedtrust.org/projects
19. https://chainspect.app/
20. https://www.developerreport.com/
21. https://a16zfrontier.com/posts/article/state-of-crypto-report-2025/

**Not usable:**
- https://defillama.com/chains (403)
- https://www.alchemy.com/chains (404)
- https://www.rapidinnovation.io/blockchain-development-company (404)
- 4ire.labs (DNS failure)
- Coinbase docs supported-networks page (generic landing page)
