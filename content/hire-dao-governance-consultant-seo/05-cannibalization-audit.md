# 05 — Cannibalization Audit

**Checked:** 8 December 2026 by repo grep (no live crawl) over `app`, `components`, `lib`, `config`, `data` (generated `data/content-pages/*.json` and `data/keyword-supplements.json` noted separately), `middleware.ts`, `content/gsc-keywords` and all 95 `source:` markdown files registered in `scripts/content-pages/pages.mjs`, for `/services/hire-dao-governance-consultant` followed by `"`, `'`, `)`, `#`, `?` or line end. Compared against the `/hire/*` guides in `data/hire.js` (rendered by `app/hire/[slug]/page.tsx`; 30 entries, none about DAOs or governance), the `/hire` hub, `/process/dao-governance-design` (`data/process.js` ~1078), `/howto/how-to-create-dao`, `/listicles/how-daos-work`, `/case-studies/case-study-token-launch-dao-governance` (registered), `/services/vetoken-governance-economics`, `/services/enterprise-blockchain-governance` and `/process/enterprise-blockchain-governance`. No registered DAO service or DAO governance content page exists (all 95 registered paths checked).

## 1. Decision: not distinct. 301 to `/process/dao-governance-design`

1. **Same topic.** Everything accurate on the legacy page (token-weighted voting and plutocracy, whale capture, voter apathy, flash-loan and accumulation attacks, snapshot-based balances, timelocks, delegation) is the subject of `/process/dao-governance-design`, which covers it in more depth (three failure modes, parameter design, ERC20Votes delegation, treasury controls, on-chain vs Snapshot FAQ).
2. **The site already treats the process page as the DAO governance hub.** Six registered pages link it: the process hub (`content/blockchain-development-process-hub-seo/11-page-content.md` 160), portfolio (85), the DAO governance case study (120), token burn mechanisms (210), Cosmos appchain (317) and the legal industry page (250, next to the legacy link). The smart contract development package notes "No DAO service page exists" and points governance design there (`content/smart-contract-development-seo/05-…` 107).
3. **The `/hire/` precedent does not fit cleanly, so the folder rule gives way to the topic.** `/services/hire-gamefi-developer` and `/services/hire-web3-full-stack-developer` went to `/hire/*` guides with the same head term. There is no `/hire/*` DAO or governance guide. The nearest, `/hire/hire-blockchain-consultant`, is about use-case assessment and vendor selection and never mentions DAOs; the `/hire` hub is generic. Either would lose the topic.
4. **Not worth building `/hire/hire-dao-governance-consultant`.** "Hire DAO governance consultant" is a narrow modifier of "DAO governance design"; the buyer wants governance designed, which is what the process page describes and its CTA asks for ("Ready to Design Your DAO Governance?"). A hire guide would repeat the same failure-mode content with a rates section that cannot be sourced.
5. **Legacy-only content is not worth keeping.** Unsourced rates and engagement prices, an unsourced turnout statistic, and "governance mining" as an uncaveated fix (file 01). Legal wrappers are covered better on `/industries/blockchain-development-legal` and `/howto/how-to-create-dao`.
6. **Small inbound equity.** No nav, footer, homepage or override link; two rendered body links (§3), plus listing and related cards.

**Decision:** 301 `/services/hire-dao-governance-consultant` → `/process/dao-governance-design`.

## 2. Related pages

| Page | Overlap | Resolution |
|---|---|---|
| `/process/dao-governance-design` (`data/process.js` ~1078; description override `config/description-overrides.ts` 312; not a redirect key) | Total on topic; legacy adds hiring framing and prices only | **Redirect target.** Does not link to this URL, so no self-link to remove |
| `/howto/how-to-create-dao` (`data/howtos.js` 2832, with a second entry at 4921; GSC supplement) | Forming a DAO, legal wrappers, Governor + Safe + Snapshot | Unaffected; its supplement links here (§3 row 1); repoint |
| `/industries/blockchain-development-legal` (registered) | DAO legal entities | Unaffected; links here and to the target on one line (§3 row 2) |
| `/case-studies/case-study-token-launch-dao-governance` (registered) | Worked example | Unaffected; already links the target |
| `/services/vetoken-governance-economics` (legacy) | Vote-escrow | Unaffected; target could link it (§5) |
| `/listicles/how-daos-work` | DAO explainer | Unaffected |
| `/services/enterprise-blockchain-governance`, `/process/enterprise-blockchain-governance` | Consortium governance, not DAOs | Unaffected; not a target |
| `/hire`, `/hire/hire-blockchain-consultant` | Hiring intent, no DAO content | Considered and rejected as targets (§1.3) |
| `/services/hire-gamefi-developer`, `/services/hire-web3-full-stack-developer` | Precedents | Already in `config/content-redirects.json` (the second has a corrupted value; README owner notes) |

## 3. Inbound links to `/services/hire-dao-governance-consultant`

| # | Source | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/gsc-keywords/howto-how-to-create-dao.md` (renders as a keyword supplement on `/howto/how-to-create-dao`) | 70 | `If you want help with how to form a DAO end to end, our [DAO governance consultants](/services/hire-dao-governance-consultant) work alongside your legal counsel on structure, token design and contracts.` (first sentence of the paragraph) | `If you want help with how to form a DAO end to end, our team works alongside your legal counsel on structure, token design and contracts; see how we approach [DAO governance design](/process/dao-governance-design).` The how-to page does not otherwise link the target, so this is a real replacement. Then `node scripts/keyword-supplements/build.mjs` |
| 2 | `data/keyword-supplements.json` | generated | same link | Regenerated by row 1's build |
| 3 | `content/blockchain-development-legal-seo/11-page-content.md` (renders `/industries/blockchain-development-legal`) | 250 | `- [DAO governance design](/process/dao-governance-design) and [DAO governance consultants](/services/hire-dao-governance-consultant) for governance models.` | `- [DAO governance design](/process/dao-governance-design) for governance models.` (the line already links the target). Then `node scripts/content-pages/build.mjs` |
| 4 | `data/content-pages/blockchain-development-legal.json` | generated | same link | Regenerated by row 3's build |
| 5 | `data/industries.js` (unrendered fallback for the legal industry page) | 9997 | `          "[DAO governance design](/process/dao-governance-design) and [DAO governance consultants](/services/hire-dao-governance-consultant) for governance models.",` | `          "[DAO governance design](/process/dao-governance-design) for governance models.",` |
| 6 | `/services` listing, related cards | generated from `data/services.ts` | "Hire DAO Governance Consultant — …" | Disappear when the entry (2313–2372) is removed |

No self-links: the target page does not link this URL. Not referenced in: `config/title-overrides-2026.ts`, `config/description-overrides.ts`, `config/content-redirects.json`, `components/landing/nav-config.ts`, `app`, `lib`, `middleware.ts`, any `data/hire.js` or `data/process.js` entry, or any other registered source markdown.

Old-style unrendered references: no other `data/services.ts` entry has `"/hire-dao-governance-consultant/"` in its `internalLinks`; the only occurrences are the entry's own `url:` (2317) and `data/md-services.js` 1530 (`url:` in the meta of `dao_sports_qa_tax_dr_mobile`; file not imported by `app` or `lib`; note only).

## 4. Keyword ownership

| Keyword | Owner |
|---|---|
| DAO governance design; DAO governance consultant / consulting; DAO voting mechanism design; governance attacks; quorum and timelock parameters | `/process/dao-governance-design` |
| how to create / form a DAO; DAO legal wrapper | `/howto/how-to-create-dao` |
| DAO legal entity for law firms and legal teams | `/industries/blockchain-development-legal` |
| vote-escrow / veToken | `/services/vetoken-governance-economics` |
| what is a DAO / how DAOs work | `/listicles/how-daos-work` |
| hire blockchain consultant | `/hire/hire-blockchain-consultant` |
| `/services/hire-dao-governance-consultant` | **None — redirect** |

## 5. Content gaps (optional, for the target page; not applied)

Nothing must move. If the owner later gives `/process/dao-governance-design` a full package, these would absorb the legacy page's useful ideas and the "consultant" intent:

1. **Voting models beyond token-weighted:** quadratic voting (and its dependence on identity, since per-wallet rules are easy to split across wallets), conviction voting, vote-escrow (link `/services/vetoken-governance-economics`). Source for the Governor building blocks: [OpenZeppelin Contracts governance docs](https://docs.openzeppelin.com/contracts/5.x/governance).
2. **Legal structure and governance together:** one short section linking `/howto/how-to-create-dao` and `/industries/blockchain-development-legal`; why an unwrapped DAO can be treated as an unincorporated association ([CFTC press release 8715-23, Ooki DAO judgment, June 2023](https://www.cftc.gov/PressRoom/PressReleases/8715-23); verify link). Wyoming DAO LLC and DUNA are already sourced on the legal page; reuse those sources.
3. **Proposal hygiene:** plain-language summaries and structured proposal templates as a turnout fix.
4. **A "what a governance design engagement includes" section** that turns the guide into an offer, using approved claims only: one project lead; parameters specified, then Governor, timelock and treasury contracts built and independently audited before launch; the client's multisig signers hold the keys and own the code and accounts; four ways to work. No prices, no durations presented as standard.

Rejected: the "$250-450/hour" and "$60,000-$150,000" figures, the "<10% participation" statistic, and governance mining as a recommended fix.
