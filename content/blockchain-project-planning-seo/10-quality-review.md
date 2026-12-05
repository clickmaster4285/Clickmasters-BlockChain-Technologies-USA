# 10 — Quality Review

**Reviewed:** 5 December 2026, local build.

## 1. Verification

| Check | Result |
|---|---|
| Build | 11 sections, 10 FAQs |
| `npx tsc --noEmit -p .` | Pass |
| Page | 200; title, description, H1 match file 09 |
| Internal links (21) | All 200 |
| External links (9) | 8 return 200; Clutch returns 403 to curl (bot block) but was read by fetch |
| Forbidden claims | 0 (NDA, CONFIRM, 24/7, fixed-scope, STRATA) |
| Images | 8 generated (hero, 6 in-body, OG), reviewed visually |
| Nav | "Plan" heading links to the pillar |
| PillarLinks on both children | Present |
| Sibling pillars link here | 4 of 4, live |
| Console errors | None |
| Mobile 390 px | No horizontal overflow |

## 2. SEO score

| Criterion | Max | This page | ScienceSoft | Notes |
|---|---|---|---|---|
| Intent match | 15 | 14 | 11 | Answer first, then route to services |
| Depth | 15 | 13 | 11 | Decisions, documents, costs, failure modes |
| Evidence | 15 | 13 | 5 | NIST, GOV.UK, ACT-IAC, CertiK, EY, dated |
| Freshness | 10 | 9 | 7 | Dec 2026 checks |
| Originality | 15 | 13 | 9 | Stop gate, 9 decisions, 8 documents |
| Structure | 10 | 9 | 8 | Tables, images, FAQ |
| Internal linking | 10 | 10 | 7 | Nav, both children, 4 sibling pillars |
| E-E-A-T | 10 | 7 | 6 | No named author; own planning prices unconfirmed |
| **Total** | **100** | **88** | **64** | |

Others: ACT-IAC playbook 60; DevTeam.Space 55; Upstate Interactive 54; PMI 52; CompTIA 50.

## 3. Open issues

1. Confirm our own planning prices (architecture sprint, full design) so the pillar can show them instead of a market range.
2. Fix the stale Clutch "$24,500 for six weeks" line on /process/blockchain-architecture-design.
3. Confirm "fixed-price scoping" in the nav "Why Choose ClickMasters" description.
