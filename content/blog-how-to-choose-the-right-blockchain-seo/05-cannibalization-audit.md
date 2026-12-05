# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/content-pages/*.json` (live copy of the content pages), `data/comparisons.js`, `data/listicles.js`, `data/howtos.js`, `data/technology.js`, `data/process.js`, `data/costs.ts`, `content/blockchain-technologies-hub-seo/03` and `/10`, `content/blog-what-is-blockchain-development-seo/05`, and the production site (every linked URL returned 200; the local dev server was not running).

## 1. Related pages and handling

| Page | Primary keyword (owner) | Overlap | Handling in the post |
|---|---|---|---|
| **/technologies** (hub, meta "Blockchain Platforms Compared: How to Choose") | blockchain platforms; blockchain platform comparison; secondary "how to choose a blockchain platform" (hub 03) | **High** on "how to choose a blockchain platform" | See §2. Post owns the business decision method ("how to choose the right blockchain for your business"); hub keeps the platform catalog. Post links the hub twice ("blockchain platforms" for reading claims; Related "Blockchain platforms compared"); does not reuse the hub's 7-step list or its "How to read throughput, fee and finality claims" bullets (criterion 3 is a short original paragraph that links there) |
| /service/blockchain-engineering (pillar) — H2 "Choosing Where to Build" | blockchain engineering | Medium | Pillar's 4-row table is not reused; the post's network-model table has different columns (who validates / who can read / fees and control / fits when / main risk). Pillar linked twice |
| /blogs/what-is-blockchain-development — H2 "Choosing Where Your Blockchain Software Runs", "Do You Need Blockchain Development at All?" | what is blockchain development | Medium | Post goes deeper (five-question test, EDPB quote, scoring). No sentence reused; the first blog's "build where your users, partners and liquidity already are" line is not repeated. Linked twice (hero, Related). **The first blog should link back** (file 09 §6) |
| /comparison/public-vs-private-blockchain (reviewed 28 Nov 2026) | public vs private blockchain (for business) | **Medium–high** | Post covers it only at model-selection level (one table row each, FAQ 2 two sentences) and hands off with the anchor "public vs private blockchain" (FAQ 2, Related) |
| /comparison/public-vs-private-vs-consortium-blockchain | public vs private vs consortium blockchain | Medium | Linked from the network-model H2; no type-by-type explainer in the post |
| /comparison/public-vs-private-blockchain-enterprise | public vs private (enterprise) | Medium | Not linked (duplicate of the two above; one canonical recommended in hub 10 §4) |
| /comparison/layer1-vs-layer2-blockchain | layer 1 vs layer 2 | Medium | Linked; FAQ 5 answers mainnet vs L2 in 3 sentences only |
| /comparison/ethereum-vs-solana, arbitrum-vs-optimism-vs-base, hedera-vs-solana-vs-avalanche, hyperledger-vs-corda | each "X vs Y" | Low–medium | Post explicitly does not rank head to head; links each once from the profiles H2 (ethereum-vs-solana also FAQ 4) |
| /listicles/best-blockchain-platforms-enterprise (upd. 28 Nov 2026) | best blockchain platform for enterprise | Medium | Linked as "enterprise blockchain platforms"; post has no "best" ranking |
| /listicles/best-blockchain-for-finance, /listicles/best-blockchains-for-nft-projects | best blockchain for finance / NFTs | Low | Linked from the use-case H2 |
| /comparison/blockchain-vs-traditional-database | blockchain vs database | Medium | Step Zero gives a 5-question gate and links out for the full comparison |
| /howto/how-to-choose-blockchain-development-company | how to choose a blockchain development company | Low (vendor, not chain) | Partner H2 has 6 short questions and links out "for a fuller checklist" |
| /service/blockchain-consulting | blockchain consulting (feasibility, platform, vendor decisions) | Low–medium | Linked once as the independent-recommendation option; post does not target "blockchain consulting" |
| /process, /process/blockchain-architecture-design, /process/blockchain-consensus-mechanisms | their own titles | Low | Phases and prices copied, not explained; linked |
| /technologies/* (9 chain guides) | "<chain> development" | Low | One link each from the profiles table |
| The six service targets | their commercial terms | Low (link only) | Exact anchors once each, varied anchors on repeats; none in title, H1, meta or an H2 |

## 2. Overlap decision: /technologies vs this post

- **Problem:** the hub's meta title ("Blockchain Platforms Compared: How to Choose") and H2 "How to choose a blockchain platform" partly target the same "how to choose" query family.
- **Ownership proposed:**
  - **/technologies** → "blockchain platforms", "blockchain platform comparison", "types of blockchain platforms" (catalog intent: what exists, grouped by type, with links to guides).
  - **This post** → "how to choose the right blockchain (for business)", "which blockchain is best for my business", "blockchain selection criteria", "choosing a blockchain platform 2026", "public vs private vs consortium blockchain for business" at decision-framework level (method intent: need-it test, criteria, scoring, process).
- **Recommended hub change (shared file, not actioned):** keep the hub's 7-step H2 as a summary but add one line, "For the full method, with a scoring worksheet and compliance status, read our guide to [how to choose the right blockchain](/blogs/how-to-choose-the-right-blockchain)", and consider retitling the hub meta to "Blockchain Platforms Compared by Type" to drop "How to Choose". Until then, the overlap is moderate: the hub is a catalog page and the post is a long-form method, so Google may show either for "how to choose a blockchain platform". Re-check in Search Console 8–12 weeks after launch.

## 3. Keyword-to-page ownership

| Keyword | Owner | Post's role |
|---|---|---|
| how to choose the right blockchain (for business); which blockchain is best for my business; blockchain selection criteria; blockchain scoring matrix; choosing a blockchain platform 2026; blockchain selection process | **This post** | Own |
| public vs private vs consortium blockchain for business (decision level) | **This post** (decision) / comparison pages (head-to-head) | Own the decision summary; link for detail |
| blockchain platforms; platform comparison | /technologies | Link |
| X vs Y comparisons | /comparison/* | Link |
| best blockchain for enterprise / finance / NFTs | /listicles/* | Link |
| do you need a blockchain / blockchain vs database | /comparison/blockchain-vs-traditional-database | Short gate + link |
| what is blockchain development | /blogs/what-is-blockchain-development | Link |
| six commercial anchors | six service pages | Link only |

## 4. Price and timeline consistency (every figure on the post)

| Figure in the post | Source page (live, 5 Dec 2026) | Status |
|---|---|---|
| Architecture and scoping sprint $8,000–$20,000, 2–3 weeks (hero, process H2, FAQs 9–10) | /process "What Each Phase Costs"; /process/blockchain-architecture-design "Cost and Timeline Ranges"; /service/blockchain-development-startups | Identical |
| Full architecture design $25,000–$60,000, 4–8 weeks | /process/blockchain-architecture-design (price + 4–8 weeks); /process (price) | Identical |
| Enterprise use-case assessment $15,000–$30,000, 2–4 weeks | /cost/enterprise-blockchain-cost "Cost by Scope" | Identical |
| Phases: Discovery and feasibility 1–3 wk; Architecture and threat model 2–8 wk; Proof of concept (optional) 3–6 wk | /process "Six Phases at a Glance" | Identical |
| "Feasibility and architecture work … usually takes 2–8 weeks" (FAQ 9) | /process "How Long Blockchain Development Takes" | Identical |
| Each additional chain +15–25% contract development cost | /cost/blockchain-development-cost Section 2 ("Adding Polygon as a second chain: +15–25%… Each additional chain: similar increment") | Identical |
| Integration 25–40% of enterprise blockchain project cost | /cost/blockchain-development-cost Section 2 | **Conflict — see §5.2** |
| Fabric development premium 15–25% over private Ethereum (Besu) | /cost/enterprise-blockchain-cost Section 2 | Identical |
| Rust/Solana audits ~25–40% more | Sherlock 2026 (third-party; also quoted on /process) | Identical |

## 5. Conflicts and inconsistencies found (not resolved; shared files)

1. **/process internal conflict:** "Six Phases" table gives proof of concept 3–6 weeks and discovery 1–3 + architecture 2–8 weeks; the "How Long" table gives PoC 4–10 weeks and feasibility + architecture 2–8 weeks, and claims to "match" the services page (which lists 1–3 and 3–6). The post uses the phase table for the phase rows and the "How Long" figure only for the combined feasibility + architecture length.
2. **Integration share of enterprise cost:** /cost/blockchain-development-cost says 25–40%; /cost/enterprise-blockchain-cost says 30–50%. The post uses 25–40% and links the general cost guide. Owner should align the two.
3. **Enterprise pilot timeline:** 12–18 weeks (/cost/enterprise-blockchain-cost; first blog) vs 12–20 weeks (/service/blockchain-engineering). Not used in this post.
4. **Quorum:** /cost/enterprise-blockchain-cost lists Quorum as a current option with a "+5–15%" premium; Consensys stopped active GoQuorum development (2023). The post mentions this and recommends no Quorum build.
5. **Rejected claims still live elsewhere** (unchanged from the first blog's audit): "Mutual NDA before the first call" (/process, QA page), "NDA available" (mobile, smart contract, oracle pages), "Post-launch support from $5,000 a month" (/process, startups). None appears in the post.
6. **Unsourced cost-guide claims not used:** "Fixed-scope proposals — no surprise invoices", "Founded 2014 — 11+ years", "US clients across fintech, CRE…", the "$1.4M annual saving" pilot case study and the "34% saving" case study.
7. **Stale figures on linked comparison pages** (Arbitrum "$15B+ TVL", Ethereum "$1–$50 per transaction", Solana "$0.00025", "2025" in titles): the post links them but uses its own dated figures. Refreshing them would keep the cluster consistent.
