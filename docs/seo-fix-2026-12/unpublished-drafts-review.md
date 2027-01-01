# Unpublished duplicate drafts: review and decisions

**Date:** 31 December 2026
**Scope:** the 17 "second copy that never renders" cases listed in
[md/BLOCKCHAIN_SEO_FIX_REPORT.md](../../md/BLOCKCHAIN_SEO_FIX_REPORT.md), section 10, item 2.
**Method:** every pair below was read in full: the published copy as it renders, including the
December 2026 comparison additions, and the unrendered copy. Overlap with other published pages was
checked against the built HTML and the data files. No keyword volumes are quoted, because none were
looked up for this review.

## How the 17 cases were found, and why the drafts do not render

The comparison, listicle and how-to routes read their entries through `firstPerSlug()` in
[lib/comparison.tsx](../../lib/comparison.tsx), [lib/listicles.ts](../../lib/listicles.ts) and
[lib/howto.ts](../../lib/howto.ts). When a data array holds two entries with the same slug, only the first
one is kept. The second is dropped before routing, static params, hubs and sitemaps, so it can never render.
Nothing else imports these arrays; `scripts/convert-howtos.cjs` and `convert-listicles.cjs` are legacy
generators that write an older schema and are not run by any build step.

A script that groups every entry by slug (see "Validation" below) found 15 slugs in this state:

- 4 comparisons;
- 1 listicle;
- 10 how-tos.

The report counted 12 how-tos. The other 2 are how-to slugs that also appear in a second data file. Both of
those second copies **are** published, at different URLs (cases 16 and 17). They are included so that every
reported case has a status.

## Inventory

| No. | Topic                                                    | Published URL                                          | Published content source                                                                                                                           | Unpublished content source                       | Current rendering status                                                                                         |
| --- | -------------------------------------------------------- | ------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
| 1   | Ethereum vs Solana                                       | `/comparison/ethereum-vs-solana`                       | `data/comparisons.js` id 2 (line 156) + `data/comparison-sections-2026-12.json`                                                                    | `data/comparisons.js` id 23 (line 2304)          | Draft never renders (later duplicate slug)                                                                       |
| 2   | Blockchain vs traditional database                       | `/comparison/blockchain-vs-traditional-database`       | `data/comparisons.js` id 20 (line 1716) + additions                                                                                                | `data/comparisons.js` id 20 (line 3077); same id | Draft never renders                                                                                              |
| 3   | GameFi vs traditional gaming                             | `/comparison/gamefi-vs-traditional-gaming`             | `data/comparisons.js` id 28 (line 4063) + additions                                                                                                | `data/comparisons.js` id 51 (line 6780)          | Draft never renders                                                                                              |
| 4   | Layer 1 vs Layer 2                                       | `/comparison/layer1-vs-layer2-blockchain`              | `data/comparisons.js` id 29 (line 4153) + additions                                                                                                | `data/comparisons.js` id 53 (line 6997)          | Draft never renders                                                                                              |
| 5   | Questions before hiring a blockchain firm                | `/listicles/questions-before-hiring-blockchain-firm`   | `data/listicles.js` id 4 (line 501)                                                                                                                | `data/listicles.js` id 22 (line 3399)            | Draft never renders                                                                                              |
| 6   | Create a smart contract                                  | `/howto/how-to-create-smart-contract`                  | `data/howtos.js` id 9 (line 1463)                                                                                                                  | `data/howtos.js` id 24 (line 4183)               | Draft never renders                                                                                              |
| 7   | Launch an NFT collection                                 | `/howto/how-to-launch-nft-collection`                  | `data/howtos.js` id 10 (line 1766)                                                                                                                 | `data/howtos.js` id 25 (line 4376)               | Draft never renders                                                                                              |
| 8   | Build a DeFi protocol                                    | `/howto/how-to-build-defi-protocol`                    | `data/howtos.js` id 11 (line 1964)                                                                                                                 | `data/howtos.js` id 26 (line 4517)               | Draft never renders                                                                                              |
| 9   | Tokenize real estate                                     | `/howto/how-to-tokenize-real-estate`                   | `data/howtos.js` id 12 (line 2200)                                                                                                                 | `data/howtos.js` id 27 (line 4662)               | Draft never renders                                                                                              |
| 10  | Start a crypto exchange                                  | `/howto/how-to-start-crypto-exchange`                  | `data/howtos.js` id 13 (line 2401)                                                                                                                 | `data/howtos.js` id 28 (line 4826)               | Draft never renders                                                                                              |
| 11  | Build a crypto wallet                                    | `/howto/how-to-build-crypto-wallet`                    | `data/howtos.js` id 16 (line 3061)                                                                                                                 | `data/howtos.js` id 31 (line 4963)               | Draft never renders                                                                                              |
| 12  | Integrate blockchain into a business                     | `/howto/how-to-integrate-blockchain-existing-business` | `data/howtos.js` id 17 (line 3221)                                                                                                                 | `data/howtos.js` id 32 (line 5089)               | Draft never renders                                                                                              |
| 13  | Launch a token                                           | `/howto/how-to-launch-a-token`                         | Content page `data/content-pages/how-to-launch-a-token.json`, which takes the route; `data/howtos.js` id 18 (line 3359) supplies the hub card only | `data/howtos.js` id 33 (line 5226)               | Draft never renders; id 18's body does not render either                                                         |
| 14  | Choose a blockchain development company                  | `/howto/how-to-choose-blockchain-development-company`  | `data/howtos.js` id 20 (line 3605)                                                                                                                 | `data/howtos.js` id 35 (line 5488)               | Draft never renders                                                                                              |
| 15  | Write a blockchain business case                         | `/howto/how-to-write-blockchain-business-case`         | `data/howtos.js` id 21 (line 3728)                                                                                                                 | `data/howtos.js` id 36 (line 5636)               | Draft never renders                                                                                              |
| 16  | Launch a token (comparison copy)                         | `/howto/how-to-launch-a-token`                         | as case 13                                                                                                                                         | `data/comparisons.js` id 10 (line 1201)          | **Published** at `/comparison/how-to-launch-a-token`: 200, indexable, self-canonical, in the comparisons sitemap |
| 17  | Choose a blockchain development company (resources copy) | `/howto/how-to-choose-blockchain-development-company`  | as case 14                                                                                                                                         | `data/resources.js` (line 592)                   | **Published** at `/resources/how-to-choose-blockchain-development-company`: 200, indexable, self-canonical       |

Line numbers are from before the changes in this review.

## Decisions

| No. | Topic                                   | Content overlap                                        | Unique value in draft                                                                                                                                       | Search intent difference                                                                                                                                                          | Decision                       | Reason                                                                                                                                                                                                                                                                                                 |
| --- | --------------------------------------- | ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Ethereum vs Solana                      | High: same answer box, same decision lists             | Low: outage history, auditor pool and code portability are already on `/comparison/ethereum-vs-solana-dapp`                                                 | None: both answer "which chain should I build on"                                                                                                                                 | **D. Remove**                  | Its distinct points are already published on the dApp comparison, and the published page links to it. Its figures are older than the published page's (400 ms finality, $50B+ TVL). Merging would make the two comparisons more alike                                                                  |
| 2   | Blockchain vs traditional database      | Medium                                                 | Medium: censorship resistance, analytical queries, how the hybrid is kept in sync (indexer)                                                                 | None                                                                                                                                                                              | **A. Merge**                   | Adds three criteria a CTO needs and makes the hybrid section concrete. The unsourced "30–40% of projects" estimate and "3–10× development cost" were not carried over                                                                                                                                  |
| 3   | GameFi vs traditional gaming            | Medium                                                 | Medium: where blockchain games still fall short, on-chain achievements, honest answer on cross-game assets                                                  | None                                                                                                                                                                              | **A. Merge**                   | Balances a page that only covers the upside. Unsourced figures (AAA budgets, GameFi build costs, Axie earnings) and the inaccurate Steam example were not carried over                                                                                                                                 |
| 4   | Layer 1 vs Layer 2                      | Medium                                                 | Low–medium: sidechains are not rollups (Polygon PoS); the bridge and sequencer are extra trust assumptions                                                  | Draft also asks "which L2", but `/comparison/arbitrum-vs-optimism-vs-base`, `zksync-vs-arbitrum-vs-optimism` and `optimistic-rollup-vs-zk-rollup` own that and are already linked | **A. Merge** (two points only) | The sidechain distinction is a real gap on the published page. The L2 table (2025 TPS and fee figures), the "which L2" answer and "zkSync for privacy" (inaccurate) were not carried over                                                                                                              |
| 5   | Questions before hiring a firm          | Medium: 5 of 10 questions match                        | Medium: contract inclusions and exclusions, payment milestones, exploit history, what happens with late Critical audit findings, what to check on Etherscan | None                                                                                                                                                                              | **A. Merge**                   | Adds the contract-stage questions the published list lacks, as follow-ups, so the "10 questions" title stays true. Kept apart from the how-to (case 14), which owns the verification process                                                                                                           |
| 6   | Create a smart contract                 | Medium                                                 | High: worked escrow specification, design decisions before coding, internal review pitfalls, Echidna, post-deployment monitoring                            | None: both are the end-to-end process                                                                                                                                             | **A. Merge**                   | Fills gaps in the published process. Specification and monitoring detail is kept short, with links to the existing specification and monitoring how-tos                                                                                                                                                |
| 7   | Launch an NFT collection                | High                                                   | Low–medium: load-test sizing rule, chain choice, delayed vs instant reveal, developer standby on mint day                                                   | None                                                                                                                                                                              | **A. Merge**                   | Replaces a fixed "5,000 users" load test with a rule tied to the allowlist; adds two buyer questions. NFT.Storage (closed to new uploads) and the lower cost range were not carried over                                                                                                               |
| 8   | Build a DeFi protocol                   | Medium                                                 | Medium: supply modelled at set months, compulsory vs optional sinks, whale-exit and governance stress cases, lending contract map, governance-token timing  | None                                                                                                                                                                              | **A. Merge**                   | Strengthens the economics and architecture phases, which the page itself calls the most skipped. Launch detail stays on `/howto/how-to-launch-defi-protocol` (already linked)                                                                                                                          |
| 9   | Tokenize real estate                    | Medium                                                 | Medium: Howey framing, the PPM, ongoing compliance, when a small property is not worth it                                                                   | None                                                                                                                                                                              | **A. Merge**                   | Adds the offering document and post-close duties the published process omits. "Federal crime" (overstated) and the $2M threshold (unsourced) were not carried over                                                                                                                                     |
| 10  | Start a crypto exchange                 | Medium                                                 | Medium: banking relationship, liquidity strategy, sanctions and blockchain analytics screening, minimum viable launch                                       | None                                                                                                                                                                              | **A. Merge**                   | Banking and liquidity are major launch blockers the published guide does not mention. Bank and on-ramp names were not carried over: Silvergate and Signature closed in 2023, and Synapse failed in 2024. The white-label timeline contradicts the page's custom-engine advice, so it was also left out |
| 11  | Build a crypto wallet                   | Medium                                                 | Medium–high: how the custody choice decides regulation and recovery, recovery options, development stack, wallet audit scope, timelines                     | None                                                                                                                                                                              | **A. Merge**                   | Answers the first decision a wallet founder faces. The draft's claim that keys are stored in the Secure Enclave is wrong (the published page explains why), and it was not carried over                                                                                                                |
| 12  | Integrate blockchain into a business    | Medium                                                 | Medium: two-question process filter, map of integration points, integration-service pattern, pilot KPIs                                                     | None                                                                                                                                                                              | **A. Merge**                   | Makes the architecture phase actionable. Unsourced payback ranges were not carried over                                                                                                                                                                                                                |
| 13  | Launch a token                          | Low against the live page                              | Low: the live content page (14 steps, researched December 2026) already covers token types, unlocks, distribution and legal review                          | None                                                                                                                                                                              | **D. Remove**                  | Superseded by the content page. Its legal framing reflects pre-2025 SEC enforcement posture and its title is locked to 2025. The id 18 entry stays because it feeds the hub card                                                                                                                       |
| 14  | Choose a blockchain development company | Medium; also overlaps cases 5 and 17                   | Low–medium: what "delivered" means, failure history, post-launch SLA, mutual NDA, discovery stages                                                          | None                                                                                                                                                                              | **A. Merge** (selective)       | Adds process checks only, as one step note and two FAQs, so the page does not drift toward the listicle. Not carried over: "audit mandatory" and the ClickMasters criteria table, which contradict the 17 Dec audit positioning; and the "50+ projects" threshold, which is unsourced                  |
| 15  | Write a blockchain business case        | High                                                   | Medium: cost formulas Finance can check, three scenarios, pilot-first approach                                                                              | Draft title targets "for your board", but the content is the same                                                                                                                 | **A. Merge**                   | Gives readers the method behind the published worked table. Unsourced "typical payback" ranges were not carried over                                                                                                                                                                                   |
| 16  | Launch a token, comparison copy         | High topic overlap with `/howto/how-to-launch-a-token` | Older, shorter version of the topic                                                                                                                         | Same intent ("how to launch a token") on a second indexable URL                                                                                                                   | **E. Investigate**             | Two indexable pages compete for one intent. Consolidating means a 301, which is a URL change, and Search Console clicks and backlinks for `/comparison/how-to-launch-a-token` are not available here. Recommended: 301 it to the how-to once GSC shows no meaningful traffic unique to it              |
| 17  | Choose a company, resources copy        | Medium                                                 | Differentiated earlier as an 8-point vendor evaluation                                                                                                      | Close to case 14 and the listicle                                                                                                                                                 | **E. Investigate**             | Already flagged as "vendor-selection overlap" (report section 10, item 3). Deciding whether to consolidate needs traffic and backlink data. Left unchanged                                                                                                                                             |

**Removing a draft after a merge.** For every A case, the unrendered entry was removed from the data file
after its useful material was moved. Leaving it in place would keep the duplicate slug and the audit flag
indefinitely. Removal is reversible: every removed draft is in commit `00cb51f3` at the line numbers above.

## Detail by case

### 1. Ethereum vs Solana (D)

- **Published page:** answers "which chain for my application". It has 2025 table figures with a December 2026
  review note (Alpenglow, Pectra), a Cardano three-way section and a "When neither fits" section.
- **Draft:** a "which should you build on" comparison. Its additions are honest limitations (Solana's outage
  history, the cost of 50 on-chain actions on L1), auditor pool size, and "can I deploy the same code on both".
- **Overlap:** every one of those already appears on `/comparison/ethereum-vs-solana-dapp`, which carries
  uptime and auditor rows, choose-when lists and "Can I deploy the same app on both chains?". The published
  page already links to it.
- **Draft problems:** stale figures (400 ms finality, $4B+ Solana TVL); development and audit cost premiums
  (20–40%, 25–40%) with no source.
- **Outcome:** removed.

### 2. Blockchain vs traditional database (A)

- **Merged:**
  - analytical queries as a database criterion;
  - censorship resistance as a blockchain criterion;
  - how a hybrid stays in sync: an indexer such as The Graph, or a custom listener, copies contract events into
    the database.
- **Not merged:**
  - the five-question test, because the published decision table already covers it;
  - unsourced estimates: "30–40% of projects did not need blockchain" and "3–10× development cost".

### 3. GameFi vs traditional gaming (A)

- **Merged:**
  - a "Where blockchain games still fall short" section on production quality versus studio titles;
  - on-chain achievements and reputation;
  - a FAQ on whether assets really work across games: in practice only where each game integrates them.
- **Not merged:**
  - AAA budget figures, GameFi build costs ($190K–$620K) and Axie scholar earnings, which are unsourced;
  - the Steam example, which is inaccurate: Valve runs a trading market rather than banning one.

### 4. Layer 1 vs Layer 2 (A)

- **Merged:**
  - a paragraph explaining that some networks called L2s are sidechains with their own validators (Polygon PoS),
    so their security does not come from Ethereum;
  - an extended security FAQ: rollups also add trust in their bridge contracts and sequencer.
- **Not merged:**
  - the L2 network table and "What L2 should I build on?", which the three linked L2 comparisons own with
    current ETHBEAT data;
  - "AAVE V2, legacy Uniswap V2" as L1 examples, which are outdated;
  - "zkSync for privacy", which is inaccurate.

### 5. Questions before hiring a blockchain firm (A)

- **Merged:**
  - Q1: what to check on Etherscan (deployer, date, verified source, real usage);
  - Q2: what should happen when an audit finds Critical issues late;
  - a "Before you sign: three follow-up questions" section: what the contract includes and excludes, how payments
    follow milestones, and whether any delivered protocol has been exploited and how it was handled.
- **Not merged:**
  - the exact 25/25/25/25 split, which is opinion;
  - questions that duplicate the published ten.

### 6. Create a smart contract (A)

- **Merged:**
  - a worked escrow specification example, linking to the technical specification how-to;
  - the design decisions to settle before coding;
  - "start from the interface";
  - an internal review step with concrete Solidity pitfalls;
  - Echidna;
  - Step 10, monitoring after deployment, linking to the monitoring how-to, with the Defender retirement noted.
- **Not merged:**
  - the Hardhat vs Foundry FAQ, because `/comparison/hardhat-vs-foundry` owns it;
  - the second cost range, which conflicts with the published one.

### 7. Launch an NFT collection (A)

- **Merged:**
  - a load test sized to at least 1.5× the allowlist, replacing a fixed 5,000;
  - a developer on standby for the first two hours of the public mint;
  - FAQs on chain choice and on when a delayed reveal is needed.
- **Not merged:**
  - NFT.Storage, which no longer accepts new uploads;
  - the draft's lower cost total, which conflicts with the published breakdown.

### 8. Build a DeFi protocol (A)

- **Merged:**
  - circulating supply modelled at months 1, 3, 6, 12 and 24;
  - compulsory versus optional sinks;
  - whale-exit and governance-attack stress cases;
  - a lending-protocol contract map;
  - an oracle failure plan;
  - a FAQ on launching without a governance token: Uniswap launched in 2018 and added UNI in 2020.
- **Not merged:**
  - staged-launch detail, which `/howto/how-to-launch-defi-protocol` covers and is already linked;
  - the 2022 loss figure.

### 9. Tokenize real estate (A)

- **Merged:**
  - Howey framing at the start of Step 1;
  - the PPM and what it discloses, with its cost already inside the counsel line of the cost table;
  - share classes and holder voting;
  - Step 7, ongoing compliance;
  - a FAQ on small properties, reasoned from the page's own fixed costs.
- **Not merged:**
  - "a federal crime", which overstates the law: most securities violations are civil;
  - the $2M threshold, which is unsourced.

### 10. Start a crypto exchange (A)

- **Merged:**
  - Step 5, the banking relationship, without naming banks;
  - liquidity planning with market makers;
  - sanctions screening and blockchain analytics in the AML step;
  - a FAQ on the smallest launch worth doing.
- **Not merged:**
  - specific bank and ACH provider names, several of which have closed or failed;
  - the white-label timeline, which contradicts the page's custom-engine advice;
  - the draft's lower licensing cost, which conflicts with the published figures.

### 11. Build a crypto wallet (A)

- **Merged:**
  - a "First decision: who holds the keys" section, covering FinCEN's 2019 guidance that hosted wallets are money
    transmitters and the recovery and liability consequences;
  - recovery options (seed phrase, encrypted cloud backup, social-login key shares);
  - a development stack list;
  - the secure random sources for iOS and Android;
  - FAQs on build time (indicative) and audit scope (OWASP MASVS).
- **Not merged:**
  - "store the key in the Secure Enclave", which is wrong;
  - "20–40% retrofit cost", which is unsourced.

### 12. Integrate blockchain into a business (A)

- **Merged:**
  - a two-question filter for candidate processes;
  - a map of integration points and what each exchanges;
  - the integration-service pattern (events to webhooks or queues, API calls to transactions);
  - pilot KPIs defined before development.
- **Not merged:**
  - the payback ranges, which are unsourced;
  - "1–3 processes in most businesses", which is unsourced.

### 13. Launch a token (D)

- **Why removed:** the route is served by a content page rebuilt in December 2026. It has 14 steps covering
  token purpose, standards, tokenomics, vesting and unlocks, legal and tax advice, distribution, the TGE, DEX
  and CEX listing, and post-launch operations. The draft adds nothing that page lacks except a FAQ on what
  happens if a token is later found to be a security.
- **That FAQ:** it would need current legal research, because SEC posture changed in 2025. It is listed for the
  editor below rather than merged.
- **Outcome:** the draft is removed. Id 18 stays as the hub card source.

### 14. Choose a blockchain development company (A, selective)

- **Merged:**
  - in Step 1, asking what the firm counts as "delivered";
  - in Step 6, asking what went wrong on a past project and what changed;
  - FAQs on post-launch support (SLA, mutual NDA) and on the discovery process.
- **Not merged:**
  - "audit is mandatory, never optional" and the ClickMasters criteria table, both of which contradict the
    17 Dec decision that audits are recommended, not automatically included, and priced by the audit firm;
  - "50+ projects is meaningful", which is unsourced;
  - the red-flag list, which the listicle already owns.

### 15. Write a blockchain business case (A)

- **Merged:**
  - cost formulas Finance can check;
  - "describe what changes, not how ledgers work";
  - the full list of implementation costs;
  - three scenarios (50%, 75% and 100% of projected savings);
  - a FAQ on a pilot-first approach.
- **Not merged:**
  - the second worked example, which would compete with the published table;
  - "typical payback" ranges, which are unsourced.

### 16 and 17 (E)

Both are published second copies of a how-to topic, so the brief's "draft" decisions do not fit them. They are
listed so the reported count is complete; the decision on each is in the table above.

## Related finding, not changed

These data entries also have bodies that never render, because a registered content page takes their route.
Each entry still supplies the hub card. They are not part of the 17 and were left alone:

- `/comparison/hardhat-vs-foundry`;
- `/listicles/best-blockchain-platforms-enterprise` (already noted in its package's quality review);
- `/listicles/best-crypto-payment-gateways`;
- `/howto/how-to-launch-a-token` (id 18).

## Implementation

| File                                | Change                                                                                                                                                 |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data/comparisons.js`               | Merges into cases 2, 3 and 4, each with `dateModified: "2026-12-31"`. Removed draft entries id 23, the second id 20, id 51 and id 53. Entries: 62 → 58 |
| `data/listicles.js`                 | Merges into case 5, with `dateModified`. Removed draft id 22. Entries: 24 → 23                                                                         |
| `data/howtos.js`                    | Merges into cases 6–12, 14 and 15, each with `dateModified`. Removed drafts ids 24–28, 31–33, 35 and 36. Entries: 40 → 30                              |
| `lib/comparison.tsx`                | `withAdditions()` used to overwrite every comparison's `dateModified` with 18 Dec. It now keeps the entry's own date when that is later                |
| `components/howto/HowToContent.tsx` | Paragraph blocks render the optional `link` field, as `ComparisonArticle.tsx` already does. No effect on blocks without a link                         |

**URLs:**

- created: none;
- redirected: `/comparison/how-to-launch-a-token` → `/howto/how-to-launch-a-token` (follow-up decision 1);
- retained with content changes: the 13 published URLs in cases 2–12, 14 and 15;
- unchanged: cases 1, 13 and 17.

**New internal links:**

- `/howto/how-to-create-smart-contract` → `/howto/how-to-write-blockchain-technical-specification`;
- `/howto/how-to-create-smart-contract` → `/howto/how-to-set-up-blockchain-monitoring`.

## Validation (31 December 2026, local production build)

| Check                                             | Command                                                           | Result                                                                                                                                            |
| ------------------------------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| Duplicate slugs left in the three data sets       | `node dupe-drafts.mjs` (scratchpad script)                        | **0** (was 15)                                                                                                                                    |
| One entry per slug, correct id kept               | node import check                                                 | All 16 slugs resolve to the published id                                                                                                          |
| Types                                             | `npx tsc --noEmit -p .`                                           | Exit 0                                                                                                                                            |
| Lint                                              | `npx eslint lib/comparison.tsx components/howto/HowToContent.tsx` | Clean                                                                                                                                             |
| Formatting                                        | `npx prettier --check` on changed files                           | Clean                                                                                                                                             |
| Build                                             | `CIRCLE_NODE_TOTAL=9 npm run build`                               | Exit 0; 644 static pages; no errors or warnings in the log                                                                                        |
| Rendered HTML, all 17 URLs (`next start -p 3110`) | `node verify-drafts.cjs` (scratchpad script)                      | All 200, self-canonical, `index, follow`, one H1, no `opacity:0`. Every merged passage present, every draft-only phrase absent, new links present |
| Sitemaps                                          | same script                                                       | 21 files, 612 URLs, 0 duplicates; each of the 17 URLs listed once                                                                                 |
| Article `dateModified`                            | HTML JSON-LD                                                      | 2026-12-31 on edited pages; `/comparison/ethereum-vs-solana` stays 2026-12-18 (content unchanged)                                                 |
| Titles                                            | `npm run check:titles`                                            | 612 pages: 0 duplicate, 0 missing, 0 over 60 chars or 561px, 0 without brand, 0 with ellipsis                                                     |
| SEO, static                                       | `npm run test:seo`                                                | 1,213 passed, 0 failed, 0 warnings                                                                                                                |
| SEO, HTTP                                         | `node scripts/seo-validate.cjs --base http://localhost:3110`      | 2,739 passed, 0 failed, 0 warnings                                                                                                                |

Nothing was deployed, committed or pushed.

## Follow-up decisions (31 December 2026)

The owner left the four open items to the reviewer ("up to you"). They were resolved as follows.

1. **`/comparison/how-to-launch-a-token` (case 16) now returns a 301 to `/howto/how-to-launch-a-token`.**
   The redirect is in `config/content-redirects.json`. Three earlier reviews had already flagged it as the
   same how-to intent filed under `/comparison/`: the 11 Dec full audit, the token page's SEO package and the
   token-burn package. Its content is an older, shorter version of a topic the how-to covers in full. The
   redirect also drops the page from listings and sitemaps (`REDIRECTED_SLUGS` in `lib/comparison.tsx`). The
   data entry stays, as with the other redirected comparisons.
2. **Vendor-selection pages (cases 5, 14 and 17): kept separate.** Each answers a different question and they are
   cross-linked:
   - the listicle: the questions to ask;
   - the how-to: the verification steps;
   - the resources page: an 8-point evaluation.

   This review deliberately added material to each page that the others do not cover. Consolidation without
   traffic data would risk losing rankings for no clear gain.

3. **Token-law FAQ (case 13): not added.** The token guide already tells readers to get legal, tax and regulatory
   advice before launch. A FAQ on enforcement consequences would have to describe current SEC practice, which
   changed in 2025, and would go out of date quickly.
4. **Legacy generators: guarded, not deleted.** All 20 `scripts/convert-*.cjs` scripts would overwrite their
   hand-edited data file, not only the two how-to and listicle ones. Each now exits with an error unless it is
   given `--overwrite-hand-edits`. The "regenerate all" instructions in `data/index.ts` were replaced with a
   warning. The scripts stay in the repository for reference.

**Re-validation after these changes:**

- Build: exit 0, 643 pages.
- `/comparison/how-to-launch-a-token` returns a 301 to `/howto/how-to-launch-a-token`, which returns 200. That
  is one hop; a trailing-slash request gets Next's standard 308 first, as every other redirect does.
- The old URL is in no sitemap, and the hub and every built page have 0 links to it.
- The other 16 pages pass the rendered-HTML checks.
- `check:titles`: 611 pages, 0 problems.
- `test:seo`: 1,215 passed, 0 failed.
- HTTP SEO validation: 2,742 passed, 0 failed.
- `tsc`: exit 0.
- `node scripts/convert-howtos.cjs` exits 1 without writing anything.
