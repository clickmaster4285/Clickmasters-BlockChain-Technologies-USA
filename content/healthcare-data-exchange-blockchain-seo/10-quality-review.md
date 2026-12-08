# 10 — Quality Review

**Reviewed:** 8 December 2026, local dev server (http://192.168.88.38:3000).

## 1. Verification

| Check | Result |
|---|---|
| Build (`node scripts/content-pages/build.mjs`) | `healthcare-data-exchange-blockchain: 13 sections, 10 FAQs`; JSON written, `paths.json` regenerated (path present) |
| Registry | Entry appended to `scripts/content-pages/pages.mjs`; import + array entry added by hand to `data/content-pages/index.ts` (the build does not regenerate it) |
| `npx tsc --noEmit -p .` | Pass (exit 0, no output) |
| Page | 200; title "Healthcare Data Exchange Blockchain Systems \| Clickmasters", description and H1 match file 09; OG image is the new file; legacy truncated overview, "Capability 2", DeFi integrations list, template timeline and "Quick estimate" gone; Solidity sketch renders; anchor `#what-changed-in-2025-and-2026` resolves. The first request after registration returned an empty client shell (dev compile); a re-request rendered fully |
| Schema | FAQPage (10 Questions), Service, BreadcrumbList |
| Images | 5 generated (hero, 3 in-body, OG) and reviewed visually; one fix after first render ("Digital health app" wrapped onto the arrow in the exchange diagram; label shortened to "Health app"). All 16 in-body variants (master webp, -1920.webp, AVIF 1280/1920) and the OG return 200; all 4 on-page images referenced in the HTML |
| Internal links (19 body paths + /contact; 57 unique internal hrefs incl. site chrome) | All 200 |
| External links (24 unique) | 19 × 200; hhs.gov ×2 403 and ftc.gov 404 to scripted clients (URLs confirmed in search results); app.leg.wa.gov and nabp.pharmacy refuse scripted connections (read via a FindLaw copy and a fetch tool) |
| Forbidden claims on the rendered page (NDA, fixed price/scope, independent-style, 24/7, uptime, STRATA, awards, ratings, BAA signing, "HIPAA-compliant", Clickmasters prices) and style-guide forbidden words | 0 real hits. Case-insensitive "nda" matched only inside "standards"; "rating" only inside "Operating"; "HIPAA compliant" only in the FAQ question "Is a blockchain HIPAA compliant?", answered "No technology is compliant on its own"; "$" only in external facts ($1 million CMP, Avaneer's $50 million seed). The site-wide "Discuss your project" form on this page has no NDA line |
| Title width | 58 chars, 554px (≤ 60 / 561px) |
| 08 vs 11 | Body identical (diff clean) |
| Line endings | `config/title-overrides-2026.ts` (551 CRLF, 0 bare LF), `config/description-overrides.ts` (485 CRLF, 0 bare LF) and `data/content-pages/index.ts` (244 CRLF, 0 bare LF) edited with Python `newline=""`; `pages.mjs` stays LF |
| Description override | Existing entry for this path replaced (it promised content the legacy page did not have) |
| `data/services.ts` | Not edited |
| Repo root | No stray files |

## 2. SEO score

| Criterion | Max | Before (legacy) | After | Typical competitor page | Notes |
|---|---|---|---|---|---|
| Intent match | 15 | 5 | 14 | 8 | Legacy had the head term but a truncated overview and DeFi template blocks; competitors are academic prototypes or generic vendor pages |
| Depth | 15 | 2 | 14 | 7 | Exchange jobs, TEFCA/FHIR/CMS placement, three patterns, never-on-chain rules, rules, deployments, decisions, build process |
| Evidence | 15 | 0 | 13 | 7 | 24 sources, mostly primary (ASTP/ONC, CMS, Federal Register, eCFR, FDA, HL7, Hyperledger); legacy had none, a wrong TEFCA date and an unsourced QHIN claim |
| Freshness | 10 | 1 | 10 | 2 | 18 dated changes from Jan 2025 to Jan 2027, incl. the 19 Nov 2026 Privacy Rule and Oct 2026 HTI-5 |
| Originality | 15 | 2 | 12 | 6 | Exchange-job table, never-on-chain table, consent/audit flow, corrected contract with the legacy code critique, information blocking exposure for consortia |
| Structure | 10 | 3 | 9 | 5 | Tables, numbered decisions, code block, 3 diagrams, 10 FAQs |
| Internal linking | 10 | 4 | 9 | 2 | 19 body links up/across/down; exact-anchor inbound from the industry pillar; no nav (by design) |
| E-E-A-T | 10 | 2 | 6 | 3 | Clear scope ("engineers, not a covered entity, HIE, QHIN or law firm"; no compliance claims), partners linked, dated sources; no named team or client outcomes |
| **Total** | **100** | **19** | **87** | **~40** | Competitor median ~40 of 10 pages in file 02 (vendor pages ~30) |

**Before → after: 19 → 87.**

## 3. Open issues and owner confirmations

1. **Confirm the service line and scope statements:** the page says we design and build consent registries, record locators and audit-anchoring services for "health systems, HIEs, payers and digital health companies in the US"; that we are "software engineers, not a covered entity, an HIE, a QHIN or a law firm"; that we "do not describe any system as compliant"; and that we will not build PHI-on-chain designs. Confirm all four.
2. **BAA position:** the page does not say we sign business associate agreements (the site does not state it). It tells readers to ask every vendor, "including us", whether its people will touch PHI. If the company does sign BAAs, the owner may want to say so; until then leave it out.
3. **Legal review:** the HIPAA, information blocking (functional HIN definition), Part 2, MHMDA and FTC summaries should be read by healthcare counsel before publication. The node-operator business-associate reasoning is our inference from HHS's cloud guidance and is worded as such.
4. **Partner framing:** Trail of Bits/Certora as audit firms "such as"; Cooley LLP as outside counsel "such as", with "your own healthcare counsel decides the HIPAA and state-law questions"; AWS as infrastructure. Confirm.
5. **Re-check on publication:** Privacy Rule compliance day (17 or 19 July 2027), HTI-5 Federal Register date, Security Rule NPRM status, TEFCA QHIN count and volume, CMS Interoperability Framework criteria, CMS-0062-P (FHIR prior authorization transactions), DSCSA small-dispenser date.
6. **Recommended 301 (file 05 §1):** `/service/blockchain-development-healthcare` → `/industries/blockchain-development-healthcare`.
7. **Industry page fixes (file 05 §5.4):** it renders "Mutual NDA before the first call", "mutual NDA signed before the call" and "fixed-scope proposal" (×3), and carries unmarked price ranges in its source; its Akiri "closed" claim is not supported by our research (file 06).
8. **Other pages (file 05 §5):** `blockchain-development-pharmaceutical` defined twice in `data/services.ts`; `/hire/top-blockchain-use-cases-healthcare` 404s; `/service` listing card for this URL still shows the legacy title and excerpt from `data/services.ts`.
9. Carried over: the style guide still requires an NDA line (owner rejected it).
