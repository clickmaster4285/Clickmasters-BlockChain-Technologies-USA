# 05 — Cannibalization Audit

**Decision: this URL is the single owner of "smart contract upgrade patterns". Keep it and write the full package. The former duplicate was redirected here (owner decision, already applied before this package).**

Checked 9 December 2026: `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/calculators.js` (working tree and `HEAD`), all registered content pages (`scripts/content-pages/pages.mjs`) and `config/content-redirects.json`.

## The twin that was removed (step 2, done by the owner)

| Former page | What it was | What happened |
|---|---|---|
| `/calculators/smart-contract-upgrade-patterns` (legacy `data/calculators.js` entry id 8, slug `tools-smart-contract-upgrade-patterns`, "Blockchain Smart Contract Upgrade Patterns — Decision Guide") | Same head term and intent as this URL: immutable vs transparent vs UUPS vs diamond, plus an upgrade timelock | **301 → `/services/smart-contract-upgrade-patterns`** in `config/content-redirects.json`. Entry removed from `data/calculators.js` and its `resourceTypeMap` key from `lib/calculators.ts` |
| `/calculators/tools-smart-contract-upgrade-patterns` (old alias) | Pointed at the calculator URL | Retargeted to **301 → `/services/smart-contract-upgrade-patterns`** directly (no chain) |

Both redirects confirmed on a local dev server on 9 December 2026: `301` with `Location: /services/smart-contract-upgrade-patterns` (file 10 §2). Valid substance from the calculator page (four-option structure, the `_authorizeUpgrade` lock-out risk, "admin cannot call implementation functions") was folded into this page; its errors were corrected (file 01, file 06). No rendered page links to the calculator URL any more: a repo-wide search for `calculators/smart-contract-upgrade-patterns` finds only the redirect map, `md/BLOCKCHAIN_SEO_FIX_REPORT.md` and markdown packages (planning notes, not rendered).

## Other overlaps

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/smart-contract-design-patterns` (registered today) | Covers upgradeability as one of eleven patterns, with a short options table and a UUPS sketch | **Different head term** ("design patterns"). It links here with "smart contract upgrade patterns guide" for the decision; this page links back for access control, reentrancy, oracles and clones, and does not use "design patterns" in its title or H1 |
| `/comparison/upgradeable-vs-immutable-smart-contracts` (legacy `data/comparisons.js` id 35) | Upgradeable vs immutable trust trade-off; lists transparent, UUPS and beacon briefly | **Different intent** (a two-way comparison). Its keyword stays with it: this page treats "immutable" as one option, links there from the decision section ("upgradeable vs immutable comparison") and Related, and keeps "vs immutable" out of title, H1 and meta. Problems on that page listed in file 10 §6 |
| `/tools/smart-contract-security-checklist` (registered) | Pre-audit checks incl. an upgradeability section mapped to OWASP SC10:2026 | Different intent (checklist). Linked from key points, testing step and Related; OWASP named once |
| `/process/smart-contract-audit-process` (registered) | How an audit runs | Different intent; linked from How We Build It and Related |
| `/services/smart-contract-development` (registered) | Build service; mentions proxies | Different intent; linked in Related |
| `/process/dao-governance-design` (legacy `data/process.js`) | Governance design (voting, proposals) | Different scope; linked once from the governance section for governance beyond upgrades |
| `/cost/smart-contract-development-cost` | Prices incl. the proxy cost note | Starting points copied and linked |
| `/process/defi-protocol-security` | Protocol-level security | Linked in Related |
| `data/industries.js`, `data/hire.js`, `data/howtos.js`, `data/costs.ts` (other entries), other registered pages | No upgrade-pattern page | No overlap |

## Keyword ownership (recorded for the related pages)

| Keyword | Owner |
|---|---|
| smart contract upgrade patterns, UUPS vs transparent proxy, beacon proxy, diamond proxy (ERC-2535), storage collision / ERC-7201 for upgrades, upgrade timelock, freezing a proxy | **This page** |
| upgradeable vs immutable smart contracts | `/comparison/upgradeable-vs-immutable-smart-contracts` |
| smart contract design patterns | `/services/smart-contract-design-patterns` |
| smart contract security checklist, OWASP Smart Contract Top 10 2026 | `/tools/smart-contract-security-checklist` |
| smart contract audit process | `/process/smart-contract-audit-process` |
| smart contract development services | `/services/smart-contract-development` |
| smart contract development cost | `/cost/smart-contract-development-cost` |
| DAO governance design | `/process/dao-governance-design` |

## Inbound links (existing)

Seven content pages link to `/services/smart-contract-upgrade-patterns` (search of `data/content-pages/*.json`): `/services/smart-contract-design-patterns` (key points, upgradeability section, Related), `/solution`, `/process`, `/process/smart-contract-audit-process`, `/process/blockchain-architecture-design`, `/services/blockchain-qa-testing-strategy` and `/blogs/blockchain-vs-traditional-software-development`. Legacy `data/services.ts` (design-patterns entry, line ~3061) still lists the old `/smart-contract-upgrade-patterns/` path; it is shadowed by the registered content page and not rendered.

## Duplicate entries

`data/services.ts` has one `smart-contract-upgrade-patterns` entry (line ~8728). It is shadowed by the content page once registered; the file is not edited (same approach as the sibling packages).
