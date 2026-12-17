# 05 — Cannibalization Audit

**Checked:** 5 December 2026 against `data/content-pages/*.json` (live titles and H1s), the children's SEO packages (`content/*-seo/03-keyword-research.md`), `data/costs.ts`, `data/md-services.js`, `data/blockchain-services.ts`, the sibling pillars' file 05, and the local server (every linked page returns 200).

## 1. Related pages

| Page | Live title | Primary keyword (owner's package) | Overlap | Handling on the pillar |
|---|---|---|---|---|
| /process/smart-contract-audit-process (nav "Blockchain Security Audits") | Smart Contract Audit Process: Steps, Findings & Launch | smart contract audit process | **Medium–high** (audit topic) | One H3 (~45 words) + audit-readiness H2 that covers only the build team's side, the auditor's role in two sentences, bounty and budgets. Stages, severity, report reading and selection detail are left to the child. 5 links, anchors "smart contract audit process" / "audit process" |
| /services/blockchain-consulting | Blockchain Consulting Services: Feasibility, Platform & Vendor | blockchain consulting services; secondaries incl. **blockchain advisory services** | **Medium** ("advisory") | Pillar's primary is the combined "advisory and security"; never uses "blockchain advisory services" alone or "blockchain consulting services". Strategy H2 summarizes in new words; deliverables table not repeated. 6 links, anchor "blockchain consulting" |
| /solution | Blockchain Solutions by Use Case & Industry | blockchain solutions (by use case) | Low | One H3 + one paragraph; 3 links, anchor "blockchain solutions by use case" |
| /technologies | Blockchain Platforms Compared: How to Choose | blockchain platforms | Low | One H3 + one sentence on platform-driven security; 3 links, anchor "blockchain platforms compared" |
| /hire | Hire Blockchain Developers & Dedicated Teams | hire blockchain developers | Low | One H3 + engineers H2 (~110 words) + FAQ; 6 links. Engagement models named, not compared in a table |
| /process/blockchain-architecture-design | (architecture design) | blockchain architecture design | **Medium** (threat model, keys, incident table) | Review-focused H2 with a different "what we check" table; incident table rebuilt around 2026 failure types (Binance, Bitget, Drift, Kelp) — Bybit/WazirX/Radiant rows stay on the child; admin-key FAQ rewritten. 3 links |
| /services/blockchain-qa-testing-strategy | Blockchain QA and Testing Services… | blockchain testing services | Low–medium | One bullet on testing; prices copied. 3 links |
| /process/crypto-wallet-key-management, /comparison/multisig-vs-hardware-vs-mpc-wallet, /comparison/custodial-vs-non-custodial-wallet | Key and custody pages | their own | Low–medium | Keys H2 stays at policy level; links out for mechanics |
| /howto/how-to-set-up-blockchain-monitoring, /services/blockchain-disaster-recovery-planning | Monitoring, DR | their own | Low | One bullet each; 2 links each |
| /howto/how-to-conduct-smart-contract-audit(-process), /listicles/top-smart-contract-auditors, /hire/hire-smart-contract-auditor, /resources/smart-contract-audit-preparation, /tools/smart-contract-security-checklist | Audit-adjacent guides | their own | Low | One link each from the audit-readiness bullets |
| Legacy `data/md-services.js` entry (url `/smart-contract-audit/`, "Smart Contract Audit Services") | Not routed (404 locally) | smart contract audit services | — | Phrase avoided. Its copy ("We manage independent smart contract security audits for every contract we deliver… zero-critical-finding results") conflicts with the site's current positioning; flag for removal if it is ever routed |
| /services/blockchain-engineering (sibling pillar, live) | Blockchain Engineering Services, End to End | blockchain engineering services | Low–medium (security H2) | Its 05 routes "security audits, blockchain security services" here. Linked twice (intro + Related) |
| /services/web3-digital-assets (sibling pillar, live) | Web3 & Digital Asset Development Services | web3 and digital asset development | Low (custody, losses) | Linked twice. Its custody table and losses chart are asset-focused; this page's are control-focused |

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | Pillar's role |
|---|---|---|
| blockchain advisory and security services; blockchain security services; web3 security services; audit readiness (overview); blockchain key management / opsec review (overview); blockchain incident response (overview); blockchain compliance readiness; blockchain security cost (cross-service) | **This page** | Own |
| smart contract audit process / steps / methodology | /process/smart-contract-audit-process | Link (5×) |
| smart contract audit services / audit company | Nobody (not offered for own code) | Avoid |
| blockchain consulting services / company; **blockchain advisory services** | /services/blockchain-consulting | Link (6×); phrase not used alone |
| blockchain solutions (by use case) | /solution | Link (3×) |
| blockchain platforms / comparison | /technologies | Link (3×) |
| hire blockchain developers; dedicated blockchain team | /hire | Link (6×) |
| blockchain architecture design | /process/blockchain-architecture-design | Link (3×) |
| blockchain testing services | /services/blockchain-qa-testing-strategy | Link (3×) |
| set up blockchain monitoring | /howto/how-to-set-up-blockchain-monitoring | Link |
| blockchain engineering services; web3 & digital asset development | Sibling pillars | Link (2× each) |
| `<product> development cost` | /cost/* | Link from cost rows |

## 3. Price consistency (every figure on the pillar)

| Pillar figure | Source on site | Status |
|---|---|---|
| Architecture review $5,000–$15,000, 1–2 wk; scoping sprint $8,000–$20,000, 2–3 wk; full design $25,000–$60,000, 4–8 wk | /process/blockchain-architecture-design (Cost and Timeline Ranges + FAQ) | Identical |
| Test strategy review $4,000–$10,000, 1–2 wk; audit-readiness sprint $12,000–$35,000, 2–5 wk; ongoing retainer from $6,000 a month | /services/blockchain-qa-testing-strategy (cost table + FAQ) | Identical |
| Audit by scope: simple contract $5,000–$12,000; complex $10,000–$25,000; small protocol $20,000–$45,000; mid-size $40,000–$80,000; large $80,000–$150,000+; economic modeling +20–40% | /cost/smart-contract-development-cost ("Audit cost by scope" table; "With economic attack modeling (DeFi) Add 20–40%") | Identical |
| Exchange audit across matching engine, wallets and API $40,000–$120,000 | /cost/crypto-exchange-development-cost (component "Security audit ($40,000–$120,000)" and FAQ "Total exchange audit scope: $40,000–$120,000") | Identical — **see conflict 2** |
| Re-audit of changed contracts $15,000–$50,000 | /cost/defi-development-cost ("Each protocol upgrade requires re-audit of changed contracts: $15,000–$50,000") | Identical |
| Managed monitoring $1,000–$5,000 a month; $10,000–$30,000 to build | /cost/defi-development-cost | Identical |
| Consulting fees "agreed after the requirements discussion" | /services/blockchain-consulting ("Fees depend on the scope … agreed after the requirements discussion") | Same wording sense; no figure published |
| Hiring "quoted after the requirements discussion" | /hire FAQ ("We provide a quote after the requirements discussion") | Same |
| Bug bounty median critical $20,000 | External (Immunefi); also on /services/blockchain-qa-testing-strategy | Identical |

### Conflicts between existing pages (flagged, not resolved)

1. **Single smart contract audit.** /cost/blockchain-development-cost says "$5,000–$20,000" for "a well-scoped security audit for a single smart contract"; /cost/smart-contract-development-cost splits it into simple $5,000–$12,000 and complex $10,000–$25,000. The pillar uses the more detailed smart-contract guide.
2. **Exchange audit.** /cost/blockchain-development-cost (body and FAQ "What is the cost of a blockchain security audit?") says **$40,000–$100,000**; /cost/crypto-exchange-development-cost says **$40,000–$120,000**. The pillar uses the exchange guide.
3. **DeFi audit.** /cost/blockchain-development-cost says "A full DeFi protocol audit with economic attack modeling: $30,000–$80,000"; the smart-contract guide expresses it as protocol-size ranges plus 20–40%; the QA child and the sibling pillars quote Sherlock's market range ($25,000–$100,000). Not shown as a single figure on the pillar.
4. **Audit-price stance.** /process/smart-contract-audit-process says "There is no reliable price list for audits" and answers its cost FAQ with "There is no standard price"; the cost guides publish ranges. The pillar shows the cost-guide ranges as "planning only" and says "the auditor's scoped quote is the number that counts", linking the child.
5. **"Every contract independently audited before deployment"** (trust line on /cost/smart-contract-development-cost and asset-tokenization cost guide) and the legacy `blockchain-services.ts` card ("Every contract we deploy … goes through a structured security review") read as guarantees. Not repeated on the pillar.
6. **Kelp DAO amount.** /process/blockchain-architecture-design says ~$292M (TRM); LayerZero's statement says ~$290M. The pillar uses LayerZero's figure.

Not used on the pillar: post-launch support "from $5,000 a month" (on /process; rejected for pillars); the earlier draft's "$3,000–$15,000 a month on a structured SLA" (no published source in that form).

## 4. Suggested follow-ups (not actioned; shared files)

- Align single-contract and exchange audit ranges across /cost/blockchain-development-cost, /cost/smart-contract-development-cost and /cost/crypto-exchange-development-cost.
- Review "every contract independently audited" trust lines and the `blockchain-services.ts` "Blockchain Security Audits" card wording against the "we do not audit our own code for launch" policy.
- Once registered, add an "up" link from each of the five children and from both sibling pillars to this page (file 09 §6).
