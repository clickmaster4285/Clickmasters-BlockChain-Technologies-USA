# /hire — SEO Research and Content Package

**Target:** `http://localhost:3000/hire` (production: https://clickmastersblockchaintechnologies.com/hire)
**Prepared:** 2 December 2026. Files only. No project files were modified, and nothing was published or deployed.

## Files created

| File | Contents |
|---|---|
| 01-page-and-site-analysis.md | What was inspected (local render plus source files); metadata, structure, CTAs, form; the 18 guides; 14 claims needing verification; related pages; issues |
| 02-competitor-research.md | 9 agency hire pages (direct competitors) and 6 talent networks (contrast), plus 2 abandoned; patterns; opportunities |
| 03-keyword-research.md | Keyword groups by intent (metrics **unavailable**); SERP observations; keyword map |
| 04-hiring-offering-and-deliverables.md | Verified roles, models, deliverables and process, with evidence labels; CONFIRM-1 to 12 |
| 05-audience-and-hiring-needs.md | Seven audiences with goals, criteria, objections, information needs and CTAs |
| 06-content-strategy-and-page-outline.md | Purpose, keyword mapping, title/meta, outline, gaps, trust needs, CTAs, FAQs, exclusions |
| 07-new-hire-page-content.md | **Publish-ready draft (≈1,420 words plus the existing guide grid)** and a client-confirmation table |
| 08-on-page-seo.md | Title, meta, headings, URL, keyword placement, images, length, form and mobile recommendations |
| 09-internal-linking-strategy.md | Verified links with anchors, placement, owned intent, overlap; inbound links; consolidation |
| 10-schema-recommendations.md | WebPage + Service + ItemList + BreadcrumbList JSON-LD (validated); why JobPosting is excluded |
| 11-conversion-and-trust-review.md | Offer clarity, form friction, trust signals, CTAs, missing details, priorities |
| 12-final-quality-review.md | Audit table, unresolved issues, approvals |

## What the local page actually offers

- **A "hire blockchain developers" hub that combines two things:**
  1. **Three ways to engage ClickMasters:** dedicated developer, dedicated team, project-based.
  2. **A library of 18 role-specific hiring guides**, loaded from `data/hire.js` and shown 12 per page.
- **The site corroborates the team and project models.** One page says "Projects run as fixed-price builds, dedicated teams or advisory retainers". The **dedicated-developer model** is not corroborated anywhere else.
- **The guides are informational articles about hiring each role**, mostly market rates and skills. They don't profile available ClickMasters staff.
- **All CTAs go to a generic `/contact` project form** that has no hiring option.
- **Unverified claims hard-coded on the page:**
  - "Vetted expertise"
  - "Expert matching — Within 24–72 hours"
  - an animated "Experts available" badge
  - "Book a Free Consultation"

## Research approach and sources

- **Local inspection:**
  - curl of the rendered `/hire`;
  - the source files `app/hire/page.tsx`, `lib/hire.ts`, `data/hire.js` (analysed via a scratchpad copy), `app/hire/[slug]/page.tsx` and `app/contact/page.tsx`;
  - the engagement statements in `data/services.ts` and `data/md-services.js`;
  - local and live status checks of about 30 URLs.
- **Competitors:**
  - 4 search queries;
  - 18 pages read: 9 agencies, 6 talent networks and 2 that have abandoned the topic;
  - 8 more returned 403.
- **Rate benchmarks:** Upwork, Clutch and web3.career (search results).
- **Access date:** 2 Dec 2026 for all sources.

## Recommended primary keyword

**`hire blockchain developers`.** It already sits in the title, H1 and URL, and it matches the hub's breadth and transactional intent.

To avoid overlap:
- **Secondary keyword:** "dedicated blockchain development team".
- **Conditional keyword:** "blockchain staff augmentation", if the dedicated-developer model is confirmed.
- **Retitle `/hire/hire-blockchain-developer`** toward rates and hiring options, so it stops competing with the hub.

Search volumes weren't available, so validate the choice in Search Console.

## Main content and conversion strategy

**Win on clarity rather than marketplace-style claims.** The draft adds:
- a model comparison showing who manages the work, how scope is set and how changes are handled;
- a roles section grouped by area, linking to the guides;
- a four-step process with clear deliverables;
- "What's included", using only corroborated items: NDA, specification before code, independent audit firm, priced change requests;
- in-house vs freelancer vs delivery partner;
- an enquiry checklist;
- a 7-question FAQ.

The draft removes the unverified claims.

**Conversion changes (for a developer):**
- a hire option and conditional fields on the contact form, linked from `/contact?type=hire`;
- a distinct CRM `service` value for hire leads;
- headings fixed so card titles are H3s;
- the duplicated featured block removed.

## Claims and details requiring confirmation

1. Which roles can actually be staffed (CONFIRM-1).
2. The dedicated-developer model and its terms (CONFIRM-2).
3. Dedicated-team management and composition (CONFIRM-3).
4. Post-launch support terms (CONFIRM-4).
5. Profile review or interviews before start (CONFIRM-5).
6. Code and IP ownership (CONFIRM-6).
7. Matching or start time, the "24–72 hours" claim (CONFIRM-7).
8. The "Experts available" badge (CONFIRM-8).
9. What "vetted" means (CONFIRM-9).
10. The "free" consultation (CONFIRM-10).
11. Team location and time zones (CONFIRM-11).
12. Whether any auditors offered are independent of the development team (CONFIRM-12).
13. Trial, replacement or notice terms. Publish them only if they are real.
14. The guide rate tables. Source them, caveat them as market context, or remove them. Refresh the June 2025 dates.

## Recommended next steps

1. Get the client confirmations above.
2. Publish the draft copy, removing any conditional parts that aren't confirmed.
3. Make the developer changes:
   - heading levels and featured block (`app/hire/page.tsx`);
   - removal of the hero overlays;
   - metadata;
   - contact-form hire option;
   - Service and ItemList schema.
4. Fix the guides: source or remove the rates, refresh the dates, and retitle the general guide.
5. Consolidate duplicates:
   - the `/services/hire-*` pages;
   - the Hyperledger, exchange and DeFi guide overlaps;
   - the orphan `hire-blockchain-consultant` data entry.
6. Add inbound links from the guides, the development-services and overview pages, and the startup page.
7. Validate keywords in Search Console.
