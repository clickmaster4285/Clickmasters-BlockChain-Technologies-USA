# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. 24 unique external URLs on the page (25 links). Status codes with a browser user agent: 19 return 200; hhs.gov returns 403 to scripted clients (2 URLs, bot protection); ftc.gov returns 404 to scripted clients although the URL is the FTC's own (confirmed in FTC search results); app.leg.wa.gov and nabp.pharmacy refuse scripted connections (statute read via a FindLaw copy; NABP release read by a fetch tool). "V" = page opened and fact read; "S" = search extract or reputable secondary source only; "O" = our own observation, stated as such on the page. Nothing here is legal advice.

## TEFCA, FHIR and CMS

| Claim on page | Source | Date | Status |
|---|---|---|---|
| TEFCA live 12 Dec 2023 with five QHINs (eHealth Exchange, Epic Nexus, Health Gorilla, KONZA, MedAllies); CommonWell and Kno2 12 Feb 2024; Netsmart 5 Aug 2024; eClinicalWorks 16 Jan 2025; Surescripts 15 Apr 2025; Oracle Health Information Network 28 Nov 2025 = 11 QHINs | [ASTP/ONC TEFCA history](https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/) (page updated 18 Nov 2026) | 2023–2025 | V |
| "by the end of 2025, 464 million documents had been exchanged"; six exchange purposes (treatment, payment, operations, public health, government benefits determination, individual access services) | Same | 2026 | V |
| HHS: more than 1 billion health records exchanged via TEFCA | [HHS press release](https://www.hhs.gov/press-room/onc-strengthens-tefca-one-billion-health-records-exchanged.html) | 26 Jun 2026 | S (hhs.gov 403; search extract). RCE info call (Aug 2026) gives 1.5B documents |
| TEFCA QHIN qualification, designation, suspension, termination codified in 45 CFR Part 172; effective 15 Jan 2025 | [HTI-2 final rule, FR 16 Dec 2024](https://www.govinfo.gov/content/pkg/FR-2024-12-16/html/2024-29163.htm) | Dec 2024 | V |
| TEFCA neither uses nor requires blockchain | Absence in ASTP/ONC TEFCA page, Part 172 text (first ~100k chars), CMS framework page | 2026 | V (absence) |
| Common Agreement first published January 2022 (legacy page conflated it with launch) | Industry package file 06 B24; ASTP/ONC history | 2022 | S |
| Certified EHRs expose FHIR R4 APIs; USCDI v3 baseline from 1 Jan 2026 (HTI-1) | [healthit.gov HTI-1](https://healthit.gov/hti-1/) (not linked on page) | Jan 2024 | S |
| FHIR R5 published 26 Mar 2023; R4B May 2022; R4 4.0.0 Dec 2018 | [HL7 FHIR history](https://hl7.org/fhir/history.html) | — | V |
| FHIR R6 in normative ballot during 2026 (ballot4/ballot5), not yet published | hl7.org/fhir/6.0.0-ballot5 | 2026 | S |
| CMS-0057-F: impacted payers (MA, Medicaid/CHIP FFS and managed care, QHP issuers on FFEs); 72 h expedited / 7 days standard from 1 Jan 2026; Provider Access, Payer-to-Payer, Prior Authorization APIs "primarily January 1, 2027" | [CMS CMS-0057-F page](https://www.cms.gov/priorities/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f) (updated 8 Oct 2026); CMS fact sheet | 17 Jan 2024 rule | V (dates) / S (payer list, timeframes) |
| Payer-to-Payer API opt-in; Provider Access API opt-out | CMS-0057-F fact sheet | 2024 | S |
| CMS Interoperability Framework: pledge 30 Jul 2025; criteria include record locator service, consent and access-policy enforcement, stated purpose per query, accounting of transactions and audit logs, IAL2/AAL2; FHIR API criteria "In effect as of July 4th, 2026" | [CMS framework page](https://www.cms.gov/initiatives/health-technology-ecosystem/overview/interoperability-framework) (modified 13 Nov 2026) | 2025–2026 | V |
| HTI-4 published 4 Aug 2025 with FY2026 IPPS rule; e-prescribing, real-time prescription benefit, FHIR-based electronic prior authorization criteria | healthit.gov HTI-4 page | Aug 2025 | S |
| HTI-5 final (FR doc 2026-21943): removes 14 of 60 criteria, revises 7, does not change information blocking rules | [ASTP/ONC HTI-5](https://www.healthit.gov/hti5) (V, scope); Holland & Knight, McDermott (S, counts) | Oct 2026 | V/S. Exact FR date 26 or 28 Oct differs between sources, so the page says "October 2026" |

## HIPAA, Part 2, information blocking

| Claim | Source | Date | Status |
|---|---|---|---|
| Security Rule: audit controls, integrity, person or entity authentication, transmission security; encryption "(Addressable)" | [45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312) | current | V |
| Amendments: identify affected records, append or link (60 + 30 days) | [45 CFR 164.526](https://www.law.cornell.edu/cfr/text/45/164.526) | current | V (via industry package; URL 200) |
| CSP storing only encrypted ePHI without the key is a business associate | [HHS FAQ 2076](https://www.hhs.gov/hipaa/for-professionals/faq/2076/if-a-csp-stores-only-encrypted-ephi-and-does-not-have-a-decryption-key-is-it-a-hipaa-business-associate/index.html) | Oct 2016 | S (403; wording from search extract and industry package) |
| Extending that reasoning to node operators | Our inference | — | Stated on page as "the same reasoning would reach node operators" |
| Security Rule NPRM published 6 Jan 2025 (RIN 0945-AA22): encryption with limited exceptions, asset inventory and ePHI flow map; MFA; 72-hour restore; annual compliance audit | [Federal Register (govinfo)](https://www.govinfo.gov/content/pkg/FR-2025-01-06/html/2024-30983.htm) (V); Bradley, HHS fact sheet (S) | Jan 2025 | V/S |
| NPRM final action date moved to July 2027; still a proposal | [Holland & Knight, 6 Jul 2026](https://www.hklaw.com/en/insights/publications/2026/07/hipaa-security-rule-amendments-now-projected-for-july-2027); Clark Hill (31 Jul 2026) | Jul 2026 | S (consistent) |
| Privacy Rule final rule (FR doc 2026-23429, RIN 0945-AA00) published 19 Nov 2026: access "as soon as practicable, but in no case later than 15 calendar days", one 30-day extension; compliance 240 days after publication (July 2027) | [Public inspection PDF](https://public-inspection.federalregister.gov/2026-23429.pdf); Cornell 164.524 note "91 FR 74965, Nov. 19, 2026" | Nov 2026 | V (text, formula). Exact compliance day: 17 Jul 2027 by count; McDermott says 19 Jul 2027; page says "July 2027" |
| Reproductive health privacy rule vacated 18 Jun 2025 (Purl v. HHS, N.D. Tex.) | Legal history section of the 2026-23429 rule text | 2025 | V |
| 42 CFR Part 2 final rule; compliance 16 Feb 2026 | HHS Part 2 fact sheet; Quarles (Feb 2026) | 2024–2026 | S (official) |
| HIN/HIE functional definition quoted | [45 CFR 171.102](https://www.law.cornell.edu/cfr/text/45/171.102) | current | V |
| CMPs up to $1M per violation for developers and HINs/HIEs from 1 Sep 2023 | OIG final rule, FR 3 Jul 2023 | 2023 | S (official) |
| ASTP/ONC–OIG enforcement alert 4 Sep 2025 | [healthit.gov enforcement alert](https://healthit.gov/information-blocking/enforcement-alert/) | Sep 2025 | V |
| Notices of nonconformity to certified developers from Feb 2026 | Holland & Knight (Feb 2026); Becker's | 2026 | S |
| No public OIG information blocking penalty as of Dec 2026 | Search across OIG/HHS and law-firm trackers | Dec 2026 | O (stated as "we found no public OIG penalty") |

## State laws and FTC

| Claim | Source | Date | Status |
|---|---|---|---|
| MHMDA in force 31 Mar 2024 (small business 30 Jun 2024); consent to collect/share; deletion "including archived or backup systems"; delay up to six months to restore archives | [RCW 19.373.040](https://app.leg.wa.gov/RCW/default.aspx?cite=19.373.040) (official URL refuses scripted clients; text read via FindLaw copy) | 2023 statute | V (FindLaw copy) |
| First MHMDA class action: Maxwell v. Amazon, W.D. Wash., 10 Feb 2025 | WilmerHale (20 Feb 2025) | Feb 2025 | S |
| NY Health Information Privacy Act passed Jan 2025, vetoed 19 Dec 2025 | Covington Inside Privacy | Dec 2025 | S |
| FTC Health Breach Notification Rule amended, effective 29 Jul 2024; covers health apps outside HIPAA | [FTC press release, 26 Apr 2024](https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule); FTC business blog | 2024 | S (FTC returns 404 to curl; URL confirmed in FTC search results) |

## Deployments, platforms and evidence

| Claim | Source | Date | Status |
|---|---|---|---|
| Synaptic Health Alliance pilot from 2018; "has moved to production" | [Managed Healthcare Executive](https://www.managedhealthcareexecutive.com/view/synaptic-health-alliance-from-blockchain-pilot-to-real-world-savings) | 8 Feb 2022 | V |
| No public Synaptic update since 2022 | Searches Dec 2026 | — | O |
| NABP acquired MediLedger Product Verification System; Chronicled focuses on contracts and chargebacks | [NABP release](https://nabp.pharmacy/news/news-releases/nabp-acquires-patient-safety-tool-from-chronicled-inc/) | 14 Jun 2023 | V (fetch tool) |
| MediLedger contracts and chargebacks "operating according to the vendor" | chronicled.com one-pager (undated) | — | S; worded as vendor claim |
| Avaneer: $50M seed Jan 2022 "built on blockchain and FHIR"; Coverage Direct 22 May 2024, "FHIR native", peer-to-peer, no mention of blockchain | [PR Newswire, 22 May 2024](https://prnewswire.com/news-releases/avaneer-health-announces-the-launch-of-its-coverage-direct-solution-302152146.html); 13 Jan 2022 release | 2022–2024 | V |
| Estonia eHealth + Guardtime KSI, ~1M patient records and access logs, March 2016 | SiliconANGLE, GlobeNewswire (403) | 3 Mar 2016 | S (no link on page) |
| Change Healthcare IHN on Hyperledger Fabric, January 2018; LF case study 2019; no later update | PR Newswire Jan 2018; LF Decentralized Trust case study | 2018–2019 | S |
| MIT MedRec, Ethereum prototype, 2016 | MIT Media Lab publication page | 2016 | S |
| "many blockchain-based frameworks are still in the prototype stage, requiring further testing and real-world validation" | [Healthcare (Basel) 2024; 12(19):1967](https://pmc.ncbi.nlm.nih.gov/articles/PMC11477175/) | 2 Oct 2024 | V |
| Fabric 2.5 (31 Mar 2023) `PurgePrivateData`, "leaving behind a hash of the data on the blockchain to serve as immutable evidence" | [Fabric 2.5 docs](https://hyperledger-fabric.readthedocs.io/en/release-2.5/private-data/private-data.html); v2.5.0 release notes | 2023 | V |
| Besu deprecated Tessera privacy (24.12.0) and removed private transactions in 25.6.0 | [LF Decentralized Trust blog, 24 Sep 2024](https://www.lfdecentralizedtrust.org/blog/sunsetting-tessera-and-simplifying-hyperledger-besu) (V, plan); Besu CHANGELOG (V, removal) | 2024–2025 | V |
| DSCSA enhanced requirements 27 Nov 2023; Oct 2024 exemptions: manufacturers/repackagers to 27 May 2025, wholesalers to 27 Aug 2025, dispensers with 26+ FTE to 27 Nov 2025 | DLA Piper (14 Jan 2025); FDA exemption letter (fda.gov/media/182584) | 2024–2025 | S |
| Small dispensers (25 or fewer FTE pharmacists or pharmacy technicians) exempt "until November 27, 2027" | [FDA DSCSA exemptions page](https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act) ("Content current as of 08/26/2026") | Aug 2026 | V |
| DSCSA does not require blockchain; FDA standards guidance recommends GS1 EPCIS | RAPS on FDA final guidance (5 Sep 2023) | 2023 | V (RAPS) |

## Left out (could not verify or not needed)

- A claim that Synaptic merged into Avaneer: no evidence.
- Akiri "closed": the healthcare industry page says so; our research found only silence since 2018, so it is not repeated here. **The industry page's Akiri wording should be re-checked.**
- Arizona Care Network "Care Wallet in production": publication date unverified.
- Breach totals for 2025 (sources conflict); Change Healthcare's 192.7M is on the industry page and not needed here.
- Nevada SB 370, Connecticut amendments, California CMIA: not researched; the page says "state laws such as Washington's".

## Company claims on the page

| Claim | Status |
|---|---|
| "Building blockchain systems since 2014", "1,000+ projects delivered" | Approved positioning |
| You own code, keys and vendor accounts; one project lead; independent audit of a frozen commit; four ways to work | Approved |
| Trail of Bits, Certora (audit firms "such as"), Cooley LLP (outside counsel "such as"), AWS (infrastructure) | Real partnerships on /partners |
| "We are software engineers, not a covered entity, an HIE, a QHIN or a law firm"; "we do not describe any system as compliant" | Scope statements; owner to confirm |
| "We will not build that" (PHI on-chain) | Policy statement; owner to confirm |
| Not used: BAA signing by us, prices, timelines, client names, NDA, fixed price, 24/7, uptime, awards, ratings, team size | — |

---

## v2 additions and re-checks (12 December 2026)

| Claim on the page | Status | Source / method |
|---|---|---|
| ASTP/ONC lists 11 QHINs | Re-checked: RCE info-call deck (July 2026) shows 11 designated; Zus Health is a candidate (Aug 2026), not designated | healthit.gov TEFCA history page; rce.sequoiaproject.org decks |
| HIPAA Security Rule update is still a proposal, projected July 2027 | Re-checked: HHS Security Rule pages still describe the January 2025 NPRM as proposed; no final rule found | hhs.gov Security Rule NPRM page (12 Dec) |
| HHS treats a cloud provider storing only encrypted ePHI as a business associate | Verified (unchanged) | HHS FAQ 2076 |
| Estonia / Guardtime KSI fingerprints health record updates and access logs | Verified for 2016 (announcements; eHealth Foundation integration with the record database). **No 2017–2026 status found**; guardtime.com did not resolve on 12 Dec 2026. Page now says "announced 2016 … we found no public status update since" | Coindesk, GlobeNewswire (Mar 2016), Zenodo 2016 presentation |
| Avaneer no longer describes itself as blockchain-based | Verified: home and security pages fetched 12 Dec contain no "blockchain", "ledger" or "DLT"; they describe "decentralized architecture" and a "peer-to-peer model" | avaneerhealth.com, avaneerhealth.com/security |
| MediLedger is active, for contract pricing/eligibility/chargebacks | Verified (vendor site © 2026, product description) | chronicled.com |
| Typical agency pages claim blanket compliance and on-chain storage | Verified on QArea ("All solutions align with HIPAA, GDPR, and MDR requirements"; IPFS/Filecoin for medical data), PixelPlex (architecture "meets all local and international medical regulations"; notes "stamped onto the chain"), Abto ("permanent storage of device generated health data") | File 02 §3 |
| Consent registry sketch compiles | Verified: solc 0.8.28 with @openzeppelin/contracts 5.4.0, no errors or warnings (scratch compile, 12 Dec). **Not unit-tested or audited**; the page says so | Local compile |
| Solidity `private` does not hide storage from node operators | Standard EVM behaviour (all state is readable via storage slots and transaction data) | Solidity docs (visibility) |
| "Three illustrative architectures" | Labelled illustrative; no client, outcome or metric claimed | — |
| Comparison table rows on "typical" agencies and interoperability platforms | Based on the pages reviewed in file 02; worded as "typical", no named competitor | File 02 |

### Legal statements for counsel review

1. Node operators do not hold PHI "through the ledger" if no PHI is written (inference from HHS cloud guidance; page defers BAA questions to counsel).
2. A consortium running a shared consent registry "can meet" the health information network definition in 45 CFR 171.102.
3. Washington MHMDA deletion right reaching backups, and the "immutable store is a legal risk" conclusion.
4. Part 2 compliance date and consent/redisclosure summary.
5. CMS-0057-F opt-in (Payer-to-Payer) and opt-out (Provider Access) description.
