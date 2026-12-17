# 05 — Cannibalization Audit

## 1. Ownership

| Page | Primary | Relationship |
|---|---|---|
| /services/blockchain-quality-outcomes | blockchain development quality | Parent pillar; links here as "Smart contract security checklist" (unchanged) |
| /tools/smart-contract-security-checklist | smart contract security checklist | This page |
| /process/smart-contract-audit-process | smart contract audit process | Links here for pre-launch checks; this page links back for the audit itself |
| /services/blockchain-qa-testing-strategy | blockchain testing services | Section 9 links there for how tests are met |
| /process/defi-protocol-security | DeFi protocol security | Linked for protocol-specific checks |
| /tools/token-launch-checklist, /tools/nft-launch-checklist | launch checklists (business side) | Different intent; one linked from Related |

## 2. Overlap resolved

- The coverage thresholds (95%/88%) were removed. The QA page argues coverage is not the measure, so check 51 now asks for coverage to be reviewed and gaps explained.
- The deployment and response checks link to the post-launch support page instead of repeating it.

## 3. Template and map changes

- `app/tools/[slug]/page.tsx`: a content page registered at `/tools/<slug>` now takes precedence (metadata and body). Other tools are unchanged.
- `data/tools.js` id 11: title, excerpt, hero and featured answer synced, so the `/tools` listing card matches.
- `nav-config.ts`: "Our 50-point pre-launch security checklist." → "Our 60-point pre-audit security checklist."
- Title override added; description override replaced.
- PillarLinks renders "Why ClickMasters · Quality & Outcomes".

## 4. Prices

External only: Sherlock audit and re-audit ranges.
