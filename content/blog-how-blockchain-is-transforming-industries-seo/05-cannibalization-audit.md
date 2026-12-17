# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/industries.js` (17 industry entries + small business), `content/blockchain-development-<slug>-seo/03` (primary keyword of each industry page), `data/listicles.js`, `data/comparisons.js`, `data/costs.ts`, `data/content-pages/*.json`, the two existing blog packages, and the local dev server (every linked URL returned 200 on http://localhost:3000).

## 1. Related pages and handling

| Page | Primary keyword (owner) | Overlap | Handling in the post |
|---|---|---|---|
| **/industries** hub ("Blockchain Solutions by Industry") | blockchain solutions by industry; blockchain for industries | **Medium–high** on "blockchain in different industries" | See §2. Hub keeps the commercial "solutions by industry" intent; post owns the overview/evidence intent. Linked twice (hero sector intro "blockchain solutions by industry", Related). No hub copy reused (hub's four-step "Identify the Trust Gap…" process is not repeated) |
| 17 industry pages `/industries/blockchain-development-<slug>` | "blockchain development for <industry>" (finance: "…for financial services"; media: "…for media and entertainment"; legal: "…for legal services"; HR: "blockchain for HR") | Medium each, by sector | Each sector gets ~90–120 words of original summary: what changes, one dated data point, status, link. H3s use only the sector name (e.g. "### Insurance"), never "blockchain development for insurance". Each page linked twice: H3 closing sentence with its own primary keyword as anchor, and the table's first column (sector name). No sentence, table or list copied from any industry page. Data points overlap with facts in the industry 06 files (same public sources), re-verified and rewritten here |
| /industries/blockchain-for-small-business | blockchain for small business | Low | One link after the table |
| /listicles/best-blockchain-use-cases-enterprise | best blockchain use cases for enterprise | Medium (cross-industry list) | Post does not rank use cases or give ROI/payback figures. Linked once from the working/pilot/failed H2 ("enterprise blockchain use cases") |
| /listicles/best-blockchain-use-cases-supply-chain | best blockchain use cases for supply chain | Low–medium | Supply chain H3 mentions Tracr only; links as "supply chain use cases ranking". Its Aura 80M+, IBM Food Trust and DSCSA figures are not repeated |
| /listicles/best-blockchain-use-cases-real-estate | best blockchain use cases for real estate | Low–medium | Real estate H3 links as "real estate use cases ranking"; its escrow/tokenization ROI and cost figures are not reused |
| /comparison/blockchain-use-cases-proven-roi | blockchain use cases with documented results | **Medium** (named deployments) | Post uses a maturity framing, not ROI, and adds failures and sector coverage. Kinexys appears in both; the post uses J.P. Morgan's own current figures (see §5). Linked once ("blockchain use cases with documented results") |
| /case-studies hub | blockchain case studies; includes "What Public Blockchain Deployments Show" and "Blockchain Projects That Failed, and Why" | **Medium** on failures | Post's failure list is short (four bullets + mistakes) and sourced independently; linked once as "illustrative case studies" in the partner H2 |
| /blogs/what-is-blockchain-development | what is blockchain development | Low | Linked in hero and Related; no definitions repeated |
| /blogs/how-to-choose-the-right-blockchain | how to choose the right blockchain | Low–medium (its "Matching Business Use Cases to Platform Types" table) | Post's comparison table has different columns (industry → main use case → maturity → typical build) and no platform shortlist. Linked from patterns H2 and Related |
| /services/blockchain-engineering (pillar), /services/web3-digital-assets (pillar) | their own titles | Low | Linked from H2 1 and Related |
| /cost, /cost/blockchain-development-cost, /cost/enterprise-blockchain-cost, /process | cost and process terms | Low | Figures copied (§4), linked in cost table and FAQ context |
| Six service/process targets | their commercial terms | Low (link only) | Exact anchors once each, varied anchors on repeats; none in title, H1, meta or any heading |

## 2. Overlap decision: /industries hub vs this post

- **Hub owns**: "blockchain solutions by industry", "blockchain for industries", "industry blockchain solutions" (commercial navigation intent).
- **Post owns**: "how blockchain is transforming industries", "blockchain in different industries", "blockchain use cases across industries", "industries using blockchain 2026" (overview/evidence intent).
- **Recommended hub change (shared file, not actioned):** add one line under "Blockchain Solutions Designed Around Your Industry": "For an evidence-based overview of what is working, what is still a pilot and what failed, read [how blockchain is transforming industries](/blogs/how-blockchain-is-transforming-industries)." Do not add an overview section to the hub. Re-check overlap in Search Console 8–12 weeks after launch.

## 3. Keyword-to-page ownership

| Keyword | Owner | Post's role |
|---|---|---|
| how blockchain is transforming industries; blockchain in different industries; blockchain use cases across industries; industries using blockchain 2026; blockchain adoption by industry | **This post** | Own |
| blockchain development for <industry> / blockchain in <industry> | Industry page | Summary + link (anchor = industry page's primary keyword) |
| blockchain solutions by industry | /industries | Link |
| best blockchain use cases for enterprise / supply chain / real estate | /listicles/* | Link |
| blockchain use cases with documented ROI | /comparison/blockchain-use-cases-proven-roi | Link |
| blockchain case studies | /case-studies | Link ("illustrative") |
| six commercial anchors | six targets | Link only |

## 4. Price and timeline consistency (every figure on the post)

| Figure in the post | Source page (live, 5 Dec 2026) | Status |
|---|---|---|
| Phases: discovery 1–3 wk; architecture 2–8 wk; optional PoC 3–6 wk | /process "The Six Phases at a Glance" | Identical (but see §5.1) |
| Architecture and scoping sprint $8,000–$20,000 | /process "What Each Phase Costs" | Identical; "2–3 weeks" from /process/blockchain-architecture-design (as used in the previous blog) |
| Enterprise use-case assessment $15,000–$30,000, 2–4 weeks | /cost/enterprise-blockchain-cost "Cost by Scope" | Identical |
| Focused pilot $100,000–$200,000 (total incl. audit), 12–18 weeks | same table | Identical (see §5.3) |
| Full process implementation $185,000–$345,000, 18–28 weeks | same table | Identical |
| Consortium network $430,000–$840,000+, 36–52 weeks | same table | Identical |
| SAP S/4HANA +$40,000–$100,000, +8–16 weeks; banking core +$50,000–$120,000, +10–18 weeks | /cost/enterprise-blockchain-cost integration table | Identical |
| (image only) Oracle Fusion +$35k–$90k (+6–14 wk); Dynamics 365 +$30k–$75k (+6–12 wk); custom/legacy +$25k–$80k (+4–12 wk) | same | Identical |
| Crypto payment gateway from $15,000; asset tokenization platform from $60,000 | /cost/blockchain-development-cost range table ("Entry-Level") | Identical |
| GENIUS Act and OCC rule effective 18 Jan 2027 | OCC NR 2026-92 (external; same as previous blog) | Identical |

Integration's share of project cost is **not** stated on the post, to avoid the conflict in §5.2.

## 5. Conflicts and inconsistencies found (not resolved; shared files)

1. **/process internal conflict** (unchanged from the previous blog): "Six Phases" gives PoC 3–6 weeks; "How Long" gives PoC 4–10 weeks. The post uses the phase table.
2. **Integration share of enterprise cost**: /cost/blockchain-development-cost says 25–40%; /cost/enterprise-blockchain-cost says 30–50%. Not used on the post.
3. **Enterprise pilot timeline**: 12–18 weeks (/cost/enterprise-blockchain-cost) vs 12–20 weeks (/services/blockchain-engineering, per previous audit) and "12/16–20/24 weeks" in the finance industry package. Post uses 12–18 and cites the cost guide.
4. **Kinexys volume figures differ across site pages**: "$1B+ processed daily" (/comparison/blockchain-use-cases-proven-roi), "$2B+ daily on average" (/listicles/best-blockchain-use-cases-enterprise), vs J.P. Morgan's own ">$7 billion average daily" and ">$4 trillion since inception" (JPMC 2025 data, opened 5 Dec 2026). The post uses J.P. Morgan's figures. The comparison and listicle should be updated.
5. **Aura Blockchain Consortium**: "80M+ products from 50+ brands" (supply chain and enterprise listicles) vs "40m+ (2024)" in the retail package's verified evidence. Not used on the post.
6. **Case studies framing**: /case-studies meta says "Blockchain case studies from 20 client projects in 11 industries". The brief requires site case studies to be described as illustrative; the post does so ("illustrative case studies … not independently verified results"). Owner should align the hub wording.
7. **Rejected claims still live elsewhere**: "Post-launch support from $5,000 a month" (/process "What Each Phase Costs" and FAQ). Not used.
8. **Unsourced cost-guide claims not used**: the "$1.4M annual saving" pilot story, "pilot-first … higher failure rate" statement.
9. **Bergen County deed count**: the real-estate and government packages cite "about 370,000 deeds on Avalanche"; the Bergen County Clerk page opened on 5 Dec 2026 does not state a deed count or a chain. The post omits both.
10. **PayPal Pay with Crypto rate end date** conflicts between the retail (31 Jul 2026) and small-business (31 Jul 2027) packages. Not used on the post.
