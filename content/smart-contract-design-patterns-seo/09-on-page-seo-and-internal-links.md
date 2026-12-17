# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Smart Contract Design Patterns for Solidity \| Clickmasters (58 chars) | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Smart contract design patterns for Solidity: access control, checks-effects-interactions, pull payments, proxies, clones, oracle guards and anti-patterns. (154 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Smart Contract Design Patterns: Access Control, Reentrancy, Upgrades and Oracles | `pages.mjs` h1 and file 11 |
| Canonical | /services/smart-contract-design-patterns | Route default |
| OG image | og-smart-contract-design-patterns.webp (1200×630) | `pages.mjs` og |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Smart Contract Design Patterns: Access Control, Reentrancy, Upgrades and Oracles
  - H2 The Patterns at a Glance (hero CTA anchor `#the-patterns-at-a-glance`)
  - H2 Three Incidents Behind Today's Patterns
  - H2 Access Control: Ownable2Step, Roles and a Timelocked Admin
  - H2 Checks-Effects-Interactions, Reentrancy Guards and Pull Payments (image)
    - H3 A reward pool that uses four patterns at once (compiled sketch)
  - H2 Pausable Contracts and Circuit Breakers
  - H2 Upgradeability: Proxies or Immutable Contracts (image)
    - H3 A UUPS implementation with namespaced storage (compiled sketch)
  - H2 Factories and Minimal Proxy Clones (ERC-1167) (compiled sketch)
  - H2 Oracle Patterns: Push Feeds, Staleness Checks and TWAPs (image, compiled sketch)
  - H2 Commit-Reveal for Sealed Bids and Fair Choices (compiled sketch)
  - H2 Token Patterns: ERC-4626 Vaults, Permit and Permit2 (compiled sketch)
  - H2 Anti-Patterns We Remove
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Review Your Contract Design
  - Template: "Discuss your project", "At a glance", "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| smart contract security checklist / security checklist | /tools/smart-contract-security-checklist | Key points, How We Build It step 4, Related |
| smart contract upgrade patterns guide | /calculators/smart-contract-upgrade-patterns | Key points, Upgradeability, Related |
| upgradeable vs immutable comparison | /comparison/upgradeable-vs-immutable-smart-contracts | Upgradeability, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| blockchain QA and testing | /services/blockchain-qa-testing-strategy | How We Build It step 4 |
| smart contract audit process | /process/smart-contract-audit-process | How We Build It step 5, Related |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It step 6 |
| smart contract development cost guide | /cost/smart-contract-development-cost | Cost |
| Smart contract development | /services/smart-contract-development | Related |
| DeFi protocol security | /process/defi-protocol-security | Related |
| DeFi development company | /services/defi-development-company | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

All destinations exist (seo-validate static: 774 passed, 0 failed; the four legacy destinations also returned 200 on the dev server).

## External links

Ethereum Foundation blog (2016), ethereum.org history, GitHub issue #6995, Parity and Harvest post-mortems, The Block, Chainlink docs (2), Uniswap Permit2 docs. All dated or primary (file 06).

## Inbound links

| From | Anchor | Status |
|---|---|---|
| `/solution` (content page + `app/solution/page.tsx`) | Smart contract design patterns | Existing |
| `/services/smart-contract-development` | "design patterns" / "checks-effects-interactions pattern" | Recommended, not applied (other package) |
| `/tools/smart-contract-security-checklist` sections 1, 6, 8 | "design patterns" | Recommended, not applied |
| `/calculators/smart-contract-upgrade-patterns` | "smart contract design patterns" | Recommended, not applied |

## Schema

Rendered: Organization, WebSite, Service, BreadcrumbList (one), FAQPage (one, 10 questions). Legacy declared Article; the content-page template uses Service, which fits a service URL.
