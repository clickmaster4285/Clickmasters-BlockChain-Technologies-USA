# 03 — Keyword Research

Page: Blockchain Development for Government (`/industries/blockchain-development-government`)
Research date: 3 December 2026.

**Data note:** No search volume, keyword difficulty, CPC or click data was available for this research. Nothing below is a volume or difficulty figure, and none should be added later without a real tool export (e.g., Google Search Console, Keyword Planner, Ahrefs or Semrush). Priority is judged only from SERP make-up (see `02-competitor-research.md`), how well a query matches buyer intent, and whether the page can credibly answer it.

---

## 1. Primary keyword

**Recommendation: `blockchain development for government`**

Reasons from the SERP:
- It matches the page's URL slug, the site's industry-page pattern ("blockchain development for <industry>") and the existing H1 convention. That keeps the site consistent.
- The SERP for this exact phrase (https://www.ibm.com/blockchain/industries/government, McKinsey, Deloitte, Brookings, arXiv, SAIS) has **no live vendor service page**. IBM's government URL now redirects to a generic explainer (https://www.ibm.com/think/topics/blockchain). So the commercial slot is weakly held, while the informational results set a high bar for accuracy.
- The one vendor page competing on near-exact wording (NetSet, https://www.netsetsoftware.com/services/blockchain-in-government-sector.php) scored 54/100, with weak evidence.
- The broader head terms "blockchain in government" and "government blockchain solutions" are owned by Deloitte, Brookings, Built In, McKinsey and Chainlink. These are informational. Use them as secondary terms rather than the primary, so the page doesn't drift into explainer intent.

**Primary placement:** title tag, H1, first 100 words, URL (already present), meta description, and one H2 ("How we approach blockchain development for government agencies" or similar).

---

## 2. Secondary keywords (10)

| # | Keyword | Intent | Where to use | SERP note |
|---|---|---|---|---|
| 1 | blockchain in government | Informational / commercial | Intro, "Where blockchain fits" H2 | Deloitte, Brookings, Built In own it; win on accuracy and US specifics |
| 2 | government blockchain solutions | Commercial | Services H2 | IBM, Microsoft, Chainlink; IBM page retired |
| 3 | public sector blockchain development | Commercial | Intro / about-us block | OECD, JRC, NetSet, directories |
| 4 | blockchain land registry / land records blockchain | Informational / solution | Land and title records H3 | Academic and sceptical; Georgia, Sweden, Cook County |
| 5 | blockchain government procurement | Informational / solution | Procurement records H3 | Academic, 2018–2020; nobody owns it |
| 6 | verifiable credentials for government | Solution | Credentials H3 | Academic and patents; DHS SVIP is primary evidence |
| 7 | mobile driver's license (mDL) issuance / verification | Solution | Credentials H3, FAQ | Not in the tested SERPs; ISO 18013-5/-7 and TSA are the authorities |
| 8 | public records integrity / tamper-evident government records | Solution | Records integrity H3 | Low competition in this set |
| 9 | benefits payment fraud blockchain / benefits payment integrity | Solution | Benefits H3 | Anchor with GAO improper-payments facts, not claims |
| 10 | election audit records blockchain | Solution (careful) | Election H3 | Must make clear: audit and chain-of-custody records only, not vote casting |
| 11 | blockchain development company for government | Commercial investigation | CTA block, about-us | Directories (AppsInsight, GoodFirms) |

---

## 3. Long-tail keywords (22)

Grouped by section of the page. All are judged from SERP gaps and buyer language, not from volume data.

**Fit and decision**
1. when should a government agency use blockchain
2. blockchain vs database for government records
3. does my agency need a blockchain (NIST IR 8202 questionnaire angle)
4. GAO blockchain report findings for agencies
5. permissioned blockchain for government agencies

**Compliance and procurement**
6. FedRAMP blockchain node / FedRAMP authorized blockchain service
7. GovRAMP (StateRAMP) blockchain vendor
8. CJIS compliant blockchain records
9. how agencies procure blockchain development (FAR, GSA schedule, OTA)
10. blockchain pilot for state government

**Land and title**
11. county recorder blockchain land records pilot
12. Cook County blockchain land records pilot results
13. hash anchoring property deeds on blockchain

**Benefits and payments**
14. blockchain for benefits payment integrity
15. reducing improper payments with shared ledger (frame carefully)

**Credentials**
16. ISO 18013-5 mDL issuer development
17. ISO 18013-7 online mDL verification
18. TSA accepted mobile driver's license technology
19. W3C verifiable credentials for government permits and licences
20. DHS SVIP verifiable credentials

**Elections and records**
21. blockchain election audit trail paper ballots
22. what happened to blockchain voting in West Virginia (Voatz)

**State law**
23. Arizona Vermont Wyoming blockchain records laws

---

## 4. Buyer question set (for FAQ and AEO blocks)

Questions written in the way agency CIOs, programme managers and integrators would ask them. Each should be answered in 40–80 words with a cited source.

1. When does blockchain make sense for a government agency, and when is a normal database better? (GAO-22-104625, NIST IR 8202)
2. Does a blockchain service we use need FedRAMP or GovRAMP authorisation?
3. Can personal data be stored on a government blockchain, and how do we correct or delete records? (PII off-chain, hash anchoring)
4. Can blockchain be used for voting? (No for casting votes: VVSG 2.0 bans internet connection, and the Voatz/MIT 2020 findings. Audit-trail use only.)
5. What did land-registry pilots like Cook County, Sweden and Georgia actually show?
6. Are mobile driver's licences built on blockchain? (No: ISO 18013-5/-7 uses PKI. Explain where a ledger could add a trust registry.)
7. Which standards should a government credential system follow? (ISO 18013-5/-7, W3C VC 2.0, DIDs, AAMVA guidance; verify the AAMVA source before citing)
8. Can blockchain reduce improper payments or benefits fraud? (It can help with cross-agency data sharing and audit; it cannot fix eligibility errors. GAO figures.)
9. Are blockchain records legally valid as evidence? (Vermont 12 V.S.A. § 1913, Arizona A.R.S. § 44-7061)
10. How do agencies buy blockchain development: GSA schedule, OTA, SBIR or state cooperative contracts?
11. Public or permissioned ledger: which is right for an agency?
12. How long does a government blockchain pilot take, and what does it cost? (Give scoped ranges as your own estimates, labelled as such.)
13. Will it integrate with our existing case management, ERP or recorder system?
14. What about Section 508 accessibility and residents without smartphones? (GAO's access-exclusion point)
15. What happens to records if the vendor or network goes away? (exit plan, data portability)

---

## 5. Keywords not targeted

These are out of scope, and including them would dilute intent or attract the wrong audience:

| Keyword / theme | Why excluded |
|---|---|
| crypto regulation news, SEC crypto rules, stablecoin legislation (e.g., GENIUS Act coverage) | News intent; regulatory commentary, not agency solution buying |
| CBDC policy, digital dollar, "Fed digital currency" | Monetary policy; separate and politically charged topic outside agency development work |
| "government crypto", government bitcoin reserve, seized crypto auctions | Treasury and asset-holding intent, not records or credentials development |
| crypto tax / IRS crypto reporting (Form 1099-DA) | Taxpayer compliance intent |
| blockchain voting app / online voting with blockchain | The page should not promote vote casting on blockchain. Cover only as a cautionary FAQ (VVSG 2.0, Voatz) |
| government NFTs, tokenised land sales to the public | Speculative consumer intent; no credible agency demand |
| smart city blockchain, Dubai / Zug smart city | Mostly non-US and dated; mention at most in passing |
| blockchain defense / military logistics | Separate defence vertical with its own compliance (CMMC, ITAR); better served by its own page |
| healthcare records blockchain | Covered by the site's healthcare industry page; link there instead |
| "blockchain jobs government", "blockchain courses for government employees" | Job and education intent |

---

## 6. Notes for the writer

- Use "verifiable credentials" and "mobile driver's licence / mDL" exactly as agencies do. Never claim mDLs run on blockchain.
- Frame election content as "election audit and chain-of-custody records", never "blockchain voting".
- Every statistic must cite GAO, TSA, ISO, EAC or another primary source (URLs in `02-competitor-research.md`, section 3). Avoid market-size figures; the competing ones are unsourced.
- The exact phrase "blockchain development for government" should appear naturally about 3–5 times. Rely on the secondary and long-tail terms above for semantic coverage.
