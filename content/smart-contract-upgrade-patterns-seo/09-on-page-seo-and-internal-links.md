# 09 — On-Page SEO and Internal Links

## Metadata (applied)

| Field | Value | Where |
|---|---|---|
| Title | Smart Contract Upgrade Patterns and Proxies \| Clickmasters (58 chars, 539px) | `config/title-overrides-2026.ts`, `pages.mjs` meta.title |
| Description | Smart contract upgrade patterns compared: UUPS, transparent, beacon and diamond proxies, immutable contracts, ERC-7201 storage and timelocked upgrades. (151 chars) | `config/description-overrides.ts`, `pages.mjs` |
| H1 | Smart Contract Upgrade Patterns: UUPS, Transparent, Beacon and Diamond Proxies | `pages.mjs` h1 and file 11 |
| Canonical | /services/smart-contract-upgrade-patterns | Route default |
| OG image | og-smart-contract-upgrade-patterns.webp (1200×630) | `pages.mjs` og |
| Redirects in | /calculators/smart-contract-upgrade-patterns, /calculators/tools-smart-contract-upgrade-patterns (301) | `config/content-redirects.json` (owner change, before this package) |

## Heading tree (rendered, checked on a local dev server, 9 Dec 2026)

- H1 Smart Contract Upgrade Patterns: UUPS, Transparent, Beacon and Diamond Proxies
  - H2 The Upgrade Patterns Compared (hero CTA anchor `#the-upgrade-patterns-compared`)
  - H2 How a Proxy Upgrade Works
  - H2 Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond (image)
  - H2 Four Incidents That Shaped Upgrade Safety
  - H2 UUPS in OpenZeppelin 5.x: A Locked, Namespaced Implementation (compiled sketch)
  - H2 Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It (image, compiled sketch)
  - H2 Transparent Proxies and ProxyAdmin in OpenZeppelin 5.x
  - H2 Beacon Proxies for Many Identical Instances (compiled sketch)
  - H2 Diamonds (ERC-2535): When One Contract Is Not Enough
  - H2 Upgrade Governance: Multisig, Timelock and an Exit Window (image, compiled sketch)
  - H2 Immutable Contracts, Migration and Freezing an Upgradeable Contract
  - H2 Before Every Upgrade: The Release Steps
  - H2 Mistakes We Correct
  - H2 Who Does What
  - H2 How We Build It
  - H2 Cost
  - H2 FAQ (10 H3 questions)
  - H2 Plan Your Upgrade Strategy
  - Template: "Discuss your project", "At a glance", "Related services and guides" (from the Related section)

## Internal links (outbound)

| Anchor | Destination | Section |
|---|---|---|
| smart contract security checklist / security checklist | /tools/smart-contract-security-checklist | Key points, How We Build It step 4, Related |
| smart contract design patterns / design patterns | /services/smart-contract-design-patterns | Key points, decision step 2, Related |
| upgradeable vs immutable comparison | /comparison/upgradeable-vs-immutable-smart-contracts | Decision step 1, Related |
| DAO governance design | /process/dao-governance-design | Governance, Related |
| blockchain technical due diligence | /tools/blockchain-technical-due-diligence | How We Build It |
| blockchain QA and testing | /services/blockchain-qa-testing-strategy | How We Build It step 4 |
| smart contract audit process | /process/smart-contract-audit-process | How We Build It step 5, Related |
| blockchain maintenance and support | /services/blockchain-post-launch-support | How We Build It step 6 |
| smart contract development cost guide | /cost/smart-contract-development-cost | Cost |
| Smart contract development | /services/smart-contract-development | Related |
| DeFi protocol security | /process/defi-protocol-security | Related |
| Book a Free Strategy Call | /contact | Hero, closing |

All destinations exist: `seo-validate --static` 778 passed, 0 failed; the legacy (non-content-page) destinations also returned 200 on the dev server.

## External links

Parity GitHub issue #6995 and Parity post-mortem, OpenZeppelin UUPS post-mortem (forum), Immunefi Wormhole bugfix review, Audius post-mortem. All primary and dated (file 06). Standards are named with their status (checked on eips.ethereum.org) but not linked, to keep the link count proportionate.

## Inbound links

| From | Anchor | Status |
|---|---|---|
| `/services/smart-contract-design-patterns` | smart contract upgrade patterns guide | Existing (3 places) |
| `/solution`, `/process`, `/process/smart-contract-audit-process`, `/process/blockchain-architecture-design`, `/services/blockchain-qa-testing-strategy`, `/blogs/blockchain-vs-traditional-software-development` | various | Existing |
| 301s from the two calculator URLs | — | Existing (owner change) |
| `/comparison/upgradeable-vs-immutable-smart-contracts` | "smart contract upgrade patterns" from its Proxy Types section | Recommended, not applied (legacy comparison entry; other page) |
| `/services/smart-contract-development` | "upgrade patterns" | Recommended, not applied (other package) |

## Schema

Rendered: Organization, WebSite, Service, BreadcrumbList (one), FAQPage (one, 10 questions). Legacy declared Article; the content-page template uses Service, which fits a service URL.
