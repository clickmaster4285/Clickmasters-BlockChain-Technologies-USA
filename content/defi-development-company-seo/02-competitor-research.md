# 02 — Competitor Research

**Researched:** 4 December 2026, using US web search and page fetches. No volume or SERP-feature tool was available (Ubersuggest needs re-authorization), so "top results" means the first relevant organic results the search tool returned. Treat the order as indicative.

Scoring rubric (same as file 10): intent 20, keyword/on-page 15, depth 15, E-E-A-T 15, structure/AEO 10, internal links 10, technical 5, conversion 5, freshness 5 = 100. Word counts are estimates from fetched body text.

## 1. SERP make-up (US)

| Query | Dominant page types | First results (as returned) | Notes |
|---|---|---|---|
| defi development company | Agency service pages (~90%), one Clutch directory | bairesdev.com/solutions/defi; pixelplex.io/services/defi-development-company; purrweb.com/services/defi-development; leewayhertz.com/defi-development-company; scnsoft.com/blockchain/defi (also Clutch, Redwerk, Vention, Netguru, Andersen, LimeChain, SoluLab, Rock'n'Block) | Purely commercial. Generalist shops rank beside crypto specialists |
| defi development services | Agency pages, one listicle, one guide | BairesDev; Vention; Netguru; ScienceSoft; PixelPlex | Effectively the same SERP as the head term |
| defi protocol development | Guides (~60%), academic (BIS, arXiv SoK, O'Reilly), service pages | dev.to Rock'n'Block steps; bis.org work1066; O'Reilly; arXiv 2404.11281; DashDevs blog | Builder-research intent; a service page needs real protocol depth to rank |
| defi smart contract development | Tutorials, Fiverr gigs, academic | DashDevs; O'Reilly; Packt; ethereum.org tutorial; Fiverr | Few agencies; room for a deep section |
| dex development company | Service pages and "top DEX companies" listicles | PixelPlex DEX; Merehead listicle; Rock'n'Block DEX; Innowise DEX | Separate DEX intent; link, do not compete |
| lending protocol development | Informational: XRPL lending docs, tutorials, Chainlink explainer | arXiv; xrpl.org; Coinmonks; chain.link article | Almost no agencies; a strong lending section can win variants |
| how much does it cost to build a defi protocol / defi development cost | Cost guides | alchemy.com cost guide; dev.to; Debut Infotech; Suffescom; Appinventiv | Owned by `/cost/defi-development-cost` (file 05) |

### SERP takeaways

- The head terms are a wall of near-identical agency pages. Few show prices, almost none cite sources, and most are lists of "we build DEX, lending, staking".
- Protocol-specific terms are held by guides, docs and papers, so a page with real mechanism, oracle and security depth can compete.
- Directories and listicles (Clutch, Gitnux, Morsoft) appear; listings there are an off-page lever.

## 2. Page-by-page analysis (14 pages)

### 2.1 SoluLab: "DeFi Development Company" (service), ~3,000–3,500 words, updated Aug 2026
- **H2s:** question-format sections on services, protocol types, AMM architecture, staking, 2026 market size, production requirements, build process, integrations, risks, case studies, cost, revenue models, team, 15 FAQs.
- **Prices:** DeFi platform $15K basic / $20K MVP / $25K white label / $50K+ advanced; DEX $20K–$50K+; timelines 6–24 weeks; external audit $15K–$60K.
- **Sourced:** Grand View Research, DefiLlama TVL ($71.77B June 2026), CryptoRank exploits. **Unsourced:** stablecoin supply, an FAQ loss figure that contradicts the body, team stats.
- **Strengths:** AEO-style H2s, oracles with staleness checks, MEV, invariant and fork testing, a named architect, many CTAs, case studies.
- **Weak:** prices implausibly low for audited protocol work; client logos without stated relationships; no US rules; no license discussion.
- **Score: 84** (18/13/12/10/9/8/4/5/5).

### 2.2 ScienceSoft: "DeFi Development" (service), ~2,500–3,000 words
- **Prices:** $50,000–$2,000,000+; MVP in 3+ months; payback 12–18 months (unsourced).
- **Strengths:** US entity, named US regulators (SEC, FINRA, NYDFS), cost calculator, strong internal linking.
- **Weak:** case studies are wallets/NFT, not DeFi protocols; no MEV, forking or economic modeling.
- **Score: 81** (17/13/11/11/7/9/4/5/4).

### 2.3 Protofire: "Perp DEX Development" (service, niche), ~2,300 words, reviewed Nov 2026
- **H2s:** who owns each layer; price feeds and the ESMA and CFTC statements; three routes to the contracts and the license for each; record; build; when Protofire does not fit; FAQ (7).
- **Prices:** none.
- **Sourced:** ESMA (24 Feb 2026), CFTC policy statement (29 May 2026), GMX license file, D8X, Pyth and Chainlink docs.
- **Strengths:** best E-E-A-T in the set; license-by-route analysis; an honest "when we do not fit" section. The model to beat on sourcing.
- **Weak:** no prices or timelines; perps only.
- **Score: 84** (15/12/14/14/9/8/4/3/5).

### 2.4 PixelPlex: "DeFi Development Services" (service), ~1,200 words
- **Claims:** 450+ projects, "2 unicorns" vs "3 unicorns", 17 vs 19+ years (internal contradictions); Mantra DAO $23M TVL (unsourced).
- **Strengths:** named DeFi case studies; mentions audits, bounty, multisig, oracles.
- **Weak:** thin, no FAQ, no prices, no date, no regulation.
- **Score: 68**.

### 2.5 Antier: "DeFi Infrastructure Development Company" (service), ~1,200 words, modified Nov 2026
- **On-page error:** title tag ends "for ppc"; typo "Unsiwap".
- **Strengths:** compliance tooling (KYT, Chainalysis/TRM/Elliptic), named audit partners, broad chain list.
- **Weak:** no oracles, MEV or modeling; no case studies in text.
- **Score: 63**.

### 2.6 Rock'n'Block: "DeFi Development" (service), ~1,100 words
- **Strengths:** named work (Rubic aggregator, Mezo), 3-month bug-fix warranty, a supporting blog cluster with prices.
- **Weak:** "6 years" vs "over 15 years"; gaming copy on a DeFi page; no FAQ, oracles, MEV or regulation.
- **Score: 62**.

### 2.7 Netguru (redirects to a generic blockchain page), ~1,000 words
- Ranks on brand authority and named clients (Solarisbank, Santander). No DeFi depth. **Score: 52**.

### 2.8 Innowise: "DeFi Development" (service), ~1,200 words
- About 330 words of unrelated BigCommerce copy (template error). No audits, oracles, MEV or FAQ. **Score: 50**.

### 2.9 LeewayHertz: "DeFi Development Company"
- A non-JS fetch returns only navigation and footer (~170 words); the body is client-rendered or removed. **Score: ~35** on what is visible.

### 2.10 Appinventiv: DeFi app cost guide, ~3,400 words, 25 Nov 2026
- Named author (VP Technology). $40K–$500K+. Generic; no MEV, forking or modeling. Competes with the cost guide, not this page. **Score: 78**.

### 2.11 Alchemy: blockchain app development cost guide, ~2,500 words, Oct 2025
- The most granular public cost breakdown (simple DeFi $40K–$100K; complex $200K–$500K+; yield aggregator year one $213K). Over a year old; advises delaying a full audit until traction. **Score: 81**. Cite it; do not try to outrank it here.

### 2.12 Chainlink: "Decentralized Lending Protocol" (education), ~1,900 words, Mar 2026
- Clear lending mechanics (LTV, thresholds, utilization curves, push vs pull oracles). Vendor education. **Score: 78**.

### 2.13 OpenZeppelin: "Security Audits" (security service), ~1,400 words
- 900+ audits since 2017; no prices. The auditor's side of the handoff. **Score: 78**.

### 2.14 Sherlock: "Smart Contract Audit Pricing: a Market Reference for 2026", ~1,500 words, updated 13 Nov 2026
- The clearest 2026 audit price bands and the audit → contest → bounty sequence. Vendor-authored. **Score: 80**.

**Not scored:** BairesDev (403), Blockchain App Factory (404), Debut Infotech and Suffescom cost blogs (403).

### Summary table

| Page | Type | Score |
|---|---|---|
| SoluLab | Service | 84 |
| Protofire (perps) | Service (niche) | 84 |
| ScienceSoft | Service | 81 |
| Alchemy | Cost guide | 81 |
| Sherlock | Audit pricing | 80 |
| Appinventiv | Cost guide | 78 |
| Chainlink | Reference | 78 |
| OpenZeppelin | Security service | 78 |
| PixelPlex | Service | 68 |
| Antier | Service | 63 |
| Rock'n'Block | Service | 62 |
| Netguru | Generic service | 52 |
| Innowise | Service | 50 |
| LeewayHertz | Service (body not rendered) | ~35 |
| **Clickmasters (live, before)** | Service | **27** (file 10) |

## 3. Gaps competitors leave (used in file 07)

1. **Mechanism design and simulation.** Nobody describes agent-based simulation of liquidations, interest-rate calibration or a parameter-setting process.
2. **Oracle design.** Providers are named, but nobody explains push vs pull, TWAP as a sanity check, staleness and deviation checks, or confidence intervals.
3. **Liquidations and bad debt.** No agency covers keepers, caps or bad-debt handling.
4. **MEV.** Only SoluLab, briefly.
5. **Admin keys and upgrades.** Nobody covers timelocks, guardian scope or reducing powers over time, although the two largest 2026 losses (Drift, Kelp DAO) were admin and verifier failures.
6. **Audit, contest and bounty sequencing.** Competitors say "we get audited"; none give the order with costs.
7. **Launch guardrails.** Caps, isolation and rate limits appear nowhere.
8. **US rules in 2026.** No competitor service page covers the SEC front-end statement, the CFTC perps actions, the Tornado Cash case or the broker rule repeal.
9. **Licenses for forks.** Only Protofire. Nobody covers Uniswap v4 BUSL, Aave V3 restrictions or Curve's all-rights-reserved code.
10. **Chain choice criteria.** Pages list chains without criteria.
11. **Post-launch operations and running costs.** Only Alchemy gives monthly figures.
12. **Prices that include the audit.** SoluLab's $15K–$50K tiers sit below the audit market (Sherlock: most DeFi audits $25K–$100K).
13. **Dated sources.** Loss statistics are undated or contradictory across the set.

## 4. Price quotes collected (4 December 2026)

| Source | Date | Product | Figure |
|---|---|---|---|
| SoluLab | Aug 2026 | DeFi platform / DEX | $15K–$50K+ / $20K–$50K+ |
| ScienceSoft | 2026 | DeFi software | $50K–$2M+ |
| Alchemy | Oct 2025 | Simple DeFi / complex | $40K–$100K / $200K–$500K+ |
| Appinventiv | Nov 2026 | DeFi app | $40K–$500K+ |
| Rock'n'Block blog | Mar 2025 | AMM / CLAMM / perps DEX | $15K–$40K / $30K–$90K / $50K–$100K+ |
| Sherlock | Nov 2026 | Audit, typical DeFi | $25K–$100K; re-audit $5K–$20K; Rust/Solana +25–40% |
| Zealynx | May 2026 | Audit, standard DeFi | $50K–$100K, 3–6 weeks |

No competitor priced lending, liquid staking or stablecoin protocols separately. The new page uses the site's cost guide table (file 05) and labels it as the company's own range.

## 5. URLs that could not be fetched

| URL | Result |
|---|---|
| leewayhertz.com/defi-development-company | Navigation and footer only |
| blockchainappfactory.com DeFi pages | 404 |
| bairesdev.com/solutions/defi | 403 |
| debutinfotech.com, suffescom.com cost blogs | 403 (snippets only) |
| support.uniswap.org v4 licensing article | 403; license verified from the GitHub LICENSE file instead |
| Reddit | No buyer-question threads surfaced in the search tool |
