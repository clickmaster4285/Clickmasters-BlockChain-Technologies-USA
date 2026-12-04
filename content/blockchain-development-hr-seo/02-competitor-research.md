# 02 — Competitor Research

Page: `/industries/blockchain-development-hr` — "Blockchain Development for HR and Workforce"
Scope: employer and verifier side (employment and credential verification, background screening, portable work and skills records) and workforce payments (cross-border contractor payouts in stablecoins, payroll). Credential issuance by schools belongs to the education page.
Research date: 3 Dec 2026. Method: WebSearch (standard mode) for 7 required queries plus 10 supporting queries, then WebFetch on the pages analysed. US-only search results. No rank-tracking tool, so "position" means the order the search tool returned, not a verified Google rank.

---

## 1. SERP make-up

### Overall pattern
- **The HR queries are informational and old.** "blockchain for HR", "blockchain in human resources" and "blockchain development for HR" all return the same set: TechTarget, SHRM, ADP Spark (2018–2019), AIHR (c. 2018), PwC Switzerland, Mercer, Ogletree, Randstad and a few academic papers. Most of it was written in 2018–2020.
- **No blockchain development agency ranks for any HR query.** SoluLab, LeewayHertz, Appinventiv and similar agencies did not appear for any of the seven required queries. A targeted search for their HR pages found none. LeewayHertz's HR offering is AI (ZBrain), not blockchain. So nobody covers the commercial "build me an HR blockchain system" intent. That is the opening for this page, and also a warning: Google currently answers "blockchain development for HR" with explainers, so a pure sales page will struggle.
- **The payment queries are commercial, current and crowded.** "stablecoin payroll contractors" and "crypto payroll for international contractors" return 2024–2026 pages from payroll platforms (Deel, Remote, Rise, Bitwage, Gusto, Toku, TransFi, Pebl/Velocity Global), infrastructure vendors (Stripe, Chainlink, Polygon, Crossmint, Fireblocks, Tempo) and tax press (Thomson Reuters).
- **The verification queries are mixed.** You get SHRM articles (including SHRM Labs content that features the vendor TransCrypts), the WEF (2020), the EU's EBSI employment-credentials page, patents (USPTO, Justia, Google Patents), theses, and Velocity Network coverage from 2022–2023.

### Per query

| Query | What ranks (in returned order) | Intent | Notes |
|---|---|---|---|
| blockchain development for HR | ADP Spark 2019 and 2018; SHRM "Is HR Ready for Blockchain?" (2018, several regional copies); TechTarget "6 use cases"; SHRM recruiting article; AIHR; SHRM India "blockchain implementation toolkit"; PwC CH; Alchemy `/blockchain-for/human-resources` | Informational (no agency pages) | The Alchemy URL now loads a generic Guides hub (see dead URLs). |
| blockchain in human resources | ADP 2019; TechTarget (current and old `searchhrsoftware` URL); ADP 2018; SHRM 2018 (old `/hr-today/...aspx` URLs); arXiv 1812.03237 | Informational | Old SHRM `.aspx` URLs still indexed. |
| blockchain for HR | ADP; SHRM; TechTarget; IBM "blockchain-for-recruiting"; PwC; AIHR; Mercer (`securemercerdev` subdomain); Welcome to the Jungle; Workforce.com; Ogletree; ADP Canada; HRM Online; Cornerstone; Northumbria; Randstad; Emerald IJOA; Glassdoor NL | Informational | Ogletree (law firm) is the only legal voice. A Mercer *dev* subdomain is indexed. |
| blockchain background check verification | WEF 2020 (3 URL variants); Medium (Eagle Check); SHRM Labs "Beyond Gatekeepers" (3 regional copies); USPTO patents 11861031 and 12554875; SHRM recruiting article | Informational / problem-aware | The only case figures are the Saudi Aramco certificate pilot (via WEF) and an anonymised TransCrypts airline case (via SHRM Labs). Both are self-reported. |
| blockchain employment verification | SHRM (2 articles); Aalborg master's thesis; Computerworld (Velocity); EU EBSI "Employment credentials"; Springer 2025; Legal Dive (Velocity + SHRM); Univ. of Arkansas case study; TechTarget "Blockchain in HR remains in beta"; Justia/Google patents; Cornerstone; Open Access Government; Fast Company; Goodreads blog | Informational | EBSI is the only government source. Velocity coverage stops around 2023. |
| stablecoin payroll contractors | Stripe customer story (Remote); Thomson Reuters Tax; Chainlink; Yahoo Finance (Deel x2); Remote blog; The Paypers (Gusto + Zerohash); Tempo; PYMNTS; Crossmint docs; Mexico Business News; Finextra; Fireblocks; Deel blog x2; Spark (research + provider comparison); Remote crypto-payments; Polygon; Unleash (29 Jul 2026) | Commercial / investigational | Fresh (2025–2026). Platforms dominate. One provider comparison page (Spark). |
| crypto payroll for international contractors | Pebl/Velocity Global; Gusto support; Deel `/crypto` (4 URL variants); Remote (3 regional copies); Deel glossary; Bitwage blog; TransFi 2026 guide; Rise (2 posts); FitSmallBusiness; Transformify; Multiplier | Commercial / how-to | Deel holds several slots. "Velocity Global" has renamed to "Pebl" (a German page says so). |

### Dead, redirecting or degraded URLs found
- `https://alchemy.com/blockchain-for/human-resources` — indexed as "Blockchain for Human Resources" but now serves a generic "Guides" hub (RPC providers, Hyperliquid, agents). No HR content.
- `https://ibm.com/think/topics/blockchain-for-recruiting` — indexed as "HR recruiters are putting blockchain to work" but now serves IBM's generic "What Is Blockchain?" article. No recruiting content.
- `https://www.weforum.org/stories/2020/11/how-blockchain-could-transform-background-checks/` — HTTP 403 to automated fetch. It also has two other URL variants (`/agenda/2020/11/...` and `/stories/emerging-technologies/...`).
- `https://www.velocitynetwork.foundation/` — loads, but the footer says "Copyright 2023" and there is no dated news from 2024–2026. This is a staleness signal, not a dead site.
- `https://securemercerdev.mercer.com/our-thinking/blockchain-for-human-resources.html` — a Mercer development subdomain that is indexed.
- `https://searchhrsoftware.techtarget.com/tip/Blockchain-HR-technology-5-use-cases-impacting-human-resources` — older "5 use cases" URL. The current version is the "6 use cases" URL under `/enterprise-software/`.
- `https://www.shrm.org/in/topics-tools/news/blogs/...` (SHRM India blogs) — the search tool reported "Lorem ipsum" placeholder text on at least one, and the 2018 SHRM HR Magazine page fetch also showed placeholder text. Treat these as degraded.
- `https://www.velocityglobal.com/resources/blog/how-to-pay-employees-in-crypto` — the brand is now Pebl (`https://hellopebl.com/de/resources/blog/how-to-pay-employees-in-crypto/`).

---

## 2. Pages analysed

Word counts are estimates from the fetch tool, not exact counts.

### 2.1 TechTarget — "Blockchain HR technology: 6 use cases impacting human resources"
- **URL:** https://www.techtarget.com/enterprise-software/tip/Blockchain-HR-technology-6-use-cases-impacting-human-resources
- **Type:** Trade-media explainer (informational). It ranks for all three HR head terms.
- **Length:** about 1,600 words. Published 13 Jan 2026 (byline: Eric St-Jean, Pam Baker). This refreshes an older "5 use cases" piece.
- **Outline:** There are no H2s. H3s: Top use cases for blockchain in HR → Challenges for blockchain adoption in HR → The bottom line on blockchain in HR. The six use cases are bold list items, not headings.
- **Notable claims:** APQC is cited for the top adoption drivers (transparency, speed, automation), but there are no numbers. It says "few HR leaders" use blockchain (attributed to APQC's Elissa Tucker, not quantified). GDPR retention conflicts with immutable storage. Cost is described only in general terms. No unsourced statistics, because there are no statistics at all.
- **FAQs:** None.
- **Strengths:** Freshest HR-wide explainer that ranks. Balanced: it covers risks, the GDPR deletion problem and cost of ownership. Strong internal linking (about 15 contextual links).
- **Weaknesses:** No FCRA, payroll law, IRS or standards (W3C VC, Velocity, LER-RS). No architecture (off-chain data with on-chain hashes or revocation). No numbers or examples. No H2 structure. No commercial path.

### 2.2 AIHR — "Blockchain in HR: Challenges, Applications and the Future of Work"
- **URL:** https://www.aihr.com/blog/blockchain-hr-challenges-applications-future-of-work/
- **Type:** HR-education blog (informational). It has an implied course-sales funnel.
- **Length:** about 1,300–1,500 words. No visible date. Images suggest April 2018. Author: Neelie Verlinden.
- **Outline (H2):** What is blockchain? → What challenges do we have in the workplace…? → How blockchain technology can help HR → The future of work → In summary → Learn more.
- **Notable claims (flagged):** "Employers pay 15–30% of contract cost to intermediaries" (**unsourced**). "More than half of candidates lie on their CVs" (**unsourced**). Blockchain-at-work startups grew from "10–15" to "over 52" (**unsourced, anecdotal**). UK late payments threaten 20% of SMEs (sourced to The Independent).
- **Examples:** Etch, R_Block/Zinc, TiiQu, Vault, Gigachain, Path. Most of these 2018 startups appear to be defunct or quiet. Their status was not verified, which is itself a staleness risk.
- **FAQs:** None.
- **Strengths:** Frames the HR problems before the technology. Names concrete (if dated) products.
- **Weaknesses:** About 8 years old. Unsourced headline stats. No compliance, standards, cost or payroll-law content. CTAs push AIHR courses.

### 2.3 SHRM HR Magazine — "Is HR Ready for Blockchain?"
- **URL:** https://shrm.org/topics-tools/news/hr-magazine/hr-ready-blockchain (also `/mena/`, `/in/`, and legacy `/hr-today/news/hr-magazine/0318/pages/is-hr-ready-for-blockchain.aspx`)
- **Type:** Authoritative trade association, news feature.
- **Length:** about 900 words. Published 23 Feb 2018. Author: Dave Zielinski.
- **Outline:** A Growing Chain → Better Data Integrity → Payroll and Other Applications.
- **Notable claims:** "Over 40 top financial institutions are adopting blockchain" (**unsourced**). Microsoft and IBM "huge" investments (**unsourced**). Indeed search-term growth >1,000% (sourced to Indeed). Bitwage 25 currencies / 48-hour payouts (vendor claim, 2018).
- **FAQs:** None.
- **Strengths:** SHRM brand authority. Named expert quotes (Deloitte, Sierra-Cedar). Covers recruiting and payroll together, which matches our scope.
- **Weaknesses:** Nearly 9 years old. No regulation at all. The rendered page shows placeholder text and a paywall. It is cited mostly by inertia.

### 2.4 SHRM Labs — "Beyond Gatekeepers: How Blockchain Transfers Data Ownership Back to Employees"
- **URL:** https://www.shrm.org/labs/resources/beyond-gatekeepers--how-blockchain-transfers-data-ownership-back-to-employees
- **Type:** Authoritative domain, but vendor-featured content (TransCrypts, a SHRM Labs portfolio-style feature). It ranks for "blockchain background check verification" and "blockchain employment verification".
- **Length:** about 1,100–1,250 words. Undated (© 2026 footer). No byline.
- **Outline (H2):** The Shift to Employee Sovereignty → The HR Perspective: Eliminating Costly Verification Bottlenecks → The Bigger Picture: A New Model for Employee Data Ownership → The Future of Employment Verification Is Employee-Owned.
- **Notable claims:** $50–$100 per third-party verification request (sourced: Risk Assessment Group). $2,800 average cost of a complete background check (sourced to a vendor whitepaper; the figure looks high and should be treated with caution). "More than 4,500 FCRA lawsuits annually" (**unsourced**). Airline case went from 270 staff hours to 1 hour per month (**unsourced, anonymised vendor case**). 98.93% fraud-detection accuracy (single academic study, IJRPR).
- **FAQs:** None.
- **Strengths:** The only ranking page that talks in employer verification cost terms and mentions FCRA. It has a concrete before/after case.
- **Weaknesses:** Undisclosed vendor promotion on a neutral-looking domain. No Velocity, LER-RS or W3C VC. Does not explain that an on-chain hash proves integrity, not truth. FCRA reference is a lawsuit count, not how the rules apply.

### 2.5 Deel — "Your Team Can Get Paid Their Way—Fiat, Stablecoins, or Both" (stablecoin salary payouts)
- **URL:** https://www.deel.com/blog/introducing-stablecoin-salary-payouts/
- **Type:** Vendor product announcement (commercial). Deel also holds `/industries/crypto/` and `/glossary/crypto-payroll` in the crypto-payroll SERP.
- **Length:** about 800 words. Last updated 9 Jun 2026. Author: Valeriya Yordanova.
- **Outline (H2):** Stand out on compensation… → Run fiat and stablecoin pay on one platform → Available now across the US and the Eurozone → Ready to offer stablecoin salary payouts…? → Related resources.
- **Notable claims (all unsourced company claims):** 10,000 contractors in 100 countries already receive stablecoin payouts. Live in 25 countries at launch for EOR/global payroll employees. $10 per participating employee per month. Lists Switzerland under "Eurozone" (an error). Says employers face "no new compliance obligations".
- **FAQs:** None.
- **Strengths:** Very clear offer, price and availability. Strong disclaimers (DLUSD is not a bank deposit, not FDIC/FSCS insured). Fresh.
- **Weaknesses:** Thin. Does not address wage-payment law, withholding mechanics, KYC/sanctions or classification. "No new compliance obligations" is a marketing simplification.

### 2.6 Deel — "Why Stablecoins Are Replacing the SWIFT Wire" (best commercial competitor)
- **URL:** https://www.deel.com/blog/stablecoin-pay-as-a-contractor/
- **Type:** Vendor thought-leadership plus product (commercial-informational).
- **Length:** about 1,600 words. Last updated 18 Jul 2026. Author: Owen Yin.
- **Outline (H2):** Key takeaways → The hidden tax in the wire → Stablecoins leverage the best features of cryptocurrency: fast transactions → From protocol to product: how Deel, Stripe, and Bridge built DLUSD → Why enterprise-grade compliance is the real innovation → What's next for stablecoin pay? → FAQs.
- **Notable claims:** 6.36% global average remittance cost (sourced: World Bank). 85% of Argentine contractors asked for USD payouts in 2025 (sourced: Stripe newsroom). Wire fee breakdown ($25–50 sending, etc.), 3–5 day settlement, and "peso lost 20–40%" (**unsourced**). The 8% and 15% cost figures use different bases that the article does not explain.
- **FAQs (5):** Is stablecoin pay the same as crypto? · What does a SWIFT wire cost a contractor? · What is DLUSD? · Is Deel stablecoin pay different from using an exchange? · Do contractors still owe tax on stablecoin income?
- **Strengths:** Key-takeaways block and FAQ (good for AEO). Explains the cost problem from the contractor's side with some sourced numbers. Explains the stack (Stripe/Bridge). Has a tax FAQ. Fresh.
- **Weaknesses:** No sanctions/OFAC. No wage-payment law. Classification appears only in a sidebar. No KYC detail. Only covers payments, nothing on verification.

### 2.7 Rise — "How to Pay International Contractors in Crypto"
- **URL:** https://www.riseworks.io/blog/how-to-pay-international-contractors-in-crypto
- **Type:** Vendor how-to (commercial).
- **Length:** about 1,400–1,500 words. Dates conflict (visible 3 Feb 2026; metadata 3 Dec 2026). No author.
- **Outline:** Why Pay International Contractors in Crypto? → Common Challenges (and How Rise Solves Them) → How to Pay… with Rise (H3 Steps 1–5) → Why Companies Choose Rise (H3 Pricing) → Best Practices (H3 1–5: stablecoins, withdrawal flexibility, stay compliant locally, automate, transparency) → The Future of Payroll… → Conclusion → FAQs (5).
- **Notable claims (unsourced):** 190+ countries. Payments "settle in minutes". Pricing $50/contractor/month or 3% of volume. "No hidden fees" with no fee schedule.
- **FAQs (5):** compliance across countries · fiat option · supported stablecoins · recurring/milestone payments · pricing.
- **Strengths:** Clean how-to steps (HowTo-schema shaped). Pricing is stated. FAQ. Matches the query wording exactly.
- **Weaknesses:** No W-8BEN/1099, OFAC or misclassification. No author or E-E-A-T. Date inconsistency. Typos. Generic best practices.

### 2.8 Bitwage — "How Blockchain Technology Simplifies Cross-Border Contractor Payments"
- **URL:** https://bitwage.com/en-us/blog/how-blockchain-technology-simplifies-crossborder-contractor-payments
- **Type:** Vendor long-form blog (commercial-informational).
- **Length:** about 1,500 words. 15 Sep 2025. "Team Bitwage".
- **Outline (H2):** Accelerated Settlement Speeds… → Slashing Transaction Costs… → Built-In Transparency and Compliance via Smart Contracts… → How Blockchain Automates Payment Record-Keeping for Tax Reporting… → Streamlining Payments Across Multiple Foreign Countries… → Reducing Currency Exchange Complexity with Stablecoins… → Product Spotlight. Each section ends with "Key Takeaways".
- **Notable claims:** Many sourced figures: Upwork freelancer count, Wise wire timing and FX margins, World Bank 6.62% remittance cost, SWIFT 43% within an hour, Visa USDC pilot on Solana, PYMNTS "up to 80%" cost cut. **Unsourced:** stablecoin fees "below 1%", "up to 99% fee savings", "100 wires to one transfer" cases. The 17.7% CAGR is attributed to an Upwork release that does not appear to support it.
- **FAQs:** None.
- **Strengths:** Best-sourced vendor page. Mentions W-8BEN, OECD CARF (2027) and multisig approvals. Practical record-keeping angle.
- **Weaknesses:** Keyword-stuffed H2s ("Foreign Independent Contractors" repeated). No sanctions. No classification analysis. Treats smart contracts as compliance without explaining limits.

### 2.9 Thomson Reuters Tax & Accounting — "Stablecoin Payroll Gains Momentum, but IRS Rules Pose Compliance Challenges"
- **URL:** https://tax.thomsonreuters.com/news/stablecoin-payroll-gains-momentum-but-irs-rules-pose-compliance-challenges/
- **Type:** Authoritative tax news (Checkpoint). Ranks for "stablecoin payroll contractors".
- **Length:** about 1,000 words. 14 Aug 2025. Christopher Wood, CPP.
- **Outline:** IRS Position: Digital Assets Are Property → Valuation: When a Dollar Isn't a Dollar → Reporting Obligations: W-2s, 1099s, and More → Smart Contracts and Wallets: Efficiency or Exposure? → Internal Controls: Preparing for Audits → Legal Liability and Employee Disclaimers → Looking Ahead.
- **Notable claims:** Pantera Capital 2024 survey: crypto-salary share rose from 3% to 9.6%, USDC is 63% of crypto payrolls, stablecoins are over 90% of payouts (sourced to a vendor survey, so self-selected sample). Digital-asset wages go on W-2 with withholding. Contractor 1099-NEC threshold moves from $600 to $2,000 from 2026 under P.L. 119-21 (verify against IRS guidance before use). Fair market value at transfer. Analyst expects (but does not confirm) a $1-peg election for stablecoins.
- **FAQs:** None.
- **Strengths:** The only ranking page with accurate, specific US tax mechanics (W-2, withholding, valuation, 1099 threshold change) and internal-controls advice. Named credentialed author.
- **Weaknesses:** Does not cite Notice 2014-21 by number. No FLSA or state wage-payment law. No GENIUS Act. Payroll-only. No conversion path.

### Not analysed but noted
- **EU EBSI "Employment credentials"** — https://ec.europa.eu/digital-building-blocks/sites/display/EBSI/Employment+credentials — a government use-case page for verifying work certificates. Useful as a citation for EU employers.
- **Velocity Network** — https://www.velocitynetwork.foundation/ and docs at https://velocity-network.gitbook.io/velocity-network. Founding members announced with Korn Ferry, SAP and Upwork (https://www.ledgerinsights.com/credentialing-blockchain-hr-velocity-sap-upwork/). A third-party (Aetsoft) page claims about 15 node operators including HireRight, Korn Ferry, Randstad and UKG as of July 2026 (https://aetsoft.net/portfolio/verifiable-credentials-network/). This is **unverified**. No 2024–2026 news found on the Foundation's own site.
- **HR Open Standards / 1EdTech LER-RS** — first release announced 23 Jan 2024; combines Open Badges 3.0 and CLR 2.0 with the HR Open Resume/CV standard (https://1edtech.org/1edtech-article/1edtech-and-hr-open-improve-learning-to-employment-with-updated-standard/410921). IEEE 1484.2-2024 LER Ecosystem standard approved 20 May 2024 (https://sagroups.ieee.org/1484-2).
- **Infor HR Talent docs** — "Verifiable credentials" in a 2026.x product manual (https://docs.infor.com/ghrtm/2026.x/en-us/ghrtmolh/ghrtmtacqug/sgu1719891356659.html). This shows a mainstream HCM supporting VCs, which is a good proof point for "integrate, don't replace".
- **Remote + Stripe** — https://remote.com/blog/product/remote-teams-with-stripe-to-introduce-easy-compliant-stablecoin-payouts-for — 17 Dec 2024. USDC on Base, 69 countries, US customers first. About 250 words.
- **Gusto + Zerohash pilot** — https://thepaypers.com/crypto-web3-and-cbdc/news/gusto-and-zerohash-to-bring-stablecoin-payroll-to-global-contractors and Gusto help article https://support.gusto.com/payroll/processing-payrolls/paying-contractors/2067802121/Pay-your-international-contractors.htm (USDC to eligible international contractors).

---

## 3. Gap summary

No ranking page covers more than two of these. Most cover none. Each gap is a chance for us to add depth and E-E-A-T. Every legal point needs a primary-source citation and a "not legal advice" framing.

| Gap | Who covers it today | What our page should say (verify each before publishing) |
|---|---|---|
| **FCRA and background-check rules** | SHRM Labs mentions FCRA lawsuits only | If a verification service assembles or evaluates information on people for employment decisions, it may be a consumer reporting agency. Then disclosure/authorisation, pre-adverse and adverse action notices, accuracy and dispute duties apply (FCRA 15 U.S.C. §1681b, §1681e; FTC/CFPB guidance). An employee-held credential shared directly does not remove FCRA duties if a screening vendor sits in the flow. The CFPB's Circular 2024-06 on background dossiers was **withdrawn 12 May 2025** (https://www.consumerfinance.gov/compliance/guidance/withdrawn-guidance/), but the statute is unchanged. |
| **EEOC / ban-the-box / fair-chance laws** | None | Criminal-history verification must follow EEOC 2012 arrest/conviction guidance and state/local fair-chance laws (timing of the check, individualised assessment). Immutable records of criminal history are a design anti-pattern. Do not put them on chain. |
| **Form I-9 / E-Verify** | None | A blockchain credential does not replace Form I-9 document examination or E-Verify. DHS alternative remote document examination is limited to E-Verify employers in good standing (Aug 2023 rule). Position VCs as a pre-hire convenience, not I-9 compliance. |
| **Worker classification** | Vendors mention misclassification risk without detail | DOL 2024 rule (29 CFR part 795) is still on the books, but WHD stopped enforcing it in May 2025 (FAB 2025-1). DOL proposed on 26 Feb 2026 to rescind it and return to a 2021-style framework (https://www.dol.gov/newsroom/releases/WHD/whd20260226). **Final rule status as of Dec 2026 not confirmed.** Paying in stablecoins does not change classification. Foreign-law tests also apply. |
| **IRS treatment of crypto wages** | Thomson Reuters (partially); Deel FAQ (one line) | IRS Notice 2014-21 (virtual currency is property; wages paid in it are W-2 wages subject to withholding and FICA; contractor payments are self-employment income reportable on 1099). Later modified by Notice 2023-34. FMV in USD at time of payment. Non-US contractors: W-8BEN, generally no 1099. 1099-NEC threshold change from 2026 should be verified on irs.gov. |
| **State wage-payment laws (US dollars)** | None of the ranking pages | Several states require wages in "lawful money of the United States" or US currency (e.g., Illinois, Maryland, Pennsylvania), and FLSA minimum wage/overtime must be paid "in cash or negotiable instrument payable at par" (29 CFR 531.27). Practical pattern: pay base wages in fiat and offer stablecoin as an employee-elected conversion or bonus. Sources: https://www.mofo.com/resources/insights/220407-paying-employees-cryptocurrency-lawful, https://www.proskauer.com/blog/can-we-pay-our-employees-in-cryptocurrency-a-2022-update |
| **GENIUS Act** | Deel regulatory blog only (not in top results for our queries) | Signed 18 Jul 2025. Regulates payment-stablecoin *issuers* (reserves, licensing). It does not create employer payroll rules and does not change IRS property treatment. Implementing regulations are still being written. Relevant mainly for choosing which stablecoin to pay in. |
| **OFAC sanctions screening for payouts** | None | Wallet and payee screening against the SDN list (OFAC publishes digital-currency addresses). OFAC's Oct 2021 sanctions compliance guidance for the virtual currency industry. Geo-blocking comprehensively sanctioned jurisdictions. A US employer paying contractors is liable regardless of the rail. |
| **KYC / AML for payout rails** | Rise, Bitwage (one-liners) | Who holds the MSB/money-transmitter licence (the payroll platform or the off-ramp partner). Travel Rule applies to VASPs, not to self-hosted wallets in the same way. |
| **Velocity Network status** | None (coverage stops ~2023) | Launched mainnet Jan 2022 (per third-party). Foundation site shows no news after 2023. Treat as live but low-visibility. Do not claim scale numbers (the "1M+ users" figure comes from an undated deck). |
| **HR Open LER-RS / standards** | None of the ranking HR pages | LER-RS (2024) + W3C Verifiable Credentials 2.0 + Open Badges 3.0 + IEEE 1484.2-2024. For the employer side, verifiers should consume these formats rather than build a proprietary chain. Hand issuance (diplomas, transcripts) to the education page. |
| **EU angle** | EBSI page only | EBSI employment credentials. EUDI Wallet under eIDAS 2 (wallets due by end of 2026). GDPR right to erasure means personal data goes off chain, only hashes or revocation status go on chain. |
| **Integrity vs truth** | Search-result commentary only, not on a ranking page | A hash proves a record has not changed since issuance. It does not prove the issuer was honest. Issuer trust registries matter more than the chain. |
| **Costs** | None (SHRM Labs gives verification costs, not build costs) | Give honest build-cost ranges *only* if we have our own project data. Otherwise give cost drivers (HRIS/ATS integrations, wallet UX, issuer onboarding, KYC/off-ramp fees, audits). |
| **When not to use blockchain** | TechTarget (partially) | A single employer with one HRIS: no. Domestic W-2 payroll: no. Criminal records: never on chain. Use blockchain only where several parties who do not trust each other must verify, or where cross-border payouts are expensive or slow. |
| **Integration with HCM/ATS** | TechTarget mentions back-end integration in passing | Workday/SAP SuccessFactors/UKG/Infor connectors. Infor already documents VC support. ATS webhook flow for verification. |

---

## 4. Competitor scores

Rubric (/100): Intent & topical coverage 20 · Keyword & on-page 15 · Depth/originality 15 · E-E-A-T & accuracy 15 · Structure/AEO 10 · Internal linking 10 · Structured data & technical 5 · Conversion 5 · Freshness 5.
"Intent" is judged against *our* page's intent (HR-wide: verification + workforce payments + build services). Payroll-only pages lose points for that reason. Structured data was not inspected in source HTML for most pages. Scores of 3/5 mean "assumed standard Article markup, not verified".

| Page | Intent 20 | KW 15 | Depth 15 | E-E-A-T 15 | Struct/AEO 10 | IL 10 | SD/Tech 5 | Conv 5 | Fresh 5 | **Total** | Justification |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Deel — Stablecoins vs SWIFT | 11 | 10 | 10 | 10 | 8 | 7 | 4 | 5 | 5 | **70** | Best commercial page: key takeaways, 5 FAQs, some World Bank/Stripe sourcing, fresh. But payments-only, with no sanctions or wage-law content. |
| TechTarget — 6 use cases | 13 | 11 | 9 | 10 | 5 | 8 | 3 | 1 | 5 | **65** | Broadest HR coverage, Jan 2026, balanced risks. No H2s, no regulation beyond GDPR, no numbers, no conversion. |
| Rise — Pay contractors in crypto | 12 | 11 | 7 | 6 | 8 | 6 | 4 | 5 | 4 | **63** | Exact-match how-to, steps, pricing, FAQ. Thin compliance, no author, conflicting dates. |
| Thomson Reuters — Stablecoin payroll & IRS | 9 | 9 | 11 | 14 | 6 | 5 | 3 | 2 | 3 | **62** | Most accurate tax content, credentialed author. Narrow, no wage-law or FLSA content, no conversion. |
| Bitwage — Blockchain simplifies contractor payments | 11 | 10 | 8 | 9 | 6 | 5 | 3 | 4 | 3 | **59** | Most sourced statistics among vendors, W-8BEN/CARF. Stuffed H2s, unsourced savings claims, no FAQ. |
| SHRM Labs — Beyond Gatekeepers | 11 | 9 | 9 | 8 | 5 | 5 | 3 | 2 | 3 | **55** | Only verification-cost framing plus FCRA mention. Undisclosed vendor feature, unsourced lawsuit stat, undated. |
| Deel — Stablecoin salary payouts | 8 | 8 | 5 | 8 | 5 | 6 | 3 | 5 | 5 | **53** | Clear offer and price, good disclaimers. Thin, "no new compliance obligations" oversimplifies. |
| AIHR — Blockchain in HR | 10 | 8 | 7 | 6 | 5 | 6 | 3 | 3 | 1 | **49** | Problem-first framing, named startups. About 8 years old, unsourced headline stats. |
| SHRM — Is HR Ready for Blockchain? | 9 | 8 | 5 | 9 | 4 | 5 | 3 | 2 | 0 | **45** | Domain authority and expert quotes. 2018, no regulation, degraded rendering. |

**Best commercial competitor: Deel, "Why Stablecoins Are Replacing the SWIFT Wire" — 70/100** (https://www.deel.com/blog/stablecoin-pay-as-a-contractor/). Best HR-wide informational competitor: TechTarget (65/100). No blockchain development agency competes on these SERPs. A page that combines TechTarget's breadth, Deel's AEO structure, Thomson Reuters-level legal accuracy and the compliance gaps above should be able to score above 80.

---

## Research limitations
- No search-volume, keyword-difficulty or rank-tracking data. Order is as returned by a US-only search tool, not verified Google positions. No personalisation or localisation checks (UK, India and EU SERPs may differ, especially since SHRM's `/in/` and `/mena/` copies appear).
- Standard search mode only. Extended mode was not used.
- WEF page returned HTTP 403. Its content is known only from search snippets (Saudi Aramco pilot, >90% faster certificate verification, self-reported).
- Word counts, and most structured-data judgements, are estimates from a summarising fetch tool. Raw HTML/JSON-LD was not inspected.
- Velocity Network's 2024–2026 status could not be confirmed from primary sources. The node-operator list (HireRight, Korn Ferry, Randstad, UKG) comes from a third-party page only.
- DOL independent-contractor final rule status after March 2026 was not confirmed. The P.L. 119-21 1099 threshold change was seen only in Thomson Reuters. Check irs.gov before publishing.
- Legal points in §3 are research leads for the fact-check step (06), not verified legal conclusions.
- Several vendor statistics (Deel 10,000 contractors / $250M payouts, Toku $1B+, Remote 69 countries, Rise 190+ countries) are self-reported and should not be repeated as facts without attribution.
