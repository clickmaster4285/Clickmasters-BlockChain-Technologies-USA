# 01 — Page Audit (legacy)

**Page:** /services/blockchain-development-company-greensboro
**Audited:** 10 December 2026

## Where the live page comes from

- `data/services.ts` ~line 5056, `slug: "blockchain-development-company-greensboro"` (single entry; no duplicate found). Title "Blockchain Development Company in Greensboro, North Carolina — Textiles and Manufacturing"; five text sections, three FAQs.
- Title override before this work: `config/title-overrides-2026.ts` "Blockchain Development in Greensboro, NC | Clickmasters". No description override.
- Older sources (not rendered as this page, same claims or worse): `md/services/07_final_13.md` (lines 1–10), `md/locations/06_us_cities_251_to_300.md` (~line 227), `data/md-services.js` (~line 2808) and `data/schemas.js` (~line 282).
- No `/faqs/blockchain-development-company-greensboro` redirect in `config/content-redirects.json`; none added.

## Errors and problems

| # | Where | Problem | Type |
|---|---|---|---|
| 1 | `schema: ["LocalBusiness", …]` | LocalBusiness requested for a firm with no Greensboro address (rule 3) | Wrong schema |
| 2 | FAQ 1, section "How We Work With Greensboro Teams" | "remotely during US Eastern business hours"; "an on-site visit can be planned"; "Visits to plants or hangars in the Triad can be arranged"; "on-site sessions by arrangement" | Forbidden (rule 2: no time-zone promises, no site visits) |
| 3 | FAQ 2 question | "Can blockchain prove our cotton apparel is UFLPA compliant?" | Forbidden word "compliant" (rule 12) |
| 4 | FAQ 2 answer | "cotton is a priority sector" (section 2) and "ready when CBP asks for it" | Unsourced; the USTR release on the 2025 strategy update (19 Aug 2025) does not mention cotton; outcome promise |
| 5 | FAQ 3 | "$15,000 to $30,000 … between $120,000 and $200,000 … not a quote" | Matches `/cost/enterprise-blockchain-cost` rows but is unlinked and unlabelled as a starting point |
| 6 | Section 1 | "Kontoor Brands, owner of Wrangler and Lee", "truck makers Volvo and Mack", "Toyota's battery plant at the nearby Greensboro-Randolph Megasite" | Named local companies without "no relationship" and without filings cited (rule 4); Volvo/Mack and Toyota not verified for this page |
| 7 | Section 3 | Aircraft part histories, FAA Form 8130-3, EASA Form 1 | Overlaps Huntsville's lead record (rule 24) |
| 8 | Section 3 | "EU battery passport from 18 February 2027" | Not verified for this page; dropped (battery records not used) |
| 9 | Three leads in five sections | Cotton, aircraft parts and battery passports in one short page | No distinct angle; template-like (rule 5) |
| 10 | `internalLinks` | `/blockchain-development-supply-chain/`, `/enterprise-blockchain-solutions/` | Trailing-slash, non-canonical, not rendered |
| 11 | `md/locations/06_…` ~line 233 | "Greensboro is home to … VF Corporation (Wrangler, Timberland)" | Outdated: VF's SEC filings list Denver, CO as its business address; Wrangler is a Kontoor brand (Kontoor 10-K) |
| 12 | `md/locations/06_…` | "Cone Mills (denim manufacturing)" as a present-tense home company | Unverified; not used |
| 13 | Whole page | No dated sources, no state rules, no "not legal advice" | E-E-A-T gap |

## What the legacy page got right

- "We have no Greensboro office", "We do not have local staff or local reference projects to point to".
- "If one company owns the data … a conventional traceability or PLM system is cheaper" (kept in spirit as the alternatives H2).
- Textiles as a Greensboro identity (kept, now backed by QCEW and filings).

## Word count

~700 words rendered (5 short sections + 3 FAQs) → new page ~4,800 words.
