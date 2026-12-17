# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry plus the generic service template `app/service/[...slug]/page.tsx`, compared with `/hire/hire-solidity-developer` (`data/hire.js` id 20, ~1747–1826, rendered by `app/hire/[slug]/page.tsx`). The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "hire-solidity-developer"` in `data/services.ts` (8983–9050 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One in `data/services.ts` (`grep -c` → 1). The **same slug** exists in `data/hire.js` (1749), which renders at `/hire/hire-solidity-developer`; different folder, different text. `data/md-services.js` 15005 holds an old copy (`url: "/hire-solidity-developer/"`; not imported) |
| Title | No override; entry title "How to Hire a Solidity Developer — The Vetting Process That Filters Out Pretenders" |
| Meta description | No override; excerpt-derived |
| Canonical / robots | Self-canonical; indexable; in the services sitemap |
| Body | "The Three-Stage Vetting Process" (portfolio review on Etherscan; three security questions on reentrancy, flash-loan oracle manipulation, proxy storage layout; a seeded-vulnerability code review), a compensation table, a remote/contract-rates note (~650 words) |
| FAQs | One: whether Code4rena / audit-competition participation means a candidate is ready to hire |
| Sources | None |
| `internalLinks` (not rendered) | `/blockchain-development-services/`, `/smart-contract-development/`, `/how-to-choose-blockchain-development-company/` |
| Page type | A hiring guide (how to vet, what to pay) under `/services/`. No ClickMasters offer. It is a `/hire/*` guide in the wrong folder, with the same slug as the existing `/hire/` guide |

## Claims in the legacy copy

| Legacy item | Problem | Position on `/hire/hire-solidity-developer` |
|---|---|---|
| "Compensation Benchmarks (US Market, 2025)": Junior "$90K–$130K", Mid "$130K–$180K", Senior "$180K–$250K", Architect "$250K–$400K", plus equity "0.1–0.3%" … "0.5–1.5%" | **Unsourced salary and equity figures.** They also **conflict** with the target (Mid "$150K–$220K", Senior "$220K–$380K") | Not moved. Target has its own unsourced rates (owner note) |
| "Remote: add 0–15% … Contract rates: 1.5–2× annual salary equivalent divided by 2080 hours" | Unsourced rule of thumb | Not moved |
| "The Solidity developer market is flooded with candidates who completed tutorials but cannot write production code"; title "Filters Out Pretenders" | Unsourced generalisation; dismissive tone | Not moved |
| Stage 1: ask for mainnet contract addresses; check verified source and transaction history on Etherscan | Accurate, practical | Not on target; partly covered by `/hire/hire-smart-contract-developer` ("Verify experience through deployed mainnet contracts and published audit reports"). Optional gap (file 05 §5) |
| Stage 2 questions: reentrancy and checks-effects-interactions; Uniswap V2 spot-price oracle manipulation via flash loan (TWAP or Chainlink fix); proxy storage layout | Accurate. Two details dated: "borrows $1B" is an exaggerated example; OpenZeppelin Contracts 5.x uses ERC-7201 namespaced storage rather than `uint256[50] __gap` for upgradeable contracts | Target's senior profile names reentrancy, oracle manipulation and access control; `/hire/hire-smart-contract-developer` has a "Technical Interview Questions (EVM/Solidity)" section |
| Stage 3: 200-line contract with seeded vulnerabilities, graded on Critical/High findings | Accurate, useful | Not on target. Optional gap |
| FAQ: "Cyfrin Audit Competitive Analysis or Code4rena" | "Cyfrin Audit Competitive Analysis" is not a known programme name (Cyfrin runs CodeHawks competitive audits). The point (competition findings show security knowledge; shipped mainnet code shows delivery) is sound | Not on target. Optional gap, with corrected naming |

No NDA, fixed-price, award, client-name or 24/7 claims.

## Topic coverage compared with existing pages

| Legacy topic | Where it is already covered |
|---|---|
| Head term "hire Solidity developer" | `/hire/hire-solidity-developer` (title "Hire Solidity Developer — Expert Ethereum Smart Contract Development"; description override `config/description-overrides.ts` 153–154 "…the skills to test, the security experience to look for, and how to evaluate candidates"; second slot in `lib/hire.ts` featured list, line 407; linked from the `/hire` hub as "Solidity developers", `content/hire-page-seo/07-new-hire-page-content.md` 64) |
| Junior vs senior skills, what to pay | `/hire/hire-solidity-developer` "The Solidity Skills That Separate Junior from Senior", rates featured answer |
| Interview questions | `/hire/hire-smart-contract-developer` "Technical Interview Questions (EVM/Solidity)" |
| Building contracts as a project | `/services/smart-contract-development` (registered) |

Every topic except the three-stage vetting structure is covered elsewhere. Legacy-only content is that structure (useful, optional for the target) plus unsourced, conflicting pay figures.

## Decision

Not distinct (file 05). 301 to `/hire/hire-solidity-developer`, same pattern as `/services/hire-gamefi-developer` and `/services/hire-web3-full-stack-developer`. Remove the `data/services.ts` entry. Owner applies; nothing outside this folder edited.
