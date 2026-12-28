# 06 — Fact-Check and Evidence

**Checked:** 28 December 2026. **V** = verified in the primary source; **T** = shown by our tests (code/); **S** = reused from the pharmaceutical service page's verified evidence; **D** = proposed design, labelled as such on the page.
All 14 external links on the rendered page returned 200 with a browser user agent; all 66 internal links and 8 image URLs returned 200 (local production server).

## Regulatory facts (statute and FDA)

| Claim | Source | Status |
|---|---|---|
| Standardized numerical identifier = NDC "combined with a unique alphanumeric serial number of up to 20 characters"; product identifier = standardized graphic with SNI, lot and expiry, human- and machine-readable | [21 U.S.C. 360eee(14), (20)](https://www.law.cornell.edu/uscode/text/21/360eee) | V |
| TI and TS exchanged "in a secure, interoperable, electronic manner"; TI includes the product identifier at package level; package-level verification "may include the use of aggregation and inference as necessary" | [21 U.S.C. 360eee-1(g)(1)(A)–(C)](https://www.law.cornell.edu/uscode/text/21/360eee-1) | V |
| Homogeneous case: "a sealed case containing only product that has a single National Drug Code number belonging to a single lot" | 21 U.S.C. 360eee(7) | V (used implicitly; not quoted on page) |
| 2D DataMatrix on packages; FDA "views this practice [GTIN encoding the NDC] as satisfying the requirement for a machine-readable NDC" | [FDA Product Identifiers Q&A, June 2021](https://www.fda.gov/media/116304/download) | V |
| Aggregation "building a relationship between unique identifiers assigned to packaging containers"; inference "examining or using information for a higher level of packaging to infer information about the lower level(s)"; FDA "supports the use of data aggregation"; inference only "if the integrity of the unit is intact"; section IV.D on aggregation errors | [FDA Enhanced Drug Distribution Security guidance, final, January 2024](https://www.fda.gov/media/171666/download) | V |
| No statutory or FDA requirement for distributors to hold aggregation data | Statute ("may include"); guidance is nonbinding | V (stated as "permitted, not mandated") |
| FDA interoperability guidance recommends EPCIS (September 2023) | [FDA guidance](https://www.fda.gov/media/171796/download) | S (verified for the service page, 8 Dec 2026) |
| Pilot report: blockchain listed among technologies; one pilot concluded blockchain "may not be the best solution" and re-framed for node operating cost; selection not "an endorsement of a particular technology" | [FDA pilot report, May 2023](https://www.fda.gov/media/168307/download); [pilot program page](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/dscsa-pilot-project-program) | V |
| Transaction records kept at least six years | 21 U.S.C. 360eee-1(b)(1)(A)(ii), (c)(1)(A)(v) | S |
| Determinations, quarantine and FDA notification are trading-partner obligations | 21 U.S.C. 360eee-1(b)(4), (c)(4), (d)(4) | S |

## Standards facts (GS1, PDG)

| Claim | Source | Status |
|---|---|---|
| GS1 Prefix 03; company prefix = labeler code with 03 in front; NDC 1234567890 → GTIN 00312345678906 | [GS1 US DSCSA guideline R1.3 (Dec 2022)](https://www.gs1us.org/industries-and-insights/by-industry/healthcare/standards-in-use/pharmaceutical/dscsa-implementation-guidelines), sections 4.2–4.3 | V. Our code computes the same check digit (T) |
| R1.3 references EPCIS 1.2 and CBV 1.2; event types per step (commissioning ObjectEvent ADD; packing AggregationEvent ADD; shipping ObjectEvent OBSERVE; receiving OBSERVE; decommissioning DELETE with disposition inactive); also covers unpacking, dispensing, destroying, error declarations | Same guideline | V |
| "Shipping events only reference the outermost (i.e., top-level) products"; shipping, packing and commissioning events with master data and TS data "comprise the DSCSA Transaction Information and Transaction Statement"; master data and TS in the document header | Same guideline | V |
| AIs: (01) N14 with check digit, fixed; (17) N6 YYMMDD, fixed; (10) X..20; (21) X..20; fixed-length AIs need no FNC1 | [GS1 syntax dictionary](https://github.com/gs1/gs1-syntax-dictionary) | V |
| SGTIN EPC URI structure (company prefix, indicator + item reference, serial) | GS1 US guideline section 5 | V |
| Canonical Digital Link `https://id.gs1.org/01/{gtin}/21/{serial}` | [GS1 Digital Link URI syntax 1.7.0](https://ref.gs1.org/standards/digital-link/uri-syntax/) | V |
| EPCIS 2.0 ratified June 2022, JSON-LD binding and REST interface | [GS1 EPCIS](https://ref.gs1.org/standards/epcis/) | V |
| Error declaration reuses the eventID; declarationTime, reason, correctiveEventIDs; "The prior event is not modified in any way, and subsequent queries will return both" | Same | V |
| CBV 2.0 EPCIS Event Hash ID: "a unique fingerprint of any given EPCIS event based on its intrinsic values"; hash alone "does not guarantee absolute proof of authenticity"; error declaration events "should NOT calculate an EPCIS Event Hash ID" | [GS1 CBV](https://ref.gs1.org/standards/cbv/) section 8.9.2 | V |
| Reference implementation is public and labelled prototypical demo software | [RalphTro/epcis-event-hash-generator](https://github.com/RalphTro/epcis-event-hash-generator) | V (the brief's suggested gs1/ repo does not exist) |
| PDG Blueprint assumes a distributed data architecture; conformance "is not a legal or regulatory requirement"; no mention of blockchain; credentialing uses decentralized identity / verifiable credentials | [PDG Blueprint](https://dscsagovernance.org/blueprint/) and fact sheet | V |

## Proposed design and our tests

Labelled on the page as a proposed design, not a deployed ClickMasters system. `code/serialization.mjs.txt` (Node built-ins only: crypto) and `code/serialization.test.mjs.txt`: **18 of 18 tests pass** (`node --test`, Node 24, 28 Dec 2026). Covered: element-string parsing in any AI order; GTIN check digit; 20-character serial and lot limits and GS1 character set; expiry month; NDC extraction; SGTIN escaping; Digital Link; signed anchors (Ed25519) by members only; one anchor per root; Merkle selective disclosure; salted leaves; tamper detection; role rules; duplicate commissioning; missing hand-off; activity after dispensing; error declaration with corrective event; original anchor retained; record time excluded from fingerprint.
Known simplifications, stated on the page: the test fingerprint is not the GS1 event hash algorithm; the dispensing event's action is not asserted on the page.

## Claims deliberately not made

- No claim that blockchain is required for, or produces, DSCSA compliance; no claim that it eliminates counterfeits.
- No counterfeit statistics (competitor figures are unsourced and inconsistent).
- No claim that aggregation is mandated.
- No DSCSA dates on this page (the service page holds them, verified there).
- No client names, deployments or results. Company claims: approved only.

## Review, 28 December 2026 (second pass)

- Exemption wording updated: only small dispensers remain exempt, until 27 November 2027 (FDA exemptions page, seen through search; also on our pharmaceutical service page).
- Anchors do reveal who anchored and how often. The earlier text said members learn nothing.
- "Most common data fault" had no source. Reworded.
