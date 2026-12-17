# 05 — Cannibalization Audit

**Date:** 3 December 2026. Pages checked on the live site (HTTP 200, titles and meta fetched) and in their source data (`data/services.ts`, `data/industries.js`, `data/news.js`). **No page other than this industry entry was edited.**

## 1. Related pages

| Page | Live title / H1 | Overlap with this page | Notes |
|---|---|---|---|
| `/services/blockchain-development-insurance` | "Blockchain for Insurance \| Clickmasters" / H1 "Blockchain for Insurance" | **High.** Same intent and topics (parametric, fraud, reinsurance, plus certificates of insurance); repeats the live industry page's FAQ "What is parametric insurance and how does blockchain enable it?" **word for word** | Carries unsourced figures: "Payout in 4 hours vs 60–90 days", "No claims adjuster required (zero claims processing cost)", "Fraud reduction ROI: 10–15% of premiums", "30–90 day settlement → hours", "Reconciliation disputes eliminated", COI "days → seconds" |
| `/services/blockchain-insurance-solutions` | "Blockchain for Insurance Companies \| Clickmasters" | **Medium–high.** Parametric crop contract code, multi-carrier fraud network | "Insurance fraud costs the US industry $80B+ annually" (the old 1995 P&C-only estimate); FAQ says a hash "is not PII under CCPA or HIPAA because it is non-reversible" (wrong for small-value inputs; see the reference architecture H3 on keyed fingerprints). The slug is defined **twice** in `data/services.ts` (lines ~3350 and ~4758). Its `internalLinks` lists `/blockchain-parametric-insurance/`, which is not in the 521-path sitemap |
| `/services/blockchain-insurance-claims-processing` | "Blockchain for Insurance Claims Processing \| Clickmasters" | **Medium.** Subrogation contract code; fraud FAQ | Its fraud FAQ is accurate (duplicates only; not staged accidents or inflated estimates) and consistent with the new page |
| `/services/enterprise-blockchain-insurance` | "Enterprise Blockchain for Insurance \| Clickmasters" | **Medium.** Parametric, fraud and reinsurance architecture | Says "AXA, Lemonade, and Etherisc have deployed live parametric products" without noting that AXA fizzy closed in 2019; "average settlement 45–60 days" unsourced. Its B3i FAQ is broadly accurate |
| `/news/defi-insurance-2025` | "DeFi Insurance in 2025 \| Clickmasters" | Low. On-chain cover for smart contract risk | Different market; linked from Related Services with that distinction stated |
| `/industries/blockchain-development-agriculture` | Industry page | Low–medium. Mentions "parametric crop insurance contracts" | Crop and weather programs linked from the parametric H3; this page does not target crop keywords |
| `/industries/blockchain-development-healthcare` | Industry page (finished) | Low. Health claims and prior authorization | Healthcare page already links here for insurer-side products. Medical billing was removed from this page's claims example to avoid overlap |
| `/industries/blockchain-development-finance` | Industry page (finished) | Low. Payments, stablecoins, tokenization | Linked from Related Services |
| `/services/asset-tokenization-platform` | Service page | Low. Tokenization mechanics | Linked from the ILS H3 |
| `/comparison/blockchain-oracle-comparison`, `/process/blockchain-oracle-integration` | Comparison / process | Low. Oracle mechanics | Linked from the oracle H3 |
| `/case-studies/...` | — | **None.** No insurance, parametric, crop or reinsurance case study exists in the sitemap or `data/case-studies.js` | The live page's crop "case study" had no published counterpart and was not labelled illustrative; it was removed |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | Why |
|---|---|---|
| blockchain development for insurance; blockchain insurance development company | **This page** | Industry landing page; exact slug match |
| blockchain for insurance (services overview) | `/services/blockchain-development-insurance`, **pending decision** | Same intent as this page (see §3) |
| blockchain insurance claims processing; subrogation smart contract | `/services/blockchain-insurance-claims-processing` | Code-level detail; this page summarizes and links |
| enterprise insurance blockchain architecture; reinsurance settlement architecture | `/services/enterprise-blockchain-insurance` | Architecture depth; this page links from the reinsurance H3 |
| multi-carrier fraud network code | `/services/blockchain-insurance-solutions` | Code; this page covers the business case and limits |
| parametric insurance blockchain (business, regulation, payout flow) | **This page** | No other page covers licensing, basis risk or OFAC |
| tokenized ILS / tokenized cat bonds | **This page** (business and regulatory), `/services/asset-tokenization-platform` (build) | No other page covers ILS |
| DeFi insurance | `/news/defi-insurance-2025` | Different market |
| crop insurance blockchain | `/industries/blockchain-development-agriculture` | Vertical owner |

## 3. Decisions per overlap

1. **`/services/blockchain-development-insurance`.** Pages have the same search intent. Recommendation: either 301 it to this industry page, or reposition it as a short "insurance engagements and deliverables" page that links here, removes the duplicated FAQ and removes the unsourced figures listed in §1. This page links to it once ("Blockchain for insurance services") so it is not orphaned. Not edited by this task.
2. **`/services/blockchain-insurance-solutions`.** Keep as a code-level page but correct the "$80B+" figure (the current Coalition estimate is $308.6B all lines, $45B P&C) and the "hash is not PII" FAQ. Resolve the duplicate slug definition in `data/services.ts` and the `/blockchain-parametric-insurance/` internal link. Not edited.
3. **`/services/blockchain-insurance-claims-processing`.** Different depth (code). Keep; linked from the subrogation H3.
4. **`/services/enterprise-blockchain-insurance`.** Keep as the architecture page; correct the AXA "deployed live" sentence to note fizzy closed in 2019, and source or remove "45–60 days". Linked from the reinsurance H3.
5. **No new pages recommended.** The parametric, ILS and regulatory topics fit on this page.

## 4. What stays on this page vs what is linked

- **Stays:** definition, deployments and failures, failure modes, all use cases at business level with limits, payout flow, on/off-chain split, platform choice, US regulation, method, cost, fit, comparison, FAQs.
- **Linked out:** contract code (claims processing, enterprise insurance services), oracle mechanics, tokenization build, crop programs (agriculture), DeFi cover (news), cost line items (cost guides).
