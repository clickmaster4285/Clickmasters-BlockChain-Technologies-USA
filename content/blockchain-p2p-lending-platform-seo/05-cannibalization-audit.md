# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/services.ts`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/case-studies.js`, `data/listicles.js`, `data/faqs.js`, `data/glossary.js`, all registered content pages (`scripts/content-pages/pages.mjs`), and `config/content-redirects.json` (no lending, loan or credit keys).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| Any "defi-lending" service (`/services/defi-lending-protocol-development`, the legacy link target) | Does not exist in any data file or registered page | No twin |
| `/services/defi-development-company` (registered) | Owns "lending protocol development", "DeFi lending platform development company", lending markets (its 03 file) | Different product: pooled, over-collateralized crypto money markets. This page lends to identified borrowers on credit, through a bank, with notes. Linked from the key points, the comparison H2 and Related; DeFi head terms kept off title/H1/meta |
| `/case-studies/case-study-defi-lending-protocol` | DeFi lending case study ($48M TVL, Arbitrum) | Different intent (case study, DeFi). **Not linked**: its title states "$48M TVL, Zero Bad Debt" and its JSON carries no "illustrative" label (owner decision, file 10 §6) |
| `/industries/blockchain-development-fintech` (registered) | Owns crypto-backed lending for fintechs; its 05 file lists this page as the P2P build page and links here | Complementary. Linked from key points and Related |
| `/industries/blockchain-development-finance` | Banks and asset managers | Related only |
| `/services/private-credit-tokenization` (legacy) | Tokenized private credit funds and debt tokens | Institutional fund product; linked in Related |
| `/services/asset-tokenization-multi-tranche-architecture` (registered) | Loan tapes, servicer, waterfalls for tranches | Linked for pooled loans sold in classes; this page does not cover waterfalls |
| `/comparison/defi-vs-cefi`, `/comparison/defi-vs-traditional-finance` | DeFi vs centralized finance in general | Different topic; not linked |
| How-tos (`how-to-build-defi-protocol`, `how-to-launch-defi-protocol`) | DeFi protocols | No crypto lending how-to exists |
| `data/costs.ts` | No lending or P2P cost page; `defi-development-cost` prices DeFi protocols | No price on this page |
| `/services/flash-loan-attack-simulation` | DeFi security | Unrelated |

## Keyword ownership

| Keyword | Owner |
|---|---|
| P2P lending platform development, blockchain P2P lending platform, marketplace lending platform, loan notes, P2P servicing and collections, P2P lending regulations | **This page** |
| DeFi lending protocol / platform development, lending markets | `/services/defi-development-company` |
| DeFi lending case study | DeFi lending case study |
| crypto-backed loans for fintechs | Fintech industry page |
| private credit tokenization | Private credit page |
| tranche waterfalls | Multi-tranche page |

## Inbound links

Before: `/industries/blockchain-development-fintech` ("P2P lending platform") and the `/services` listing card. Recommended additions are in file 09 (not applied).

## Duplicate entries

One `data/services.ts` entry (checked). It is shadowed by the content page once registered; the file is not edited.
