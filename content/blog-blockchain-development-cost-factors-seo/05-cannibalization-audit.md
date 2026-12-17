# 05 — Cannibalization Audit

**Prepared:** 5 December 2026

## 1. Related pages and handling

| Page | Relationship | Handling on the post |
|---|---|---|
| `/cost/blockchain-development-cost` | **Owner** of "blockchain development cost", "how much does blockchain development cost", "blockchain project cost", "blockchain developer rates" (its `primaryKeyword` / `secondaryKeywords` in `data/costs.ts`) | Linked 3× ("blockchain development cost guide" in the intro, "full price ranges by project type" in the factors section, "how to read a proposal" in the checklist). Its price table, phase percentages, red-flag list, build-vs-buy table and case study are **not** repeated |
| `/cost/smart-contract-development-cost` | Owns smart contract and audit cost | Linked from the token budget and the audit row |
| `/cost/web3-development-cost` | Owns dApp cost | Linked from the dApp budget |
| `/cost/enterprise-blockchain-cost` | Owns enterprise cost | Linked from the enterprise budget |
| `/cost` hub | Index of cost guides | Linked in Related |
| `/calculators/blockchain-development-cost-estimator` | Interactive estimate | Linked in the checklist and closing CTA |
| `/calculators/blockchain-gas-calculator`, `/listicles/how-to-calculate-blockchain-gas-costs` | Gas | Linked from the gas row of the running-cost section |
| `/howto/how-to-choose-blockchain-development-company` | Vendor selection | Linked from the checklist (compare quotes) |
| `/process`, `/process/blockchain-architecture-design`, `/process/smart-contract-audit-process`, `/services/blockchain-qa-testing-strategy` | Phases, architecture, audit, testing | Linked where the cost-cutting tactics mention each |
| Six service pages (user anchors) | Commercial targets | See file 09 §3 |
| Three blogs | Cluster | Cross-linked in Related; "how to choose the right blockchain" linked from the chain factor |

## 2. Overlap decision

The requested H1 contains the cost page's head term. Three measures keep the two pages apart:

1. **Different intent target.** The cost page answers "how much" with a table. The post answers "what decides the number, how do I pay for it and what will it cost to run", which are planning questions.
2. **Metadata avoids the head term.** SEO title "Blockchain Cost Factors & Pricing Models" and a slug ending in `-cost-factors`. The head term appears in the H1 (user's title) and once in the first paragraph, as a link to the cost page.
3. **No duplicated blocks.** The post's driver table is a compressed "direction + example add-on" view; the cost page keeps the narrative drivers.

If the post starts ranking for "blockchain development cost" above the cost page (check Search Console after 6–8 weeks), shorten the H1 to "Blockchain Cost Factors, Pricing Models and Budgets" and keep the requested title as the intro's first sentence.

## 3. Keyword-to-page ownership

| Keyword | Owner |
|---|---|
| blockchain development cost; how much does blockchain development cost; blockchain project cost; blockchain developer rates; cost to build blockchain | `/cost/blockchain-development-cost` |
| smart contract development cost; smart contract audit cost | `/cost/smart-contract-development-cost` |
| web3 / dapp development cost | `/cost/web3-development-cost` |
| enterprise blockchain cost | `/cost/enterprise-blockchain-cost` |
| **blockchain development cost factors; factors affecting blockchain development cost; blockchain development pricing (models); fixed price vs time and materials blockchain; blockchain project budget; blockchain total cost of ownership; blockchain maintenance cost; hidden costs of blockchain development; reduce blockchain development cost** | **This post** |
| the six service anchors | the six service pages (links only) |

## 4. Price and timeline consistency (every figure on the post)

| Figure on the post | Source page (live, 5 Dec 2026) | Status |
|---|---|---|
| ERC-20 with vesting + governance: dev $12,000–$25,000, audit $8,000–$15,000, total $20,000–$40,000 | `/cost/smart-contract-development-cost` contract-type table | Identical |
| Escrow / conditional payment: dev $12,000–$30,000, audit $8,000–$18,000, total $20,000–$48,000 | same | Identical |
| Simple contracts 4–8 weeks; complex protocol systems 10–20 weeks | same, table note | Identical |
| Re-audit per upgrade $5,000–$20,000; oracle feeds $500–$3,000/month; on-chain alerts $200–$1,000/month | same, FAQ on ongoing cost | Identical |
| Oracle-dependent contracts add $5,000–$20,000 to audit scope | same | Identical |
| Audit by size: single simple $5,000–$12,000 … large protocol $80,000–$150,000+ | same, audit table | Identical (only the two ends used) |
| Focused dApp: dev $40,000–$90,000, audit $12,000–$25,000, total $52,000–$115,000, 10–16 weeks | `/cost/web3-development-cost` scope table | Identical |
| Social login wallet +$8,000–$20,000; mobile app (iOS + Android) +$60,000–$140,000; The Graph subgraph +$10,000–$30,000; extra chain +$10,000–$25,000; KYC compliance +$20,000–$50,000; account abstraction $15,000–$40,000 | same, add-ons and FAQ | Identical |
| Subgraph query costs $50–$500/month | same, FAQ | Identical |
| Enterprise use-case assessment $15,000–$30,000, 2–4 weeks; focused pilot $100,000–$200,000 incl. audit, 12–18 weeks | `/cost/enterprise-blockchain-cost` scope table | Identical |
| SAP integration +$40,000–$100,000 | same, integration list | Identical. Timeline "+8–16 weeks" from the same page's integration table (used in the industries blog) |
| Maintenance 15–25% of initial development cost per year | `/cost/blockchain-development-cost` FAQ "What ongoing costs…" | Identical |
| Node hosting / provider fees $500–$5,000/month | same FAQ | Identical (shown next to third-party list prices) |
| Architecture and scoping sprint $8,000–$20,000 | `/process` "What Each Phase Costs" | Identical; marked `[CONFIRM: phase prices]` on /process but already published there and used in two earlier blogs |
| White-label $40,000–$150,000, 8–16 weeks; custom $80,000–$600,000+, 16–40 weeks | `/cost/blockchain-development-cost` build vs buy | Identical |

## 5. Conflicts found (not resolved; shared files)

1. **Integration share**: `/cost/blockchain-development-cost` says 25–40% in the drivers section and 30–40% in "What inflates cost" on the same page; `/cost/enterprise-blockchain-cost` says 30–50%. Not used on the post.
2. **Multi-chain uplift**: `/cost/blockchain-development-cost` says +15–25% per chain (drivers) and +15–30% (FAQ); `/cost/web3-development-cost` gives a flat +$10,000–$25,000. Post uses the flat web3 figure only, attributed to dApps.
3. **Mobile app add-on**: +$60,000–$150,000 (`/cost/blockchain-development-cost`) vs +$60,000–$140,000 (`/cost/web3-development-cost`). Post uses the web3 figure because the sample budget is a dApp.
4. **Support retainer**: $3,000–$15,000/month (`/cost/blockchain-development-cost`), $5,000–$15,000/month (`/cost/enterprise-blockchain-cost`) and "from $5,000 a month" (`/process`, previously rejected as a claim). Post gives no monthly support price; it uses the 15–25% annual maintenance rule.
5. **"Ethereum ecosystem has lost over $6 billion to smart contract exploits"** (`/cost/smart-contract-development-cost`) is unsourced and undated. Post uses Chainalysis's dated figure instead (file 06).
6. **Unapproved claims on the cost pages**: "Fixed-scope proposals — no surprise invoices" (trust bar), illustrative case studies presented as client results ("US fintech… saved $106,000", "$1.4M annual saving", "$68,000 escrow"). Not used.
7. Carried from earlier packages: wallet integration $17K–$45K vs $17K–$40K; ERC-721 $14K–$30K vs $14K–$32K; /process PoC 3–6 vs 4–10 weeks; enterprise pilot 12–18 vs 12–20 weeks.
