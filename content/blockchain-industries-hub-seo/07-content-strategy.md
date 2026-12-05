# 07 — Content Strategy

## Positioning

**An honest map of 18 industries.** Competitors list use cases; this page says where blockchain is actually live, where it failed, which rules apply and what a first project costs, then sends each reader to their industry guide.

## Structure

1. Bold answer (59 words) naming the three status groups → CTA → trust chips → key points.
2. **Find Your Industry:** 18-row table (use, status, rules, guide) and maturity image.
3. **The Six Core Industries:** one H3 per "By Industry" nav item, each with 1–2 dated primary facts and the exact child keyword anchor.
4. **Browse All Industry Guides:** the live card library (slot), paginated.
5. **What Separates Live Systems From Failed Pilots:** pattern table (TradeLens, B3i vs subrogation).
6. **Rules and Deadlines:** GENIUS, MiCA, DPP, battery passport, privacy rules.
7. **Public, Private or Hybrid**, **Costs**, **How We Work**, Related, 10 FAQs, CTA.

## Design decision

Kept the hand-built page as a fallback but render the content-page layout, matching `/hire`, `/process`, `/case-studies`. The industry cards moved to `IndustryLibrary` (light card style) so the library looks native in the content layout.

## Linking

- 18 children from the table; 6 core children again with exact keywords.
- Business-type pillar, `/solution`, engineering pillar, enterprise service, case studies, the transforming-industries blog.
- Nav: "By Industry" heading → `/industries`; `PillarLinks` now adds a "Who We Serve · By Industry" card on the six core children.

## Maintenance

Re-check status labels and dated facts every quarter; re-sync costs when the enterprise cost guide changes; add manufacturing when an `/industries/` page exists.
