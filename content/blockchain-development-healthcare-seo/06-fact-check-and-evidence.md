# 06 — Fact-Check and Evidence

**Checked:** 3 December 2026. Status labels: **Verified** (primary or official source read), **Verified (secondary)** (reputable secondary source; primary blocked or not found), **Company to confirm**, **Unverified**, **Wrong**. Confidence notes are given where sources conflict.

## Part A — Claims on the current page

| # | Exact claim (live) | Source checked | Evidence | Status | Action |
|---|---|---|---|---|---|
| A1 | "We have built healthcare data systems on blockchain since 2014" / "Healthcare since 2014" | Site pages; style guide | Style guide gives company founding 2014; no healthcare client, project or case study is named on the site (both healthcare case studies are labelled illustrative) | Unverified (healthcare-specific) | Replaced with company-wide "since 2014" [CONFIRM] |
| A2 | "1,000+ blockchain projects" | Style guide | Approved positioning; no public evidence | Company to confirm | Kept once, company-wide |
| A3 | "US healthcare data breaches cost an average of $10.9 million per incident in 2023 — the highest of any industry for the 13th consecutive year, according to IBM" | IBM 2023 report coverage (Healthcare IT News, 24 Jul 2023); IBM 2025 release | 2023 figure was $10.93M and "13th year in a row" — but it is IBM's global healthcare average, not US. The figure is stale: IBM 2025 gives $7.42M, still most expensive | Outdated / imprecise | Replaced with IBM 2025 |
| A4 | "The problem is architecture… blockchain-based health data infrastructure distributes the risk" | — | PHI remains in off-chain stores; a ledger does not prevent breaches of them | Unsupported | Reframed (intro ¶3) |
| A5 | "gives patients control of their own records" | 45 CFR 164.524/526 | Covered entities hold the designated record set; patients have access and amendment rights and consent choices | Overstated | Qualified |
| A6 | "No central repository holds all records — reducing the breach surface area dramatically" | — | No evidence; replicated nodes add copies of whatever is on-chain | Unsupported | Removed |
| A7 | PHI in encrypted off-chain storage; hashes and permissions on-chain | HHS cloud guidance; 45 CFR 164.312 | Principle sound; plain hashes of low-entropy PHI are guessable | Correct, incomplete | Kept, expanded (keyed fingerprints, pseudonymous IDs) |
| A8 | Recording trial data on blockchain "eliminates the possibility of post-hoc data manipulation" | 21 CFR 11.10; logic | A ledger records what is submitted; it can show a change happened, not prevent it | Wrong | Corrected to "makes undisclosed changes detectable" |
| A9 | Post-hoc manipulation is "a documented problem in pharmaceutical research" | Goldacre et al., Trials 2019 (PubMed 30760329) | 58 of 67 trials (87%) in five top journals had outcome-reporting discrepancies | Verified (with new source) | Kept with citation |
| A10 | "FDA 21 CFR Part 11 requirements for electronic records are met by the blockchain's immutable audit trail" | 21 CFR 11.10 (Cornell LII); FDA Oct 2024 Q&A guidance | §11.10 also requires validation (a), copies (b), retention (c), access limits (d), operational/authority/device checks (f–h), training (i), accountability policies (j), documentation controls (k); FDA does not pre-certify systems | Wrong | Removed; corrected explanation added |
| A11 | DSCSA "requires track-and-trace of every prescription drug package" | FDA DSCSA pages (via supply chain package file 06) | Interoperable, electronic, package-level tracing and verification | Broadly correct | Kept briefly; linked to supply chain page |
| A12 | Claims "processed by smart contracts without manual adjudication" | — | Adjudication applies payer policy and clinical judgement | Overstated | Reframed |
| A13 | "the 40% administrative overhead cost of US healthcare claims processing" | CAQH Index 2025; JAMA 2019 (Shrank); Health Affairs 2022 brief | No source supports 40%. Credible: CAQH $18.7B medical savings opportunity; admin spending 15–30% of total health spending (Health Affairs); admin complexity ~$266B waste (JAMA 2019) | Unsupported | Removed; CAQH figure used |
| A14 | Case study: 8 hospitals, Fabric, consent 100% on-chain, retrieval 2.3 s, audit preparation −55% | Site case-study index; `/case-studies/case-study-clinical-trial-blockchain` | No matching published case study; site's healthcare case studies are labelled illustrative | Unverifiable | Results removed; architecture kept as reference design |
| A15 | FAQ: PHI "is impossible to delete, which conflicts with HIPAA's right-to-access and correction requirements" | 45 CFR 164.526 | Amendment is by appending or linking; access right unaffected. Real conflicts: disposal, breach containment, BA status, state deletion rights | Partly wrong | Corrected (FAQ 3, FAQ 5, new H3) |
| A16 | FAQ: blockchain "is a technology, not a system"; can be designed to comply | HIPAA structure | Correct; HHS certifies no product | Correct | Kept, expanded |
| A17 | "EHR integration capability" | — | Company capability, no public evidence | Company to confirm | Replaced by a description of the integration approach |

## Part B — Claims used in the new draft

| # | Claim (draft) | Source | Date | Status |
|---|---|---|---|---|
| B1 | Change Healthcare Feb 2024 attack affected about 192.7 million people, the largest health data breach reported to HHS | TechTarget citing OCR filing: https://www.techtarget.com/healthtechsecurity/news/366628716/Change-Healthcare-data-breach-victim-count-rises-to-193-million | 7 Aug 2025 | Verified (secondary; HHS FAQ blocks automated fetch) |
| B2 | IBM 2025: healthcare breaches averaged $7.42M and remained the most expensive industry | IBM newsroom release | 30 Jul 2025 | Verified. Note: IBM's 2026 report (29 Jul 2026) gives a global average of $4.99M; its healthcare figure ($6.64M) was seen only in trade press, so the 2025 primary figure is used |
| B3 | MediLedger runs contracts and chargebacks; NABP acquired its DSCSA product verification service in June 2023 | chronicled.com (fetched Dec 2026); NABP release 14 Jun 2023 | 2023–2026 | Verified |
| B4 | Avaneer: $50M seed Jan 2022 "built on blockchain and FHIR"; Coverage Direct launched 22 May 2024 with Cleveland Clinic as first provider pilot; release does not mention blockchain | PR Newswire releases (13 Jan 2022; 22 May 2024) | 2022, 2024 | Verified (primary release read) |
| B5 | Estonia uses Guardtime KSI to verify integrity of health records and access logs; records stay in databases | e-Estonia KSI page; Guardtime 2016 release; arXiv 1905.08517 | 2016–current | Verified (secondary for health-record wording) |
| B6 | Synaptic Health Alliance: pilot from 2018 (Humana, MultiPlan, Optum, Quest, UnitedHealthcare); expansion announced 2022; no public updates since 2022 | Fierce Healthcare; UHG white paper; Healthcare Finance News (Jun 2022); site capture Jun 2026 | 2018–2026 | Verified (secondary); "no updates" is our observation, stated as such |
| B7 | Change Healthcare Intelligent Healthcare Network: GA Jan 2018 on Hyperledger Fabric; no updates since 2019; part of Optum since Oct 2022 | PR Newswire Jan 2018; LF Decentralized Trust blog 24 Jun 2019 | 2018–2019 | Verified (secondary); current status not public |
| B8 | ProCredEx launched 2018 by Hashed Health; ProCredEx now markets credentialing for medical transport; Hashed Health describes itself as a venture studio | Business Wire 6 Mar 2018; procredex.com and hashedhealth.com captures 2026 | 2018–2026 | Verified (site content) |
| B9 | Akiri: AMA Health2047 spin-out 2018; website taken down, domain listed for sale by April 2023 | HIT Consultant / MedCity News Jan 2018; Wayback captures | 2018–2023 | Verified (closure inferred from site; no shutdown announcement found) |
| B10 | FDA DSCSA Pilot Program: 20 pilots May 2019–June 2020; final report May 2023; "The Optimal Solution" pilot concluded "blockchain may not be the best solution"; FDA endorses no technology | FDA final program report https://www.fda.gov/media/168307/download (text read) | May 2023 | Verified (primary) |
| B11 | 58 of 67 trials (87%) misreported pre-specified outcomes | Goldacre et al., Trials 2019;20:118, PubMed 30760329 (abstract read) | 14 Feb 2019 | Verified (primary) |
| B12 | No Surprises Act: plans must verify provider directory information at least every 90 days | CMS NSA training; payer and AOA summaries | 2021–2024 | Verified (secondary; CMS training document in results) |
| B13 | CAQH 2025 Index: further $18.7B a year could be saved by automating medical administrative transactions | CAQH executive report PDF (text read) | 19 Feb 2026 | Verified (primary) |
| B14 | CMS-0057-F: decision timeframes from 1 Jan 2026 (72 h expedited, 7 days standard); Prior Authorization API from 1 Jan 2027 | CMS fact sheet (17 Jan 2024) and CMS FAQ pages | 2024 | Verified (official, via search extracts) |
| B15 | HIPAA amendment: act within 60 days, one 30-day extension; amend by identifying records and appending or linking | 45 CFR 164.526 (Cornell LII, text read) | current | Verified (primary) |
| B16 | Security Rule technical safeguards: audit controls, integrity, authentication, encryption (addressable) | 45 CFR 164.312 (Cornell LII, text read) | current | Verified (primary) |
| B17 | A party storing encrypted ePHI without the key is still a business associate | HHS FAQ 2076 and 2016 cloud guidance (via search extracts; HHS blocks automated fetch) | Oct 2016 | Verified (official text in search extracts) |
| B18 | Security Rule NPRM published Jan 2025; moved to long-term agenda in 2026 with July 2027 target; current rule applies | Fierce Healthcare, Holland & Knight (6 Jul 2026), HIPAA Journal, Davis Wright Tremaine | 2026 | Verified (secondary, consistent) |
| B19 | Privacy Rule final rule published 19 Nov 2026; access response 15 calendar days with one 30-day extension; compliance 19 Jul 2027 | DLA Piper summary (read); HHS press release and Faegre Drinker in results | Nov 2026 | Verified (secondary; HHS page blocks fetch). Re-verify against the Federal Register |
| B20 | 2024 reproductive health privacy rule vacated 18 Jun 2025 (Purl v. HHS, N.D. Tex.); Part 2 notice changes stand | UNC SOG, Morgan Lewis, Husch Blackwell, court memorandum | 2025 | Verified (secondary, consistent) |
| B21 | 42 CFR Part 2 final rule effective 16 Apr 2024; compliance 16 Feb 2026 | HHS Part 2 fact sheet (in results) | 2024–2026 | Verified (official) |
| B22 | Information blocking: 45 CFR Part 171; actors are providers, certified developers, HINs/HIEs; CMPs up to $1M per violation for developers and HINs/HIEs from 1 Sep 2023; HHS crackdown Sep 2025 | HHS press release 3 Sep 2025; OIG enforcement alert 4 Sep 2025; healthit.gov | 2023–2025 | Verified (official) |
| B23 | HTI-5 finalized Oct 2026: narrowed certification criteria, deferred information blocking changes | ACC (29 Oct 2026), Holland & Knight, McGuireWoods, Fierce | Oct 2026 | Verified (secondary, consistent; exact FR date 26 or 28 Oct differs between sources, so the page says "October 2026") |
| B24 | TEFCA live 12 Dec 2023 with five QHINs; ASTP/ONC lists 11 QHINs; 464M documents exchanged by end 2025; TEFCA does not use blockchain | ASTP/ONC TEFCA history page (read; updated 18 Nov 2026) | 2026 | Verified (primary) |
| B25 | Part 11 controls in §11.10; FDA Oct 2024 Q&A guidance; FDA does not pre-certify systems | Cornell LII; Federal Register 2 Oct 2024; FDA guidance page | 2024 | Verified (primary) |
| B26 | ICH E6(R3) adopted by FDA as final guidance Sep 2025 | FDA guidance page; Federal Register 9 Sep 2025 | 2025 | Verified (official) |
| B27 | Washington MHMDA: applies from 31 Mar 2024 (small businesses 30 Jun 2024); consent; deletion reaches archives/backups; private right of action via CPA; first class action vs Amazon Feb 2025 | WA Attorney General page (read); Orrick, WilmerHale (Feb 2025) | 2024–2025 | Verified (official + secondary) |
| B28 | FTC Health Breach Notification Rule amendments effective 29 Jul 2024 | Federal Register 30 May 2024; FTC blog | 2024 | Verified (official) |
| B29 | Hyperledger Fabric private data can be purged from peers (v2.5 `PurgePrivateData`); hash stays on the channel ledger | Fabric RFC and docs | 2022–2023 | Verified (technical docs) |
| B30 | Certified EHRs expose FHIR R4 APIs under ONC certification | ONC (g)(10) criterion (general knowledge, consistent with HTI rules) | — | Verified (well established) |
| B31 | Cost ranges: assessment $15k–30k; pilot from $80k; full implementation from $185k; consortium from $430k; running $2k–5k + $3k–10k/month; legacy integration $25k–80k | `/cost/enterprise-blockchain-cost` (fetched; "Reviewed Dec 2026"); style guide | Dec 2026 | Company figures (to confirm) |
| B32 | Timelines: pilot 12–18 weeks; full 18–28; consortium 36–52; spec skipping ≈2× spec time | Cost page; style guide §6 | — | Company figures |

## Part C — Claims deliberately not used

| Claim | Reason |
|---|---|
| Irving & Holden (F1000Research 2016) "blockchain-timestamped protocols" | **Retracted** at the authors' request in June 2017 over methodological concerns; not cited |
| IBM 2026 healthcare breach cost ($6.64M) and US average ($11.5M) | Only in trade press, not in IBM's release text |
| HHS OCR 2025 breach totals | Still being revised (figures differ between reports) |
| Health Affairs "15–30% administrative spending" | Primary page blocked; CAQH figure used instead |
| "Blockchain healthcare market will reach $X billion" | Market-sizing estimates vary widely and are not useful to buyers |
| WHO "10% of medicines are counterfeit" | Applies to low- and middle-income countries, often misquoted as global; not needed |
| Synaptic merged into Avaneer | No evidence found |
| Akiri shutdown date (2020) | Not confirmed; page says only that the site was offline and the domain for sale by April 2023 |
| Change Healthcare blockchain network discontinued | Not confirmed; page says "current status not public" |
| Number of TEFCA participants/QHIN exchange claims beyond ASTP figures | Not needed |
| Any client name, testimonial, result or certification for Clickmasters | None verifiable |
