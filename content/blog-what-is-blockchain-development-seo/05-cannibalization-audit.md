# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/content-pages/*.json` (live copy of the content pages), `data/technology.js`, `data/costs.ts`, `data/resources.js`, `data/news.js`, the industry packages' 09 files and the local server (all linked pages 200).

## 1. Related pages and handling

| Page | Primary keyword (owner) | Overlap | Handling in the post |
|---|---|---|---|
| /technologies/what-is-blockchain | what is blockchain / blockchain technology | **Medium** (definition) | Blockchain defined in two sentences plus a NIST quote; link "what blockchain is" in H2 1 and in Related. No mechanics (blocks, hashing, consensus types) |
| /services/blockchain-development-services | blockchain development services / company | **Medium** (broad) | Never in title, H1, H2 or meta; exact-anchor link in hero, cost section and partner section. Post describes the field, not our offer |
| /services/smart-contract-development | smart contract development services | Low | Exact anchor in H2 1 and types H3; "smart contract work" in how-it-works. One paragraph only |
| /services/web3-mobile-app-development | web3 mobile app development; nav "Blockchain App Development" | Low | Exact anchor "blockchain application development" in H2 1; variants in types H3 and cost table |
| /services/cosmos-sdk-appchain-development | cosmos sdk appchain development; nav "Custom Blockchain Development" | Low | Exact anchor in H2 1; variants in types H3 and network table |
| /services/enterprise-blockchain-solutions | enterprise blockchain solutions | Low | Exact anchor in H2 1 and cost table; variant in types H3 |
| /process/blockchain-oracle-integration | blockchain oracle integration; nav "Blockchain Integration" | Low | Exact anchor "blockchain integration services" in H2 1; variants in how-it-works and types H3 |
| /process | blockchain development process | **Medium** | Post has a process H2 at overview level: phase table (question + length) and one line per phase. Phase outputs, exit gates and phase prices stay on /process; exact-anchor link "blockchain development process" |
| /cost/blockchain-development-cost | blockchain development cost | **Medium** | Overview table of seven scoped ranges and five planning lengths; links "blockchain development cost guide" for budgets by project type. No cost drivers deep-dive, no build-vs-buy, no proposal checklist |
| /services/blockchain-engineering (pillar) | blockchain engineering | Low–medium | Post links the pillar as "the whole system" overview (×3); does not use "engineering" as a target |
| /process/blockchain-architecture-design, /services/blockchain-qa-testing-strategy, /process/smart-contract-audit-process | their own titles | Low | One sentence + link each in the process list |
| /resources/blockchain-developer-learning-path | blockchain developer learning path | Low | Post omits salary and "how to become"; links it for learners |
| /news/blockchain-development-pricing-faq | blockchain development pricing FAQ | Low | Not linked (pricing FAQ overlaps the cost guide; the guide is the better target) |
| /hire | hire blockchain developers | Low | Linked once from roles |
| 17 industry/segment pages | "what is blockchain development for <industry>" | **Low** (modifier) | Different query; the post is the parent definition. Recommended inbound links in file 09 §6 |

## 2. Keyword-to-page ownership

| Keyword | Owner | Post's role |
|---|---|---|
| what is blockchain development; how does blockchain development work; types of blockchain development; blockchain development stack; blockchain developer roles (overview) | **This post** | Own |
| blockchain development process / phases | /process | Overview + link |
| blockchain development cost / timeline | /cost/blockchain-development-cost | Overview + link |
| what is blockchain | /technologies/what-is-blockchain | Brief definition + link |
| the six commercial anchors | the six service pages | Link only |

## 3. Lifecycle consistency

Phases, order and lengths in the post's table are copied from the /process "Six Phases at a Glance" table: Discovery and feasibility 1–3 weeks; Architecture and threat model 2–8 weeks; Proof of concept (optional) 3–6 weeks; Build and test 2–6 months; Audit and launch 3–10 weeks; Operate and evolve ongoing. The "lengths are for one product on one chain" caveat is also from /process. The diagram uses the same names and lengths.

## 4. Price and timeline consistency (every figure on the post)

| Figure in the post | Source page (live, 5 Dec 2026) | Status |
|---|---|---|
| Architecture and scoping sprint $8,000–$20,000, 2–3 weeks | /process "What Each Phase Costs" (price); /services/blockchain-development-startups cost table (price and 2–3 weeks); /process/blockchain-architecture-design (per engineering pillar file 05) | Identical |
| Single smart contract incl. review $10,000–$40,000, 3–8 weeks | /services/blockchain-development-startups cost table (from smart contract cost guide rows) | Identical |
| Wallet connection for an existing mobile app $17,000–$40,000, 3–6 weeks | /services/web3-mobile-app-development cost table ("WalletConnect integration into an existing app") | Identical |
| Testnet MVP $40,000–$90,000, 8–14 weeks | /services/blockchain-development-startups | Identical |
| iOS + Android app for an existing Web3 product $60,000–$140,000, 10–16 weeks | /services/web3-mobile-app-development | Identical |
| Enterprise focused pilot $100,000–$200,000, 12–18 weeks | /cost/enterprise-blockchain-cost "Cost by Scope" table (total range and timeline) | Identical |
| Mainnet launch $120,000–$220,000, 5–7 months from start | /services/blockchain-development-startups | Identical |
| Most DeFi audits $25,000–$100,000; re-audit $5,000–$20,000; Rust/Solana +25–40% | /process cost table and startups page, both citing Sherlock 2026 | Identical (third-party figure, cited to Sherlock) |
| Planning lengths: feasibility + architecture 2–8 wk; PoC 4–10 wk; MVP 2–4 mo; production 4–9 mo; enterprise 6–12+ mo | /process "How Long Blockchain Development Takes" | Identical |
| Single contract 3–8 weeks (FAQ 4) | as above | Identical |

**Not used (rejected or inconsistent):** "Post-launch support from $5,000 a month" (rejected claim; still published on /process and the startups page). The cost guide's "Smart contract (single, audited) entry $8,000" row.

## 5. Inconsistencies found on the live site (not actioned; shared files)

1. **Stage lengths differ:** /services/blockchain-development-services lists "Feasibility and architecture 1–3 weeks" and "Proof of concept 3–6 weeks", while /process's "How Long" table lists 2–8 weeks and 4–10 weeks and says they "match" the services page. The post uses /process.
2. **Single smart contract:** /cost/blockchain-development-cost entry level $8,000 (audited) vs $10,000–$40,000 including review on the startups page.
3. **Rejected claims still live:** "Mutual NDA before the first call" appears in the /process and /services/blockchain-qa-testing-strategy hero lists; "NDA available" appears on the mobile, smart contract and oracle pages; "Post-launch support from $5,000 a month" appears on /process and the startups page. None is repeated in the post.
4. **Cost guide claims:** /cost/blockchain-development-cost includes a "34% saving" case study and a "minimum 95% code coverage" rule with no source; not used.
