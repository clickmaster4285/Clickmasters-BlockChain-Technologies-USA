# 09 — On-Page SEO

No search metrics are stated anywhere in this file (unavailable; see file 03).

## 1. Title tag and meta description

| Element | Recommendation | Notes |
|---|---|---|
| **Title** | `Blockchain Consulting Services: Feasibility, Platform & Vendor` (≈62 chars) | Primary keyword first; names the three decisions searchers compare. Current title "Blockchain Consulting Services for Enterprise" is acceptable but generic and narrows the audience. |
| Title (if CMS appends brand) | `Blockchain Consulting Services \| Feasibility & Platforms` | Keep under ~60 chars before the suffix. |
| **Meta description** | `Blockchain consulting for feasibility, platform selection, architecture planning and vendor evaluation. See deliverables, a sample assessment and how fees are set.` (≈160 chars) | Verifiable claims only. If CONFIRM-7 (independence) is approved, a stronger variant is: `Requirement-led blockchain consulting: feasibility, platform selection, architecture and vendor review, with written deliverables and no build obligation.` |
| **OG title** | `Blockchain Consulting: Feasibility, Platform and Vendor Decisions` | |
| **OG description** | `Decide whether blockchain fits, which platform and architecture to use, and whether vendor proposals hold up — with written deliverables.` | |
| **og:type** | `website` (currently `article`) | Service page. |

## 2. H1 and heading hierarchy

**H1:** Blockchain Consulting Services for Feasibility, Platform and Vendor Decisions

- If the client confirms that enterprise only is the focus (CONFIRM-2), use: "Enterprise Blockchain Consulting Services for Feasibility, Platform and Vendor Decisions".

```
H1 Blockchain Consulting Services for Feasibility, Platform and Vendor Decisions
  H2 Which decision are you facing?            (6 decision cards: bold text or H3)
  H2 Who this consulting is for
  H2 What blockchain consulting covers
    H3 Feasibility assessment
    H3 Network type and platform selection
    H3 Architecture planning
    H3 Vendor and proposal evaluation
    H3 Technical due diligence                 (conditional)
    H3 Security and audit planning
    H3 Proof of concept and implementation planning
  H2 What you receive
  H2 Sample feasibility assessment: shared supplier traceability records
  H2 How an engagement works
  H2 Consulting, implementation and specialist advice
    H3 Consulting is separate from development
    H3 How recommendations stay requirement-led (conditional)
    H3 Legal, regulatory, tax and security specialists
  H2 When you may not need a consulting engagement
  H2 Scope and fees
  H2 Questions before engaging                 (FAQ questions as H3)
  H2 Discuss your blockchain decision
  H2 Related guides                            (card titles not as headings)
```

Rules: one H1. Keep the current anchor IDs (`#sample-assessment`, `#contact`, `#deliverable-*`) so existing links keep working. Use bold text, not headings, for card titles in "Related guides".

## 3. URL

**Retain** `https://clickmastersblockchaintechnologies.com/services/blockchain-consulting`. It is short, matches the primary keyword, is already canonical and indexed, and is linked site-wide. There is no documented reason to change it.

## 4. Images and alt text

| Image | Placement | Alt text |
|---|---|---|
| Decision map (6 decisions → deliverables) | Under "Which decision are you facing?" | "Blockchain consulting decisions mapped to deliverables: feasibility, network type, platform, build or buy, vendor review and due diligence" |
| Feasibility decision flow (shared state → multiple writers → trusted operator → verifiability) | Feasibility H3 | "Decision flow for whether a project needs a blockchain, a conventional database or a hybrid" |
| Platform criteria scorecard (illustrative, unnamed options) | Platform H3 | "Example scorecard comparing blockchain platform options against weighted requirements" |
| Sample assessment options A/B/C diagram | Sample section | "Three architecture options for supplier traceability: central database, permissioned blockchain and hybrid with anchored audit log" |
| Engagement steps | How an engagement works | "Four steps of a blockchain consulting engagement from requirements discussion to findings review" |
| Page-specific OG image | Social | — |

Notes:
- Any illustrative scorecard must say "illustrative" and must not show real platform scores.
- Use descriptive file names, e.g. `blockchain-consulting-feasibility-decision-flow.webp`, and serve WebP with set dimensions.

## 5. Keyword placement

| Location | Keyword |
|---|---|
| Title, H1, first paragraph, meta description | blockchain consulting services / blockchain consulting |
| "Who this is for" | enterprise blockchain consulting (once) |
| H3s | feasibility assessment; platform selection; architecture planning; vendor and proposal evaluation; technical due diligence; proof of concept |
| Body (once) | blockchain consulting company / advisory |
| Image alt text (1–2) | blockchain consulting |

Avoid repeating "blockchain consulting services" in headings. Competitor pages that do this read as keyword-stuffed.

## 6. Content length rationale

- **Intent:** commercial evaluation of a professional service. Buyers need to see the decision coverage, criteria, deliverables, process, boundaries and a sample. On the current page, those took about 1,100 words. The improved draft is about 3,000 words because it adds criteria tables, the due-diligence and architecture sections, and boundaries.
- **Competitors:** the strongest consulting-specific pages (Appinventiv, SoluLab, ScienceSoft) are long, but much of their length is service grids, logo walls and trust strips. Big-firm pages are short and rank on domain strength (file 02).
- **Conclusion:** the length comes from substance that competitors lack (decision criteria, worked sample, boundaries), not from a word-count target. Cut any section the client cannot confirm rather than padding it.

## 7. CTA and conversion recommendations

1. Keep the primary CTA wording "Request a consulting discussion". It is specific and low-pressure.
2. Add a mid-page CTA after "What you receive" and after the sample.
3. Keep the form's existing guidance on keys, seed phrases and confidential documents, and its no-marketing note. These are trust builders.
4. Add a response-time commitment only if the client confirms one (CONFIRM-8).
5. Add verifiable trust content: who performs the consulting (roles and relevant experience). This is the largest remaining conversion gap, and it needs client-supplied facts.
6. Optional: offer a downloadable blank deliverable template (for example a feasibility brief outline). Only do this if the client approves; it needs no invented claims.
7. Route out-of-scope visitors (banks; teams ready to build) with clear links, which keeps enquiries qualified.
8. Do not add logo walls, ratings, project counts or "free consultation" offers unless the client confirms them.

## 8. Technical notes

- Fix `og:type`.
- Keep the `Service` and `BreadcrumbList` schema, and update the FAQ schema to match the visible FAQs (file 11).
- Ensure tables are responsive.
- Preserve the existing anchors.
