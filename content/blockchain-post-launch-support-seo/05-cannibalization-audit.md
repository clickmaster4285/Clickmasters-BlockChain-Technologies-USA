# 05 — Cannibalization Audit

## 1. Ownership

| Page | Primary | Relationship |
|---|---|---|
| /services/blockchain-quality-outcomes | blockchain development quality | Parent pillar; reserved "blockchain maintenance and support" for this page and now links here with that anchor |
| /services/blockchain-post-launch-support | blockchain maintenance and support | This page |
| /services/blockchain-development-benefits | blockchain development benefits | Sibling; its "Support after launch" section now links here |
| /services/blockchain-technology-stack | blockchain technology stack | Its "Keeping the Stack Current" now links here for upgrades and migrations |
| /process/crypto-wallet-key-management | key management | Linked for depth; not repeated |
| /process/smart-contract-audit-process | audit process | Linked for changed-code review |
| /cost/blockchain-development-cost | cost, incl. ongoing costs | Linked for budgets; no figures repeated here |

## 2. Overlap checked

| Page | Overlap | Resolution |
|---|---|---|
| Pillar | "Support after go-live" gate row | Pillar = one row; this page = the detail |
| Tech stack | Pectra, Fusaka and Defender dates | Same facts, different job: there for keeping tools current, here for planning upgrades. Glamsterdam added only here |
| Homepage `#process` | Launch & support step | Homepage stays a summary |

## 3. Nav and pillar changes

- `nav-config.ts`: "Post-Launch Support" href `/#process` → `/services/blockchain-post-launch-support`.
- `nav-config.ts`: How We Work group "Build & Verify" renamed "Build, Verify & Support". Added "Maintenance & Support" → the same page (keeps three columns; a fourth group would wrap).
- `PLANNED_NAV_PAGES`: "How We Work › Maintenance & Support" removed.
- Pillar table: `[Post-launch support](/#process)` → `[Blockchain maintenance and support](/services/blockchain-post-launch-support)` (files 08 and 11, rebuilt).
- PillarLinks renders "Why ClickMasters · Quality & Outcomes". The How We Work group has no pillar href, so it adds no card.

## 4. Prices

None. `/cost/blockchain-development-cost` publishes ongoing-cost figures in an FAQ; this page links to it rather than repeating them, because of the open price-conflict issue.
