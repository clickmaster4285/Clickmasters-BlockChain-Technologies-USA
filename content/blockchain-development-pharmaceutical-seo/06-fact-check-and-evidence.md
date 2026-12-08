# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. Status codes: **VP** verified on the primary or official source (fetched); **VS** verified on a reputable secondary copy of the primary text or by search summary; **SITE** from the site's own published pages; **CO** company claim; **AN** analysis.

External URLs on the page: 21 unique. 19 returned 200 to curl on 8 Dec 2026; dscsagovernance.org returns 403 and nabp.pharmacy did not answer curl; both were read with a web-fetch tool the same day. FDA PDFs (182584, 194424, 171796, 119267, 168307) were downloaded and their text extracted.

## 1. Facts on the new page

| # | Claim | Source | Date | Status |
|---|---|---|---|---|
| 1 | DSCSA is Title II of the Drug Quality and Security Act, enacted 27 Nov 2013 | https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/title-ii-drug-quality-and-security-act; statute dates computed from "November 27, 2013" in 360eee-1 | 2013 | VP |
| 2 | Product identifier = standardized graphic with SNI (NDC + serial up to 20 characters), lot and expiry, human- and machine-readable | 21 U.S.C. 360eee(14), (20), https://www.law.cornell.edu/uscode/text/21/360eee | current | VP |
| 3 | Manufacturers affix product identifiers "not later than 4 years after November 27, 2013" (27 Nov 2017) | 360eee-1(b)(2)(A), https://www.law.cornell.edu/uscode/text/21/360eee-1 | 2017 | VP. "Repackagers a year later" (5 years, 360eee-1(e)(2)) VS from statute structure; not fetched verbatim |
| 4 | Wholesale distributor saleable returns: verify the product identifier incl. SNI for each sealed homogeneous case, beginning 6 years after enactment (27 Nov 2019) | 360eee-1(c)(4)(D) | 2019 | VP |
| 5 | Enhanced drug distribution security 10 years after enactment: secure, interoperable, electronic exchange; package-level identifiers; package-level verification (aggregation and inference allowed); prompt response on recall/investigation; trace back to manufacturer; saleable returns only if linkable to TI/TS | 360eee-1(g)(1)(A)–(F) | 27 Nov 2023 | VP |
| 6 | Wholesale distributor provides TI on request "not later than 1 business day, and not to exceed 48 hours" | 360eee-1(c)(1)(C) | current | VP |
| 7 | Records kept "not less than 6 years" | 360eee-1(b)(1)(A)(ii); (c)(1)(A)(v)(I) | current | VP |
| 8 | Suspect product: quarantine and investigate with trading partners; illegitimate: notify FDA and immediate trading partners "not later than 24 hours after making such determination" (manufacturers, distributors, dispensers) | 360eee-1(b)(4)(B)(ii), (c)(4)(A)–(B), (d)(4)(A)–(B); https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/notify-fda-illegitimate-products | current | VP |
| 9 | Verification = determining whether the product identifier corresponds to the assigned SNI or lot and expiry | 360eee(28) | current | VP |
| 10 | Stabilization period to 27 Nov 2024; exemptions to 27 May 2025 (manufacturers, repackagers), 27 Aug 2025 (wholesale distributors), 27 Nov 2025 (dispensers with 26+ full-time employees) | FDA, "DSCSA Exemptions from Section 582(g)(1) and Other Requirements… for Certain Trading Partners", issued 9 Oct 2024, https://www.fda.gov/media/182584/download (text extracted) | 9 Oct 2024 | VP |
| 11 | Small dispensers: July 2024 exemption to 27 Nov 2026; **6 Aug 2026 FDA exemption until 27 Nov 2027** from certain 582(g)(1) and 582(d)(4) requirements, for dispensers whose owning company had 25 or fewer full-time pharmacists/technicians as of 27 Nov 2026; "should not be viewed as providing, a justification for delaying" | FDA notice issued 6 Aug 2026, https://www.fda.gov/media/194424/download (text extracted); exemptions page "Content current as of 08/26/2026", https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act | 6 Aug 2026 | VP. **Corrects the brief** ("small dispensers to Nov 2026") |
| 12 | Exemptions page lists no general exemption for manufacturers, repackagers, wholesale distributors or larger dispensers; they may request waivers/exceptions/exemptions | Exemptions page (as above) | 26 Aug 2026 | VP |
| 13 | 3PLs are trading partners (581(23)(B)) but "not subject to the product tracing requirements of section 582" | FDA 6 Aug 2026 notice, footnote 2 | 6 Aug 2026 | VP |
| 14 | 3PLs file annual licensure reports to FDA | https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/annual-licensure-reporting-wholesale-drug-distributors-and-third-party-logistics-providers | current | VP (page title; 200) |
| 15 | FDA final guidance "DSCSA Standards for the Interoperable Exchange of Information for Tracing…" (Sept 2023): "FDA recommends that trading partners use the… (EPCIS) standard"; trading partners should follow the same standards | https://www.fda.gov/media/171796/download (text extracted); guidance page (Final, Sept 2023, docket FDA-2014-D-1981) | Sept 2023 | VP |
| 16 | EPCIS 2.0 ratified June 2022; adds JSON/JSON-LD and REST | https://ref.gs1.org/standards/epcis (200); search summary of GS1 launch documents | Jun 2022 | VS (gs1.org returned 403) |
| 17 | GS1 US DSCSA guideline built on EPCIS / CBV 1.2 | Search summary of GS1 US guideline | — | VS. Re-check if GS1 US publishes an EPCIS 2.0 DSCSA guideline |
| 18 | Partnership for DSCSA Governance: FDA public-private partnership; Foundational Blueprint for 2023 Interoperability (exchange, verification, tracing, credentialing chapters); "does not carry the force of law" | https://dscsagovernance.org/ (web-fetch) | current | VP |
| 19 | VRS routes a verification request by GTIN to the manufacturer's responder; designed for the 2019 saleable returns requirement | HDA VRS Business Requirements and Solution Architecture documents (search summary) | 2019 | VS |
| 20 | NABP acquired the MediLedger Product Verification System from Chronicled, announced 14 Jun 2023, for Pulse by NABP | https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/ (web-fetch) | 14 Jun 2023 | VP |
| 21 | FDA DSCSA pilot program final report (May 2023): one team re-framed its blockchain solution "with existing technologies while maintaining the key benefits" after finding node operation costs higher than expected; selection is not an endorsement of a technology | https://www.fda.gov/media/168307/download (text extracted) | May 2023 | VP |
| 22 | FDA data integrity guidance: data "attributable, legible, contemporaneously recorded, original or a true copy, and accurate (ALCOA)" | https://www.fda.gov/media/119267/download (Dec 2018, final) | Dec 2018 | VP |
| 23 | Part 11 requires secure, computer-generated, time-stamped audit trails among other controls | 21 CFR 11.10(e), https://www.law.cornell.edu/cfr/text/21/11.10 | current | VP (also SITE: healthcare hub) |
| 24 | CGMP computer controls so only authorized personnel change master production and control records; input/output checked; backups | 21 CFR 211.68(b), https://www.law.cornell.edu/cfr/text/21/211.68 | current | VP |
| 25 | Changes to an approved NDA reported by supplement or annual report | 21 CFR 314.70, https://www.law.cornell.edu/cfr/text/21/314.70 | current | VS (section title and structure; not fetched verbatim) |
| 26 | Sponsor keeps "adequate records showing the receipt, shipment, or other disposition of the investigational drug" | 21 CFR 312.57(a) | current | VP |
| 27 | Investigator keeps records of drug disposition (dates, quantity, use by subjects) | 21 CFR 312.62(a), https://www.law.cornell.edu/cfr/text/21/312.62 | current | VS (200; wording from the regulation, not fetched verbatim) |
| 28 | DSCSA "product" = prescription drug in finished dosage form; no explicit mention of investigational drugs; applicability to trial flows left to counsel | 360eee(13), (24) | current | VP (absence noted; page makes no claim either way) |
| 29 | Wholesale distributors store prescription drugs at appropriate temperatures per labeling or compendium | 21 CFR 205.50(c), https://www.law.cornell.edu/cfr/text/21/205.50 | current | VS (200; Part 205 is the federal guideline for state licensing of wholesale distributors) |
| 30 | Amazon Managed Blockchain stopped accepting new customers on 29 Oct 2026 | https://docs.aws.amazon.com/managed-blockchain/latest/hyperledger-fabric-dev/managed-blockchain-end-of-support.html (200); owner brief | 29 Oct 2026 | VP (as used in other packages) |
| 31 | Cost rows: use case assessment $15,000–$30,000, 2–4 weeks; focused pilot $100,000–$200,000 incl. audit, 12–18 weeks; consortium network $430,000–$840,000+, 36–52 weeks; SAP integration +$40,000–$100,000 | `data/costs.ts` ~934–936 (`/cost/enterprise-blockchain-cost`) | Dec 2026 | SITE |
| 32 | Since 2014; 1,000+ projects; client owns code, keys and accounts; independent audit of a frozen commit; one project lead; four ways to work | Owner-approved claims | — | CO |
| 33 | Trail of Bits, Certora, Cooley LLP are partners | /partners (owner confirmed the nine partnerships, 8 Dec 2026) | — | CO |

## 2. Claims considered and not used

| Claim | Why not |
|---|---|
| IBM/KPMG/Merck/Walmart pilot "from up to 16 weeks to two seconds" | Vendor-reported pilot result (IBM); not a general outcome |
| UCLA/LedgerDomain "17 cents per unit" | Single pilot projection |
| Case study figures ($246,000, 10.7-month payback, 200 ms, 90% lower audit cost) | Framing unresolved (file 05 §5.2) |
| Counterfeit-drug market size figures common on competitor pages | No primary source checked |
| EU Falsified Medicines Directive comparison | Out of scope for a US page |
| Any claim that a ledger makes software "DSCSA compliant" or "Part 11 compliant" | Prohibited wording; FDA does not certify systems |
| Specific serialization / VRS vendor names | Not needed; avoids implying integrations the owner has not confirmed |
