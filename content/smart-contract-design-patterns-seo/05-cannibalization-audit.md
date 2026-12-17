# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/blogs.ts`, `data/technologies.ts`, `data/calculators.js`, `data/tools.js`, `data/templates.js`, `data/glossary.js`, `data/faqs.js`, `data/listicles.js`, all registered content pages (`scripts/content-pages/pages.mjs`) and `config/content-redirects.json`. No other page has "design patterns" for smart contracts in its title, H1 or slug (the only other "Design Patterns" titles are token burn mechanics in `data/services.ts`).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/calculators/smart-contract-upgrade-patterns` (legacy `data/calculators.js`, slug `tools-smart-contract-upgrade-patterns`, served at the normalised path; `/calculators/tools-…` 301s to it) | Upgrade mechanisms: immutable, transparent, UUPS, diamond, upgrade timelock | **Different head term** ("upgrade patterns"). This page covers upgradeability as one of eleven patterns and links there for depth. It keeps "upgrade patterns" out of its title and H1 |
| `/services/smart-contract-upgrade-patterns` (legacy `data/services.ts`) | Same upgrade topic as the calculator | Not this page's twin; it competes with the calculator page instead (file 10 §6). Not linked from here, to avoid feeding that overlap |
| `/tools/smart-contract-security-checklist` (registered content page) | 60 pre-audit checks mapped to the OWASP Smart Contract Top 10: 2026; sections on access control, reentrancy, oracles, upgradeability | **Different intent** (a checklist to run before an audit). This page explains the patterns the checklist checks for. OWASP is not targeted here; linked from the key points, testing step and Related |
| `/process/smart-contract-audit-process` (registered) | How an audit runs | Different intent; linked from How We Build It and Related |
| `/services/smart-contract-development` (registered) | The build service; mentions CEI, reentrancy guards, proxies in passing | Different intent (hire a builder). Its package already plans to link "upgrade patterns" out; this page is the natural target for "design patterns" from the development page and the `/solution` hub (which already links here) |
| `/comparison/upgradeable-vs-immutable-smart-contracts` | Upgradeable vs immutable | Linked once from the upgradeability H2 |
| `/comparison/smart-contract-vulnerabilities` | "10 most common vulnerabilities, with code" | Vulnerability list, not patterns. Not linked (legacy code not reviewed) |
| `/templates/smart-contract-templates` | "Production-tested Solidity patterns" in the title; content is ERC-20 and ERC-721A templates | Template intent, not patterns. Not linked; its "production-tested" claim is noted in file 10 §6 |
| `/glossary/solidity-language-glossary`, `data/faqs.js` (CEI question, reentrancy guard term) | Definitions | Glossary intent; no change |
| `/hire/how-to-audit-smart-contract-yourself`, `/hire/hire-solidity-developer` | CEI as an interview or self-audit question | Different intent |
| `data/howtos.js`, `data/process.js`, `data/blogs.ts`, `data/technologies.ts` | No design-patterns page | No overlap |

## Keyword ownership (recorded for the related pages)

| Keyword | Owner |
|---|---|
| smart contract design patterns, solidity design patterns, solidity security patterns, checks-effects-interactions, pull over push, access control pattern, clone factory (ERC-1167), oracle guard patterns, commit-reveal, smart contract anti-patterns | **This page** |
| smart contract upgrade patterns, UUPS vs transparent vs diamond, upgrade timelock | `/calculators/smart-contract-upgrade-patterns` |
| upgradeable vs immutable smart contracts | `/comparison/upgradeable-vs-immutable-smart-contracts` |
| smart contract security checklist, smart contract audit checklist, OWASP Smart Contract Top 10 2026 | `/tools/smart-contract-security-checklist` |
| smart contract audit process | `/process/smart-contract-audit-process` |
| smart contract development services | `/services/smart-contract-development` |
| smart contract development cost | `/cost/smart-contract-development-cost` |

## Inbound links

Before: `/solution` (content page `blockchain-solutions.json` and `app/solution/page.tsx`) links here with the anchor "Smart contract design patterns". Legacy `md/` files link to the old `/smart-contract-design-patterns/` path (not rendered).

Recommended (not applied, to avoid editing other packages without review): `/services/smart-contract-development` could link "checks-effects-interactions pattern" or "design patterns" to this page; `/tools/smart-contract-security-checklist` sections 1, 6 and 8 could link "patterns" here.

## Duplicate entries

`data/services.ts` has one `smart-contract-design-patterns` entry (checked). It is shadowed by the content page once registered; the file is not edited.
