# 05 — Cannibalization Audit

## 1. Ownership

The pillar targets "blockchain development quality" only. It summarizes the three inner areas and hands their keywords to the inner pages.

| Child (nav) | Link now | Link after inner page is built | Anchor reserved |
|---|---|---|---|
| Security & Quality Standards | /tools/smart-contract-security-checklist ("Smart contract security checklist") | Same (already a real page) | "smart contract security checklist" |
| Client Benefits | **Live 7 Dec 2026:** /services/blockchain-development-benefits ("Blockchain development benefits") | — | "blockchain development benefits" |
| Post-Launch Support | /#process ("Post-launch support") | /services/blockchain-post-launch-support | "blockchain maintenance and support" |

**Guardrails kept on this page:** no reserved phrase appears in the title, H1, H2s or H3s. H3s are neutral ("Standards before launch", "Results for your business", "Support after go-live"). The checklist tool is the only live child; it is linked with its own keyword.

**When each inner page goes live:** (1) change its nav `href`; (2) replace the homepage-anchor link in the pillar's "at a glance" table with the inner page and its reserved anchor; (3) rebuild. PillarLinks then adds the "Why ClickMasters · Quality & Outcomes" card to that page automatically. The checklist tool is not a content page, so it shows no PillarLinks card.

## 2. Overlap checked

| Page | Overlap | Resolution |
|---|---|---|
| /services/blockchain-qa-testing-strategy | Testing | Pillar defines gates and outcomes; links there for test methods ("blockchain testing services") |
| /process/smart-contract-audit-process | Audit gate | Linked, not repeated |
| /services/blockchain-advisory-security | Incident response, keys | Pillar gives the reasons; links there for depth |
| /services/clickmasters-difference | Security steps (design → launch) | Difference page covers how we work; this page covers acceptance criteria and measures. Cross-linked both ways |
| /process | Phases | Gates sit inside the process; linked |
| **Planned "How We Work › Maintenance & Support"** (`PLANNED_NAV_PAGES`) | Same topic as the Post-Launch Support inner page | **Build one page** (`/services/blockchain-post-launch-support`) and point both nav items at it. Two pages would split the same keyword |

## 3. Prices on the page, traced

| Figure | Source | Status |
|---|---|---|
| Most DeFi audits $25,000–$100,000; re-audit $5,000–$20,000 per pass | Sherlock, updated 13 Nov 2026 | External, verified |
| Median critical bug bounty payout $20,000 | Immunefi, 20 Apr 2026 | External, verified (advisory 06 #11) |

No Clickmasters prices are quoted.

## 4. Conflicts found elsewhere

1. The nav description for Security & Quality Standards says "Our **50-point** pre-launch security checklist", but the tool's title says "**60 Checks**". Update the nav description.
2. The tool page title uses an em dash and "60 Checks" while its credibility chip says "60-point checklist". Consistent; only the nav is wrong.

## Update 7 Dec 2026: Post-Launch Support live

The table link now reads `[Blockchain maintenance and support](/services/blockchain-post-launch-support)`. That page also serves How We Work › Maintenance & Support (group renamed "Build, Verify & Support"). All three Quality & Outcomes children are now real pages.

## Update 7 Dec 2026: Security & Quality Standards set up

`/tools/smart-contract-security-checklist` was rebuilt as a content page (package `content/smart-contract-security-checklist-seo/`). The nav description now says 60-point, which resolves issue 1 above.
