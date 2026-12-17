# 01 — Page Audit

**Date:** 7 December 2026
**Target:** new URL `/services/why-choose-clickmasters`, inner page of the "Why ClickMasters › Our Difference" pillar (`/services/clickmasters-difference`).

## 1. Before

- The nav item "Why Choose ClickMasters" pointed to `/#why-choose-us`, a five-card homepage section (`WhyChooseAgency.tsx`).
- The pillar linked to the same anchor from its "at a glance" table.
- No page answered the brand query "why choose ClickMasters".

## 2. What proof exists on the site (audit)

| Asset | Status | Used? |
|---|---|---|
| "Since 2022", "1,000+ projects" | Approved by the user (5 Dec 2026) | Yes |
| Homepage "Why Choose" cards | Live | Yes, except "fixed-price scoping" (unconfirmed) and "Built for U.S. business needs" (no evidence) |
| Homepage `Comparison.tsx` | Live | **No.** Contains "Signed before the first meeting" (NDA, rejected 5 Dec 2026) and "Fixed price after discovery" (unconfirmed) |
| `Awards.tsx` (Clutch, Web3 Awards, "Audit League", ProductHunt) | Not rendered on the homepage | **No.** Unverified; do not publish |
| Homepage `Testimonials.tsx` | Anonymous project descriptions, not quotes | Not quoted |
| Portfolio and case studies | Labelled illustrative | Linked, labelled as illustrative |
| About page | TODO: no verified entity, address or team | Nothing used |
| Engineering pillar policies (ownership, independent audit of a frozen commit, ways to work, not-the-right-fit) | Live | Yes |

## 3. Approach

With no verified reviews, ratings or named team, the page proves its claims by giving the buyer a way to check each one, and by stating where we are not the right fit.
