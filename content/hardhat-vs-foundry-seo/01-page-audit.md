# 01 · Page Audit: /comparison/hardhat-vs-foundry

Audited 11 December 2026 (repo + local production render). GSC before: 19 impressions, 0 clicks.

## Implementation before this package

| Part | Source |
|---|---|
| Route | `app/comparison/[slug]/page.tsx` (legacy comparison template: ComparisonHero, ComparisonArticle, ComparisonSidebar, ComparisonFAQ, ComparisonCTA) |
| Body | `data/comparisons.js`, slug `hardhat-vs-foundry` (featured answer, one table, two lists, one FAQ) |
| Second body | GSC keyword supplement `content/gsc-keywords/comparison-hardhat-vs-foundry.md`, rendered by `KeywordSupplement` (≈1,100 words, its own table and 4 FAQs) |
| Title / description | `config/title-overrides-2026.ts` ("Hardhat vs Foundry: Which Solidity Tool? \| Clickmasters"), `config/description-overrides.ts` |
| Schema | FAQPage only (1 page FAQ + 4 supplement FAQs); no Article, no BreadcrumbList from this route |
| Hub | `lib/comparison-topics.ts` decider: "TypeScript (Hardhat) or Solidity with fast fuzzing (Foundry)" |
| Inbound links | Comparison hub, best blockchain development tools listicle, QA testing strategy, smart contract development, blockchain technology stack, how to build a blockchain application, and others (`grep -r hardhat-vs-foundry`) |

## Problems

| # | Problem | Severity |
|---|---|---|
| 1 | Hero H1 "…Should You Use in 2025?"; excerpt calls Foundry "the production standard" | High |
| 2 | Technically wrong for Hardhat 3: "Hardhat uses JavaScript/TypeScript" tests only; fuzz "Limited"; invariant "Not built-in"; gas reporting "Plugin required" | High |
| 3 | Unsupported numbers: "10–100× faster", "10-minute Hardhat suite = 6-second Foundry suite", "Industry adoption: Declining for new projects"; `forge fuzz` (no such command) | High |
| 4 | Unverifiable company claims: "We write all new smart contract projects in Foundry"; supplement: "Most teams we have moved finish the migration within two or three sprints" | High |
| 5 | Two overlapping bodies (data + supplement) with different tables and recommendations | Medium |
| 6 | No code examples, no deployment comparison beyond one line, no decision matrix, no migration steps for config/remappings/CI, no sources | Medium |
| 7 | Hardhat 2 end of life (by 1 June 2027) not mentioned | Medium |
| 8 | CTA secondary "Download the Framework Guide" with no download | Low |
| 9 | No Article or BreadcrumbList schema; generic OG image `/assets/hardhat-vs-foundry.webp` | Low |

## Decision

Keep the URL. Rebuild as a registered content page (Article schema via `schema: "article"`), same pattern as the listicle and resource rebuilds. Every framework claim checked against official docs for Hardhat 3.25.0 and Foundry 1.10.1.
