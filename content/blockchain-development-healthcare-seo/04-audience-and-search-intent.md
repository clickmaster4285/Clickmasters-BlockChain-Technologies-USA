# 04 — Audience and Search Intent

## 1. Audience segments

| Segment | Role of the searcher | Main problem | What they need from this page |
|---|---|---|---|
| Health systems and hospital networks | CIO, CMIO, CISO, privacy officer, interoperability lead | Sharing consent and access records across member hospitals and affiliates without one party holding everything | PHI boundary, HIPAA/Part 2 fit, EHR integration, cost |
| Health information exchanges and networks | Executive director, CTO | Consent and audit across many participants; TEFCA participation | How a ledger complements TEFCA; information blocking risk |
| Payers | VP operations, provider data, IT | Provider directory accuracy, coverage and prior authorization status with providers | Credentialing/directory and status use cases; stalled-consortium lessons |
| Research sponsors and CROs | Head of clinical data management, QA | Trial record integrity across sites, sponsor and auditor; Part 11 | What a ledger covers in Part 11 and what it does not |
| Pharmaceutical manufacturers and distributors | Trade relations, contract operations, supply chain | Chargebacks and contract disputes; DSCSA | Chargeback pattern (MediLedger); DSCSA pointer to supply chain page |
| Digital health companies | Founder, CTO, counsel | Consumer health data outside HIPAA (Washington MHMDA, FTC HBNR) | Why immutable stores are a legal risk for them; fit list |

## 2. Search intent

- **Dominant:** commercial investigation. Searchers compare vendors and want evidence that a vendor understands healthcare constraints.
- **Secondary:** informational compliance questions ("HIPAA compliant blockchain", "PHI on blockchain"), which decide whether the project is viable at all. These are answered in FAQs and the regulatory section, so the page captures them without becoming a blog post.
- **Transactional end:** booking an assessment; the CTA offers a fit assessment with a possible no-build outcome.

## 3. Buyer questions and concerns

| Concern | Evidence label | Where answered |
|---|---|---|
| Will this put PHI at risk or make us non-compliant? | Verified: HHS cloud guidance (node operators holding encrypted PHI are business associates); 45 CFR 164.312 safeguards | Failure mode 1, architecture, HIPAA H3, FAQ 3, 4, 10 |
| How does immutability square with amendment and deletion rights? | Verified: 45 CFR 164.526 (append/link); Washington MHMDA deletion reaches backups | Right-to-amend H3, FAQ 5 |
| Does it meet Part 11? | Verified: 21 CFR 11.10 controls; FDA Oct 2024 Q&A guidance | FDA H3, FAQ 7 |
| Does it conflict with TEFCA or information blocking? | Verified: 45 CFR Part 171; ASTP/ONC TEFCA page | Cures Act H3, FAQ 8 |
| Has anyone made this work? | Verified status of named networks (file 06 Part B) | Deployments table, failure mode 2, FAQ 12 |
| What does it cost and how long? | Company figures from style guide and `/cost/enterprise-blockchain-cost` | Cost H2, FAQ 1, 2 |
| Will it integrate with our EHR? | Practice-based (FHIR R4 certification, HL7 v2, X12) | Data standards H2, FAQ 9 |
| Who pays to run the network? | Inference from stalled consortia | Failure mode 2, governance stage |
| Is the vendor honest about when not to build? | Assumption from buyer behaviour; supported by competitor gap (file 02) | Fit H2, comparison table |

## 4. Content requirements derived

1. Direct definition in the first 60 words with the PHI boundary stated.
2. Named deployments with current status, including failures.
3. Three specific failure modes with prevention.
4. Use cases with mechanism and outcome; no invented results.
5. On-chain/off-chain table and the right-to-amend explanation.
6. Platform table including a no-ledger option.
7. US regulation dated to 3 December 2026, with a not-legal-advice note.
8. Named method with stage outputs; cost and timeline ranges; fit list; vendor comparison.
9. FAQs answering the compliance questions as standalone paragraphs.

## 5. Verified vs assumed

| Statement | Status |
|---|---|
| Healthcare breaches are the costliest industry (IBM 2025: $7.42M) | Verified, primary source |
| Change Healthcare breach ~192.7M people | Verified, secondary (TechTarget citing HHS OCR filing) |
| CAQH: $18.7B medical savings opportunity from automation | Verified, primary (2025 CAQH Index executive report) |
| Outcome misreporting in trials (58 of 67, 87%) | Verified, primary (PubMed abstract) |
| Buyers distrust "HIPAA compliant" vendor claims | Assumption, supported by competitor overclaiming (file 02) |
| Buyers' top concern is PHI exposure | Assumption, consistent with the live FAQs and competitor FAQs |
| No search volumes | Not available; not estimated |

### Statistics used on the page (original sources)

| Statistic | Publisher | Year | URL |
|---|---|---|---|
| Healthcare breach average $7.42M, most expensive industry | IBM (Cost of a Data Breach 2025 press release) | 30 Jul 2025 | https://newsroom.ibm.com/2025-07-30-ibm-report-13-of-organizations-reported-breaches-of-ai-models-or-applications,-97-of-which-reported-lacking-proper-ai-access-controls |
| Change Healthcare: ~192.7M people | TechTarget, citing the OCR breach filing | 7 Aug 2025 | https://www.techtarget.com/healthtechsecurity/news/366628716/Change-Healthcare-data-breach-victim-count-rises-to-193-million |
| $18.7B medical admin savings opportunity | CAQH, 2025 CAQH Index | 19 Feb 2026 | https://index.caqh.org/hubfs/2025-26_Index_Dashboard/AskTheIndex_KnowledgeBase/2025%20CAQH%20Index%20Report%20Executive%20Report.pdf |
| 58 of 67 trials (87%) misreported outcomes | Goldacre et al., Trials 20:118 | 14 Feb 2019 | https://pubmed.ncbi.nlm.nih.gov/30760329/ |
| 11 QHINs; 464M documents exchanged by end 2025 | ASTP/ONC | updated 18 Nov 2026 | https://healthit.gov/resources/data-liquidity-affordability-and-access-the-history-growth-of-tefca/ |
