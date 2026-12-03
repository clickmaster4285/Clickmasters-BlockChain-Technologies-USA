# 04 — Audience and Search Intent

**Date:** 3 December 2026
Labels used: **[Verified]** = supported by a cited source; **[Research finding]** = pattern observed in SERPs/competitors; **[Assumption]** = editorial judgement, not evidenced.

## 1. Search intent

- **Dominant intent: commercial investigation** [Research finding]. Commercial queries return agency and consultancy service pages (file 02). Searchers compare vendors and want scope, approach, cost and proof.
- **Secondary: informational support.** Close variants ("blockchain in finance", "how banks use blockchain") return explainers. The page needs enough explanation (definition, production examples, regulation) to be cited by answer engines, without becoming a generic explainer.
- **Transactional end-state:** a call or proposal request. Few searchers convert on first visit [Assumption]; the page should give a fit check and cost ranges so qualified buyers self-select.

## 2. Audiences

| Segment | Typical roles | Core job | What they need from the page |
|---|---|---|---|
| Commercial, custody and regional banks | Head of digital assets, payments/treasury ops, CTO, CRO | Settle faster, cut reconciliation, offer custody or tokenized deposits within supervisory expectations | Regulatory position (OCC/FDIC/Fed), integration with core, governance, risk evidence |
| Asset and fund managers | Product, ops, transfer agency, distribution | Tokenize fund shares, extend distribution, use shares as collateral | Transfer-agent integration, investor eligibility, SEC exemptions, platform choice (public vs permissioned) |
| Broker-dealers and capital-markets firms | Ops, collateral, repo desks | DvP, intraday repo, collateral mobility | Settlement model, liquidity impact vs netting, T+1 context |
| Payment service providers and payments infrastructure | Product, compliance | Stablecoin or deposit-token settlement, cross-border rails | GENIUS Act, BSA/AML, Travel Rule, OFAC, licensing |
| Financial infrastructure providers (FMIs, platforms) | Architecture, strategy | Shared-ledger networks for multiple institutions | Consortium governance, failure lessons, interoperability |
| Firms exploring institutional blockchain | Strategy, innovation, CFO | Decide whether to invest at all | Fit assessment, cost ranges, honest "not a fit" list |

Consumer fintech founders and startups are **not** the audience here [Recommendation]; they belong on `/industries/blockchain-development-fintech`.

## 3. Buyer questions and concerns, with evidence

| Topic | Concern | Evidence | Page response |
|---|---|---|---|
| When blockchain is appropriate | Many projects never reached production; vendors oversell | [Verified] trade-finance networks we.trade (2022), Marco Polo (2023) and Contour (Nov 2023) closed for lack of funding/adoption (Global Trade Review); ASX cancelled its DLT CHESS replacement with an A$245–255m write-off (iTnews, Nov 2022) | Failure-modes H2 + "not the right fit" list |
| Where it works today | Proof that institutions run this in production | [Verified] Kinexys >$7bn average daily volume (J.P. Morgan); Broadridge DLR ~$7.6tn repo in Oct 2026; tokenized Treasury funds ~$14.3bn (rwa.xyz, 3 Dec 2026) | Production deployments table |
| Permissioned vs public | Privacy, control, distribution | [Research finding] Bank deposit-token systems (BNY, DBS, Kinexys) are permissioned; tokenized Treasury funds are mostly on public chains | Platform table, FAQ 3 |
| Integration with core banking | Legacy core cannot be replaced | [Research finding] LimeChain FAQ, ABA Banking Journal (2026) stress integration with core, treasury and liquidity systems; site's own cost guide prices core integration at $50k–$120k, +10–18 weeks | Architecture H2, FAQ 10 |
| Settlement and reconciliation | Is it still worth it after T+1? | [Verified] US T+1 since 28 May 2024 (SEC). [Research finding] atomic settlement trades netting for gross liquidity | DvP H3, FAQ 9 |
| Security, privacy, operational risk | Key custody, contract bugs, privacy on shared ledgers | [Verified] Besu is removing Tessera privacy (LF Decentralized Trust, Sept 2024) | Architecture and platform sections, FAQ 11 |
| Regulation | Fast-changing US rules | [Verified] GENIUS Act (18 Jul 2025), OCC final rule (21 Oct 2026, effective 18 Jan 2027), OCC IL 1183/1184, FDIC FIL-7-2025, Fed Apr 2025 withdrawal, SAB 122, DTC no-action letter (Dec 2025), SEC exemptive order (Sept 2026), CLARITY Act stalled (Sept 2026) | Regulatory H2 with "not legal advice" |
| Cost and time | Budget approval needs a range | [Verified, company-published] site `/cost/enterprise-blockchain-cost` and `/cost/asset-tokenization-cost` ranges | Cost table, FAQ 1–2 |
| Vendor due diligence | Has the vendor done this? Who audits? | [Research finding] competitors lean on logos/testimonials, several broken (file 02) | Comparison table with honest cells; `[CONFIRM]` items for real evidence |

## 4. Content requirements derived from the research

1. Define the service in 40–60 words at the top (answer-engine extraction).
2. Name the audience explicitly and route fintech/consumer intent away.
3. Use only named, public, sourced production examples; label pilots as pilots.
4. Show at least three failure modes with mechanism and cost.
5. Explain mechanism → outcome for each use case, without promising savings.
6. Provide an on-chain/off-chain split and a platform table with current platform status.
7. Give a US regulatory summary current to the publication date, with a not-legal-advice line.
8. Publish cost and timeline ranges from the site's own cost guides, framed as "starting from".
9. Include a "not the right fit" section and an honest vendor comparison.
10. Answer 10–12 FAQs that mirror observed questions.
11. Keep company claims to what can be confirmed; mark the rest `[CONFIRM]`.
