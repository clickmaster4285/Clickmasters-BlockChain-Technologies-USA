# 05 — Cannibalization Audit

## 1. Ownership

| Page | Primary | Relationship |
|---|---|---|
| /services/clickmasters-difference (pillar) | blockchain development partner | Parent. Linked from this page with "what to expect from a blockchain development partner" and in Related; the pillar now links here with "Why choose ClickMasters" |
| /services/why-choose-clickmasters | why choose ClickMasters | This page |
| / (homepage) | blockchain development company | Homepage section `#why-choose-us` remains as a summary |

## 2. Overlap checked

| Page | Overlap | Resolution |
|---|---|---|
| Pillar | Delivery points, evidence checklist | Pillar = how to judge any partner; this page = why us, with checks. The pillar's evidence list is linked, not repeated |
| /services/blockchain-engineering | "Ways to work", "Not the right fit", vendor comparison table | Ways to work and fit list reused (site policy). This page compares against **alternatives** (freelancers, outsourcers, audit firms, in-house), not against "a typical vendor", so the tables differ |
| /hire | Engineers | Linked once as an alternative |
| /listicles/top-smart-contract-auditors | Audit firms | Linked for "audit of code someone else wrote" |

## 3. Nav and pillar changes made

- `nav-config.ts`: "Why Choose ClickMasters" href `/#why-choose-us` → `/services/why-choose-clickmasters`. Section overview link ("Why teams choose us" → `/#why-choose-us`) unchanged.
- Pillar table: `[Why teams choose us](/#why-choose-us)` → `[Why choose ClickMasters](/services/why-choose-clickmasters)` (files 08 and 11, rebuilt).
- PillarLinks now renders "Why ClickMasters · Our Difference" on this page (checked).

## 4. Prices

None quoted. The page links to the cost guide and estimator.

## 5. Conflicts found elsewhere

1. **Homepage `Comparison.tsx` still publishes "NDA: Signed before the first meeting"**, which the user rejected on 5 Dec 2026, and "Fixed price after discovery" (unconfirmed). Recommend removing both rows or getting approval.
2. **`Awards.tsx`** lists awards (Clutch "Top Blockchain Dev Company", "Audit League", etc.) with no evidence. Not rendered today; recommend deleting the component so it can't be added back by mistake.
