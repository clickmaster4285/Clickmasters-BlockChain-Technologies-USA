# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package (the local dev server was not used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "hire-dao-governance-consultant"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **One entry only**: lines 2313–2372. (`data/md-services.js` 1530 carries `url: "/hire-dao-governance-consultant/"` in the meta of an unrelated entry `dao_sports_qa_tax_dr_mobile`; that file is not imported by `app` or `lib`, so it does not render) |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Hire DAO Governance Consultant — Tokenomics and Voting Mechanism Design" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section |
| Canonical / robots | Self-canonical `/services/hire-dao-governance-consultant`; indexable; in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | Same as the entry title |
| Body | Seven short text sections (about 330 words): skill requirements intro, mechanism design literacy, historical pattern recognition, implementation pragmatism, legal awareness, common pitfalls (low participation, whale capture, complexity, governance attacks), "Salary/consulting rate". Plus the template's generic deliverables / timeline / estimate blocks |
| FAQs | None. `schema` lists `FAQPage`, but there is no FAQ section, so no FAQPage markup is emitted |
| Sources | None |
| `internalLinks` (not rendered) | `/how-daos-work/`, `/hire-tokenomics-designer/`, `/token-governance-smart-contract/` (old URL format; the last two are not routes) |
| Nav | No nav item. No `/hire/*` DAO guide exists (`data/hire.js`, 30 entries, checked) |
| Page type | A hiring guide ("what to look for when hiring governance expertise", rates) filed under `/services/` with `Service` schema. No ClickMasters offer, process or engagement model. Title promises "Tokenomics", which the body never covers |

## Claims in the legacy copy

| Legacy item | Problem | Position on `/process/dao-governance-design` |
|---|---|---|
| "Senior DAO governance consultants: $250-450/hour. Full governance design engagement (8-12 weeks): $60,000-$150,000" | **Unsourced, undated prices and duration.** Breaks the claims rules | Not moved |
| "Most DAOs see <10% of token holders participating in any given vote" | Unsourced statistic | Not moved. Target covers voter apathy as a failure mode without a figure |
| "Governance mining (rewards for participation)" as a fix for low turnout | Paying for votes rewards turnout, not informed votes, and can be farmed; presented with no caveat | Not moved |
| Token-weighted, quadratic and conviction voting; "pure token-weighted voting often leads to plutocracy" | Accurate framing | Partly covered (whale capture, delegation). Quadratic and conviction voting are a gap (file 05 §5) |
| Whale capture fixes: quadratic voting, conviction voting, vote-escrow with decay, per-address caps | Accurate list; per-address caps are easy to evade with multiple wallets without identity, which the copy does not say | Vote-escrow is owned by `/services/vetoken-governance-economics`; others are a gap |
| Governance attacks: flash loan or accumulation; fixes "snapshot-based voting (historical balance)", timelocks | Accurate (ERC20Votes checkpoints) | Covered: target "Governance attack (exploit)" (timelock, snapshot voting, proposal deposit) |
| Plain-English proposal summaries, structured templates, delegates | Accurate, useful | Delegation covered; proposal templates are a small gap |
| Legal wrappers: "Wyoming DAO LLC, Marshall Islands DAO, unincorporated association risk" | Accurate but thin; misses newer options (Wyoming DUNA, Utah DAO Act) | Not on the target. Covered with more depth on `/industries/blockchain-development-legal` (11 line 103: Wyoming DAO LLC or DUNA, Utah DAO, Tennessee DAO LLC) and `/howto/how-to-create-dao` (legal wrapper comparison) |
| "Implementation pragmatism" (theory must be codeable) | Generic | Target is itself implementation-focused (parameters, ERC20Votes delegation, multisig treasury) |

No NDA, fixed-price, award, client-name, team-size or 24/7 claims on the legacy page.

## Topic coverage compared with existing pages

| Legacy topic | Where it is already covered |
|---|---|
| DAO governance design: failure modes, parameters, delegation, attacks, treasury | `/process/dao-governance-design` (`data/process.js` 1076–1190; description override exists) |
| Voting models in practice (token launch with Governor, quorum, timelock) | `/case-studies/case-study-token-launch-dao-governance` |
| Forming a DAO, legal wrappers, Governor + Safe + Snapshot | `/howto/how-to-create-dao` (incl. GSC supplement `content/gsc-keywords/howto-how-to-create-dao.md`) |
| DAO entity structures and legal liability | `/industries/blockchain-development-legal` |
| Vote-escrow | `/services/vetoken-governance-economics` |
| What a DAO is | `/listicles/how-daos-work` |
| Hiring a consultant in general | `/hire/hire-blockchain-consultant` (strategy, vendor assessment; no DAO content) |

Every accurate topic is covered elsewhere except quadratic and conviction voting, which are optional additions to the target.

## Decision

Not distinct (file 05). 301 to `/process/dao-governance-design`. Remove the `data/services.ts` entry. Owner applies; nothing outside this folder edited.
