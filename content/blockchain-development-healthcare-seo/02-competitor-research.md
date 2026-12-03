# 02 — Competitor Research

**Researched:** 3 December 2026 with a web search tool and page fetches (WebFetch, `curl`). This is not a live Google SERP: positions, People Also Ask boxes and ads were not visible. No search volumes or difficulty data were used.

## 1. Pages analysed

| # | Company | URL | Type | Words (est.) | Score /100 |
|---|---|---|---|---|---|
| 1 | ScienceSoft | https://www.scnsoft.com/healthcare/blockchain-for-personal-health-records | Solution page / guide hybrid | 1,300–1,500 | 76 |
| 2 | Vention | https://ventionteams.com/healthtech/blockchain | Long-form service page | 3,000–3,500 | 75 |
| 3 | PixelPlex | https://pixelplex.io/blog/blockchain-healthcare-app-development/ | Blog guide (6 Feb 2026) | ~3,500 | 75 |
| 4 | SpaceDev | https://spacedev.io/blockchain-development-services/industry/healthcare | Commercial service page | 1,100–1,300 | 72 |
| 5 | Brandywine Consulting | https://www.brandywine.consulting/services/blockchain | Healthcare IT consultancy service page | ~2,000 | 71 |
| 6 | Appinventiv | https://appinventiv.com/blog/blockchain-technology-in-healthcare-industry/ | Blog (23 Sep 2026) | ~3,000 | 68 |
| 7 | Itransition | https://www.itransition.com/blockchain/healthcare | Guide/service (20 Dec 2023) | ~1,600 | 66 |
| 8 | Innowise | https://innowise.com/blog/blockchain-in-healthcare/ | Blog (24 Jan 2025) | ~2,000 | 66 |
| 9 | SoluLab | https://www.solulab.com/blockchain-in-healthcare/ | Service page | 2,000–2,300 | 64 |
| 10 | QArea | https://qarea.com/industries/healthcare/blockchain | Service page | 1,200–1,400 | 64 |
| 11 | Abto Software | https://www.abtosoftware.com/expertise/blockchain-development-healthcare | Service page | ~700 | 52 |
| 12 | ConsenSys | https://consensys.com/blockchain-use-cases/healthcare-and-the-life-sciences | Use-case page | ~650 | 35 |

**Could not fetch or retired:** Oodles (`/blockchain-healthcare-services/`, 403), Suffescom (403), Mobisoft Infotech (`/services/healthcare-blockchain-services` now redirects to its contact page), LeewayHertz (`/blockchain-in-healthcare`, 404), IBM (`/blockchain/industries/healthcare` now 301s to a generic explainer), Blocsys (redirects to homepage). Several vendors have retired their healthcare blockchain pages, so the field is thinning.

**SERP observations (search tool, 3 Dec 2026):**
- "healthcare blockchain development company": mostly directories (Clutch, GoodFirms), then agency pages (Abto, Mobisoft, QArea, PixelPlex).
- "healthcare blockchain solutions" / "blockchain in healthcare development services": mixed guides (Itransition, Innowise, Built In) and agencies (SoluLab, Abto, SpaceDev).
- "HIPAA compliant blockchain", "blockchain for patient records consent management": almost entirely academic results (PMC, arXiv, JMIR). Commercial competition on these long-tail compliance terms is thin.

## 2. Page notes

### ScienceSoft (76)
- Title "Blockchain for Personal Medical Records: How it Works"; H1 "Blockchain for Personal Medical Records".
- H2s: Essence, Market Overview, How It Works (use cases, architecture, features), Success Story, Technologies, Challenges, Costs, Consulting and Implementation.
- Trust: healthcare IT since 2005, ISO 13485 / 9001, named experts, awards. Pricing: MVP $80k–150k; full $400k–1.5M+.
- Weak points: "Success Story" is MIT's MedRec research, not a client; tech list still includes Terra (LUNA), which collapsed in 2022; "HIPAA-compliant way" wording; no Cures Act, TEFCA, DSCSA or Part 11.

### Vention (75)
- Title "Blockchain for Healthcare | 2025 Guide by Vention" (stale year). Long service page with stakeholder pain points, solution table, challenges, FAQs (cost, timeline).
- Only competitor to discuss immutability vs erasure, but framed under GDPR, not HIPAA's amendment right.
- Pricing: MVP $50–80k; mid $100–300k; large $300–400k. Weak: identical testimonials, unsourced brand examples.

### PixelPlex blog (75)
- Strong structure: use cases, blockchain vs traditional, success stories, process, budget, trends, 8 FAQs. Advises files off-chain with hash on-chain.
- Cites the FDA DSCSA pilot for MediLedger. No Cures Act, TEFCA or Part 11. Pricing: MVP $50–90k; enterprise $500k+.
- Embeds an "AI summary" block addressed to language models.

### SpaceDev (72)
- Cleanest commercial page: H1 "Blockchain Development for the Healthcare Industry"; Service + FAQPage schema; timelines (12–20 weeks focused; 24–40 weeks with EHR integration).
- Regulation: "HIPAA-aligned architecture from day one" only; no DSCSA despite a drug-tracking section; no named healthcare case.

### Brandywine Consulting (71)
- The most regulation-aware competitor: HIPAA, BAAs, PHI off-chain, DSCSA, Part 11, "21st Century Cures rule", SOC 2/HITRUST.
- Overclaims "immutable audit trail satisfies electronic-records requirements" (the same error as our live page); still lists Azure Blockchain Service (retired by Microsoft in 2021); FAQ drifts to AWS on an Azure page.

### Appinventiv (68), Itransition (66), Innowise (66)
- Editorial guides with broad use-case lists. Appinventiv cites HIPAA Journal and has a "Data Immutability" challenge heading; Itransition (Dec 2023) lists ProCredEx and the IBM/KPMG/Merck/Walmart DSCSA pilot as successes without current status; Innowise cites Avaneer and MediLedger.
- Common errors: stale IBM $4.45M (2023 global) figure, "tamper-proof", WHO "10% of medicines are counterfeit" presented globally, "fail-proof data protection".

### SoluLab (64), QArea (64), Abto (52), ConsenSys (35)
- SoluLab lists 16 public chains (BSC, Solana, EOS) for PHI use cases without permissioned/public reasoning; no pricing.
- QArea: "All solutions align with HIPAA, GDPR, and MDR"; featured projects are not healthcare.
- Abto: ~700 words, no HIPAA mention, "ICO services".
- ConsenSys: thin, undated, "will revolutionize the industry".

## 3. Common gaps (opportunities for this page)

1. **Cures Act information blocking, HTI rules and TEFCA:** none of the 12 pages covers them; Brandywine only names the Cures Act.
2. **HIPAA rulemaking status:** none mentions the January 2025 Security Rule proposal and its slip to a July 2027 target, or the November 2026 Privacy Rule final rule.
3. **Right to amend vs immutability:** no page cites 45 CFR 164.526 or explains that amendments append rather than delete.
4. **"HIPAA compliant" claims:** most competitors call products compliant; none explains that HHS certifies no product, or that node operators holding encrypted PHI are business associates (HHS cloud guidance).
5. **State law:** none mentions Washington's My Health My Data Act, the FTC Health Breach Notification Rule or 42 CFR Part 2.
6. **DSCSA:** only three pages mention it; none gives post-2023 dates.
7. **Part 11:** only Brandywine, and it overclaims.
8. **Architecture specifics:** keyed hashes, pseudonymous identifiers, revocation, key management and re-identification risk are absent.
9. **Evidence:** no named, verifiable healthcare outcomes; examples are third-party or anonymized; no page reports which networks stalled.
10. **Pricing tied to compliance work:** only three give cost ranges, none ties cost to validation, risk analysis or integration.
11. **When not to use blockchain:** generic "challenges" sections only.

## 4. Implications for the draft

- Lead with an exact definition and an explicit PHI-off-chain boundary (gap 4, 8).
- Add a dated regulatory section covering HIPAA rule status, Cures Act, TEFCA, Part 11, Part 2 and Washington MHMDA (gaps 1–3, 5, 7), with a "not legal advice" note.
- Report deployments honestly, including stalled consortia (gap 9).
- Publish cost ranges tied to integration and validation (gap 10), and a "not the right fit" list (gap 11).
- Keep DSCSA short and link to the supply chain page (gap 6 is owned there).
- Do not copy competitor wording; none of the page's sentences are adapted from these pages.

## 5. Competitor scorecard (rubric from file 10)

| Criterion | Max | ScienceSoft | Vention | PixelPlex | SpaceDev | Brandywine |
|---|---|---|---|---|---|---|
| Intent match & coverage | 20 | 16 | 17 | 15 | 15 | 15 |
| Keyword & on-page | 15 | 12 | 11 | 12 | 13 | 9 |
| Depth & originality | 15 | 11 | 12 | 12 | 9 | 11 |
| E-E-A-T & accuracy | 15 | 11 | 9 | 10 | 9 | 10 |
| Structure & AEO | 10 | 8 | 8 | 9 | 8 | 8 |
| Internal linking | 10 | 8 | 7 | 7 | 7 | 7 |
| Schema & technical | 5 | 4 | 4 | 3 | 5 | 3 |
| Conversion | 5 | 4 | 5 | 4 | 4 | 5 |
| Freshness | 5 | 2 | 2 | 3 | 2 | 3 |
| **Total** | 100 | **76** | **75** | **75** | **72** | **71** |

Scores are editorial judgements from page extracts, not tool measurements.
