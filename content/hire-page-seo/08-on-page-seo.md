# 08 — On-Page SEO

No search metrics are stated in this file; they were unavailable (file 03).

## 1. Title and meta description

| Element | Recommendation | Notes |
|---|---|---|
| **Title** | `Hire Blockchain Developers & Dedicated Teams \| Clickmasters` (≈58 chars) | Keeps the primary keyword first and adds the strongest verified model. Current: "Hire Blockchain Developers \| Clickmasters" |
| Meta description | `Hire blockchain developers through a dedicated team or a fixed-scope project. See the roles we cover, how engagements work and what to send to get started.` (≈155 chars) | The current "Find … roles for product teams" reads like a job board. Add "a dedicated developer" only if CONFIRM-2 is approved |
| OG title | `Hire Blockchain Developers and Dedicated Web3 Teams` | |
| OG description | `Engage blockchain developers as a dedicated team or a fixed-scope project, with an agreed scope, NDA and independent smart contract audits.` | Only corroborated elements |
| Pagination | Keep the `withPageContext` behaviour ("— Page N of M"), self-referencing canonicals on `/hire/page/N`, and the 301 from `?page=N` | Already implemented |

**Implementation location:** `generateMetadata` in `app/hire/page.tsx` (`withPageContext("Hire Blockchain Developers", "<description>", …)`). This is a developer change, outside the scope of this package.

## 2. H1 and heading hierarchy

```
H1 Hire Blockchain Developers for Your Team or Project
  H2 Ways to engage blockchain developers
    H3 Dedicated blockchain developer (conditional)
    H3 Dedicated blockchain development team
    H3 Fixed-scope project
  H2 Roles and expertise                       #roles
    (group labels as bold text; links)
  H2 How hiring with ClickMasters works       (steps as ordered list or H3s)
  H2 What's included in every engagement
  H2 In-house hire, freelancers or a delivery partner?
  H2 What to include in your enquiry
  H2 Hiring guides by role                     #hire-expertise
    H3 × card titles (library)
  H2 Frequently asked questions
    H3 × questions
  H2 Tell us who you need
```

**Required template changes** in `app/hire/page.tsx` (developer, out of scope for this package):
- Library card titles (`<h2>` at line ~589) and featured card titles (`<h2>` at line ~485) → `<h3>`.
- Model, process-step and reason titles (`<h2>` at lines ~738, ~808, ~855) → `<h3>`. Remove these sections if they are replaced by the new copy.
- Highlight card titles (`<h2>` at line ~416) → remove or `<h3>`.
- Keep `id="hire-expertise"`, and add `id="roles"` and `id="models"` for the jump links.

**Featured section:** the six featured guides duplicate cards in the library grid on page 1, so each link appears twice. Either drop the featured block (the new Roles section covers it) or exclude featured slugs from page 1 of the grid.

## 3. URL

**Retain `/hire`.** It matches the primary keyword, is indexed, is the parent path of the 18 guides, and already has working pagination (`/hire/page/2`). No change is justified.

## 4. Keyword placement

| Location | Keyword |
|---|---|
| Title, H1, first sentence, meta | hire blockchain developers |
| H2 "Ways to engage…" and its H3s | dedicated blockchain development team; dedicated blockchain developer (conditional); fixed-scope project |
| Roles section | role terms as anchors to their guides ("Solidity developers", "Solana developers") |
| Comparison section | in-house vs freelancers vs delivery partner (outsource blockchain development) |
| FAQ | cost to hire blockchain developers (pointing to the rates guide) |

Don't repeat "hire blockchain developers" in every H2.

## 5. Images and alt text

| Image | Current | Recommendation |
|---|---|---|
| Hero `/media/blockchain.webp` | alt "Hire experienced blockchain developers". Overlays "Experts available" (animated) and "Within 24–72 hours" | Keep the image. **Remove the unverified overlays** (CONFIRM-7/8). Alt text: "Blockchain engineers collaborating on a smart contract project" (only if the image shows that; otherwise describe what it depicts) |
| Card images (`/assets/hire-*.webp`) | alt = title | Fine. Images are decorative-plus-label; consider `alt=""` if the title text sits next to the image, to avoid duplicate announcements |
| Engagement-model diagram (new, optional) | — | "Three ways to engage blockchain developers: dedicated developer, dedicated team and fixed-scope project" |

Don't use stock photos of identifiable "team members" unless they are real staff with consent.

## 6. Content length rationale

- **Intent:** transactional. Visitors decide whether to enquire and which model to ask about.
- **They need:** models (with a comparison), roles, process, included terms, a choice framework, enquiry guidance and an FAQ. That's about 1,400 words of copy plus the guide grid.
- **Competitors:** they range from short marketplace landing pages built on speed and vetting claims to long agency pages with logo walls (file 02). Neither format answers "who manages the work" or "what's included" clearly. Clarity matters more than length.

## 7. Form and conversion

There is no form on `/hire`. All CTAs go to `/contact`, which has: Name*, Email*, Phone, Project type* (no hiring option), Message*. Recommendations, as developer changes:

1. Link CTAs to `/contact?type=hire` and preselect a new **"Hire developers / dedicated team"** project-type option.
2. When that option is chosen, show optional fields: engagement model (dedicated developer [if confirmed] / dedicated team / fixed-scope project / not sure); roles or skills needed; start date; expected duration; time-zone overlap.
3. Keep the phone field optional and keep the required fields to a minimum.
4. Add a line under the form about what happens next, but only with a confirmed response time.
5. Preserve the UTM capture already in the form.

The form changes are covered in more detail in file 11.

## 8. Mobile usability and clarity

- The hero is `min-h-[650px]` with a large image. On mobile, the primary CTA should appear above the fold. Consider reducing the hero image height on small screens.
- Floating badges are hidden below the `md` breakpoint (fine). The unverified ones should be removed anyway.
- The comparison table should be horizontally scrollable on small screens. Alternatively, stack it as three cards with the same field labels.
- Keep the guide grid single-column on mobile (current `md:grid-cols-2`).
- Make sure the jump links (`#models`, `#roles`) work with the sticky navbar, using `scroll-mt-28` as the library section already does.
- Card hover-only effects don't affect mobile. Make sure the "View role" text is always visible (it is).
