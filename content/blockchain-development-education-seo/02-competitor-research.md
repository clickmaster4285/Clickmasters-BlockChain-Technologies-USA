# 02 — Competitor Research

Research date: 3 Dec 2026. Tools: WebSearch (standard mode only; results were enough to work from, so extended mode was not used) and WebFetch. The search tool returns a de-duplicated result list, not a true Google SERP. Rank positions, People Also Ask boxes and ads were **not visible**, so the "SERP make-up" below describes the kinds of result each query returned, not exact rankings.

---

## 1. SERP make-up

### Q1 "blockchain development for education"
- **Mix:** mostly academic papers and policy, with **no vendor page in the returned set** for this exact phrase.
- Academic: arXiv systematic mapping study (https://arxiv.org/pdf/2006.14528), "Blockchain and its Potential in Education" (https://arxiv.org/pdf/1903.09300), Park 2021 (https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8630989/), "Blockchain-Based Trusted Achievement Record System Design" (https://arxiv.org/pdf/2007.02161).
- Policy: OECD Digital Education Outlook 2021, Smolenski chapter. Three URL variants appear (https://www.oecd.org/en/publications/oecd-digital-education-outlook-2021_589b283f-en/full-report/component-14.html and the `/2021/06/..._0f1487d9/` variant). **Both return 403 to automated fetch.**
- Open University OpenLearn course page in two URL variants: https://www.open.edu/openlearn/science-maths-technology/computing-ict/blockchain-education and https://www.open.edu/openlearn/digital-computing/blockchain-education. This one has learn-blockchain intent.
- IBM/Blockchain Research Institute whitepaper PDF (https://ibm.com/downloads/cas/93DDVAKE).
- **Takeaway:** the exact-match commercial phrase has weak vendor competition in this index. Informational and authority content fills the results.

### Q2 "blockchain in education"
- **Mix:** explainers and listicles, academic, policy, news.
- Explainers: Maryville University blog (https://online.maryville.edu/blog/blockchain-in-education/), Built In (https://builtin.com/blockchain/blockchain-in-education and https://builtin.com/blockchain/blockchain-education), Tec de Monterrey Observatory (https://observatory.tec.mx/?p=1118).
- Policy and NGO: OECD, UNESCO PDF, WEF story (https://www.weforum.org/stories/2021/01/higher-education-blockchain-united-nations-international-educational-resources-equality/), Jisc (https://community.jisc.ac.uk/sites/default/files/Blockchain-Education.pdf), EDUCAUSE Review 2018 (https://er.educause.edu/articles/2018/5/will-blockchains-revolutionize-education).
- Academic: Park 2021 (Springer and PMC), arXiv.
- News: EdWeek Market Brief (K-12 pilots), Yahoo syndications.
- Low-quality: a Goodreads author-blog repost.
- **Takeaway:** informational intent dominates. Much of the content is dated (2018–2021).

### Q3 "blockchain credential verification"
- **Mix:** academic papers and patents, Big Tech explainers, credential vendors.
- Academic: Cerberus (https://arxiv.org/pdf/1912.06812), ShikkhaChain 2025 (https://arxiv.org/pdf/2508.05334), ZKP academic record system (https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12158337/), NFT credential verification time study (https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10725327/), Google Research (https://research.google/pubs/on-chain-crypto-secured-credential-verification-on-permissioned-blockchain/).
- Patents: USPTO PDFs and Google Patents US11170346.
- Big Tech: IBM Think (https://www.ibm.com/think/insights/the-internets-next-step-the-era-of-digital-credentials), IBM topic page (https://www.ibm.com/topics/digital-credentials), AWS Public Sector blog (https://aws.amazon.com/blogs/publicsector/blockchain-makes-student-achievement-records-safe-simple-share-portable-credentials).
- Credential platform: Credly (https://credly.com/blockchain, https://info.credly.com/product/blockchain).
- Standards and consortium: DCC white paper (https://digitalcredentials.mit.edu/docs/white-paper-building-digital-credential-infrastructure-future.pdf).
- **Takeaway:** technical and research intent. Platform vendors (Credly) compete here, not dev agencies.

### Q4 "blockchain digital diplomas"
- **Mix:** university registrar pages, academic papers, news, crypto-media explainers.
- Institutional: MIT Registrar (https://registrar.mit.edu/transcripts-records/diplomas/digital-diplomas, still says Blockcerts + Blockcerts Wallet, verification at credentials.mit.edu), University of Nicosia (https://www.unic.ac.cy/?p=192069), McMaster news, University of Lille via Interoperable Europe (https://interoperable-europe.ec.europa.eu/collection/public-sector-tech-watch/university-lille-academic-credentials-and-blockchain).
- Academic: Springer 2024 (https://link.springer.com/article/10.1007/s42452-024-05984-1), PMC8314335, arXiv GDPR-compliant design (https://arxiv.org/pdf/2010.12980).
- News: MIT Technology Review 2018, Cointelegraph, ABC30, Verdict, Campus Technology, Higher Ed Dive.
- Crypto media: CoinMarketCap Academy, Binance blog.
- Review site: G2 BCdiploma discussion.
- **Takeaway:** proof-of-real-deployment intent. Pages that name real issuers (MIT, Nicosia, Lille, Malta) do well.

### Q5 "verifiable credentials higher education"
- **Mix:** consortium and standards bodies, plus admissions centres.
- DCC pages (https://digitalcredentials.mit.edu/, /our-work, /docs/...). **The DCC root URL now 302-redirects to https://dcconsortium.org/, an archive page saying the DCC has been renamed the "Digital Credentials Commons" (dccommons.org).** The ranking URLs are stale or redirecting.
- MIT Open Learning news (https://openlearning.mit.edu/news/propelling-understanding-and-adoption-verifiable-digital-credentials).
- UAC Australia fact sheet (https://uac.edu.au/assets/documents/verifiable-credentials-fact-sheet.pdf).
- OECD (403).
- **Takeaway:** no vendors. This is standards and consortium territory where "blockchain" is often absent.

### Q6 "blockchain education development company"
- **Mix:** directories, vendor service pages, edtech/training firms, old news.
- Clutch directory, deep pagination pages only (https://clutch.co/developers/blockchain/education-industry?page=8, 10, 11, 12).
- Vendor service page: **SoluLab** (https://www.solulab.com/blockchain-development-for-education/, also https://solulab.com/blockchain-in-education and the ?p=70414 variant).
- Others: Built In, BairesDev blog (https://bairesdev.com/blog/blockchain-education), Decrypt explainer, Oracle customer story (Dain Leaders), HolonIQ market map (https://www.holoniq.com/notes/education-blockchain-market-map), ACE EBI (https://acenet.edu/ebi, **TLS certificate error on fetch**), Nasdaq 2017 ConsenSys Academy article, Campus Technology 2019 MouseBelt.
- **Takeaway:** this is the only query with clear commercial-vendor intent, and SoluLab is the only dedicated vendor service page surfaced.

### Supplementary queries (vendor discovery and standards)
- A vendor-name query surfaced **PixelPlex** (https://pixelplex.io/blog/blockchain-education-use-cases-and-applications/).
- "appinventiv blockchain in education" surfaced https://appinventiv.com/blog/blockchain-in-education and the Nova case study (https://appinventiv.com/portfolio/nova-education-app/).
- **LeewayHertz and ScienceSoft did not surface** for education queries. The guessed URL https://www.leewayhertz.com/blockchain-in-education/ returned 404.
- Standards queries returned 1EdTech Open Badges (https://www.1edtech.org/standards/open-badges), the OB 3.0 and CLR 2.0 implementation guides (https://www.imsglobal.org/spec/ob/v3p0/impl, https://www.imsglobal.org/spec/clr/v2p0/impl/), EBSI wiki pages, Europass EDC (https://europass.europa.eu/en/european-digital-credentials-learning) and the EBSI education page (https://ebsi.eu/industry/education).

---

## 2. Pages analysed

### 2.1 SoluLab: "Blockchain Education Application Development Company in USA"
- **URL:** https://www.solulab.com/blockchain-development-for-education/
- **Type:** vendor service page (direct competitor; exact slug match)
- **Approx length:** ~800–900 words of body copy
- **H2 outline:** Why Prefer Blockchain Development for Education? / Business Models (Schools, Universities, Colleges/EdTech) / Types of Solutions (Public, Private blockchain) / Why Hire SoluLab (QA, client-focused, support, transparency, "reduce data storage", automation) / Solutions (IP protection, e-portfolio, auditing authenticity, transcript, smart learning, badges and awards, smart contracts, records management, infrastructure security) / Technology and Tools (Ethereum, Hyperledger, Solidity, Truffle, R3 Corda, Ripple, Quorum, IOTA) / Testimonials / Latest Insights / Contact form
- **Claims:** blockchain "protects identities from identity theft", "data encrypted to high levels" prevents manipulation, combats degree fraud, crypto fee payments, IoT for interoperability. Company stats (250+ devs, 150+ projects, 500+ clients, 11+ years) are **unsourced**. "4.9/5 on Clutch from 55 reviews" is linked. Media and client logos (Forbes, Goldman Sachs, Cambridge) have no context.
- **FAQs:** none.
- **Strengths:** exact-match intent and slug, segmented by buyer (schools, universities, edtech), many CTAs, a feasibility-study offer.
- **Weaknesses:** generic, interchangeable copy. **No standards named** (only "open badge passport"), no FERPA/GDPR, no revocation, no costs, no education case study on the page. Lists outdated or irrelevant tooling (Truffle, which ConsenSys has sunset; Ripple; IOTA). Implies "encrypted on-chain data", which is a privacy anti-pattern. Insights feed is unrelated to education. No author.

### 2.2 PixelPlex: "Blockchain Education Use Cases and Applications"
- **URL:** https://pixelplex.io/blog/blockchain-education-use-cases-and-applications/
- **Type:** vendor blog explainer
- **Approx length:** ~2,000 words. Published 1 Sep 2020, updated 4 Aug 2026. Byline "PixelPlex Team".
- **H2 outline:** What is blockchain? / How does it work? / How blockchain can overcome education challenges (record-keeping, smart-contract accountability, incentives, performance tracking, lifetime transcripts, achievement portfolio) / Companies providing solutions (Blockcerts, Woolf, Sony Global Education, BitDegree) / Challenges / Blockchain Training and Development
- **Claims:** Woolf "13,000+ students from 50+ countries" is **unsourced**. The page is internally inconsistent on company age ("17 years" vs "19+ years"). Costs are covered only by category.
- **FAQs:** none.
- **Strengths:** names real projects, has a challenges section, and was recently refreshed.
- **Weaknesses:** a third of the page is generic blockchain 101. Token and crypto incentive ideas are given equal weight with credentials. No W3C VC, Open Badges, FERPA/GDPR or revocation. Examples are dated (BitDegree). No outcome data.

### 2.3 Appinventiv: "Blockchain in Education – Top use cases and potential pitfalls that businesses must know"
- **URL:** https://appinventiv.com/blog/blockchain-in-education (case study: https://appinventiv.com/portfolio/nova-education-app/)
- **Type:** vendor blog plus linked portfolio case
- **Approx length:** ~1,000–1,100 words. 28 Mar 2025. Author Chirag Bhardwaj (VP Technology).
- **H2 outline:** Use cases (record-keeping, e-transcripts, decentralization of the institution, financing, copyright) / Challenges (security, scalability, low adoption, cost) / How Appinventiv can help / FAQs
- **Claims:** no market data or citations. The only numbers are a non-education client ("Asian Bank": 250+ downloads, 50,000+ crypto transactions), which is self-reported. Costs are described only as "huge" or "humongous". The Nova case (Ethereum LMS issuing smart-contract certificates, 2019) is described off-page.
- **FAQs (verbatim):** "What are the benefits of blockchain technology in education?" / "What is the future of blockchain in education?" / "What are the main use cases of blockchain in education?"
- **Strengths:** named author, a candid challenges section, FAQ block, a real (if old) education case study.
- **Weaknesses:** thin. No standards. Only a vague mention of "state and federal data protection laws". "Decentralization of the institution" is speculative. No revocation or key management. The proof point is off-topic (a banking app).

### 2.4 Built In: "Blockchain in Education: 8 Examples to Know"
- **URL:** https://builtin.com/blockchain/blockchain-in-education
- **Type:** editorial listicle
- **Approx length:** ~900–1,000 words. Dated 21 Mar 2023 (author Sam Daley, updated by Matthew Urwin, reviewed by Omar Bheda).
- **H2/H3 outline:** How is blockchain in education used? / 8 examples: crypto incentives (BitDegree), academic credentials (Blockcerts, APPII, Parchment), personalized learning (Sony Global Education, Disciplina), learning development (ODEM, Blockchain Education Network)
- **Claims:** "BEN connects over 6,000 members" is **unsourced**. Says gamification "has been tremendously beneficial" without support. No citations.
- **FAQs:** none.
- **Strengths:** domain authority, a scannable list, reviewer and editor attribution.
- **Weaknesses:** stale. Several listed companies are defunct or pivoted (ODEM, APPII and BitDegree are not verified as active; check before citing). No standards, privacy, cost or limitations section.

### 2.5 Maryville University: "How Blockchain Is Used in Education"
- **URL:** https://online.maryville.edu/blog/blockchain-in-education/
- **Type:** university marketing blog (an institution that actually issued Blockcerts diplomas)
- **Approx length:** ~2,600 words. 13 May 2021.
- **H2 outline:** Student records / Digital student diploma (benefits for students, institutions, employers) / Curricula / Lowering costs / University research / Challenges (security, scalability, adoption, cost) / Exploring the role / Sources
- **Claims (sourced):** Gartner 2019 (2% of HE institutions use blockchain, 18% plan to); Credential Engine (738,000+ US credentials); University of Rome verification cost (~€19,000/yr); ACE EBI $900k grants (Student1, UnBlocked); IDC spend forecast. **Unsourced:** "hundreds of schools" issue blockchain credentials; "virtually tamper-proof".
- **FAQs:** none.
- **Strengths:** the best-sourced explainer in the set. First-hand issuer credibility. Names the immutability-vs-correction trade-off.
- **Weaknesses:** five years old (2019–2021 stats). Closes with a CS-degree promo. Data protection is generic ("state and federal laws"). No standards beyond Blockcerts. No developer or buyer guidance.

### 2.6 OECD Digital Education Outlook 2021, chapter on blockchain credentials (N. Smolenski)
- **URL:** https://www.oecd.org/en/publications/oecd-digital-education-outlook-2021_589b283f-en/full-report/component-14.html (plus variants)
- **Type:** intergovernmental policy report chapter
- **Approx length:** long-form report chapter, likely several thousand words. **Not fetched (403). Assessment is based on search snippets only.**
- **Outline/claims (from snippets):** credentialing is "by far the most mature application of blockchain technology in education today". Blockchain is framed as enabling portable, interoperable, user-controlled credentials. Moving to verifiable credentials "requires both budgetary investment and change management".
- **FAQs:** n/a.
- **Strengths:** top authority. Ranks on 4 of 6 queries. Balanced and policy-oriented.
- **Weaknesses:** 2021, so it predates VC 2.0 (May 2025) and OB 3.0 (2024). No buyer or implementation detail.

### 2.7 1EdTech: "Open Badges" (Open Badges 3.0 standard hub)
- **URL:** https://www.1edtech.org/standards/open-badges (with implementation guides https://www.imsglobal.org/spec/ob/v3p0/impl and https://www.imsglobal.org/spec/clr/v2p0/impl/)
- **Type:** standards body
- **Approx length:** ~1,200 words of main content
- **Outline:** Intro and key features / Technical overview (TrustEd Credential Coalition and Framework, Badge Connect API, Endorsements) / Get started (specs, resources, RFP language) / Get involved / Support
- **Claims:** each OpenBadgeCredential is digitally signed as a Verifiable Credential "compatible with the Verifiable Credentials Data Model 2.0". CLR 2.0 bundles achievement credentials into a signed ClrCredential with no visual image. Endorsements are a credential type. Certification suites exist for OB 3.0, 2.1 and 2.0, with RFP language for procurement. **Does not mention blockchain at all.**
- **FAQs:** links out to a separate "Open Badges and CLR FAQs" resource.
- **Strengths:** definitive and accurate. Procurement-relevant (certification and RFP language).
- **Weaknesses:** not written for buyers comparing vendors. Jargon-heavy. No guidance on build vs buy or on anchoring.

### 2.8 EBSI: "Education: Verifiable Diplomas & Credentials"
- **URL:** https://ebsi.eu/industry/education (related: EBSI wiki use-case pages, e.g. https://ec.europa.eu/digital-building-blocks/sites/display/EBSI/Bachelor+-+Master+Degree; Europass EDC https://europass.europa.eu/en/european-digital-credentials-learning)
- **Type:** public-sector blockchain infrastructure (EU)
- **Approx length:** ~1,200–1,400 words
- **Outline:** Hero / Advancing digital trust (cross-border recognition, mobility, trust) / Infrastructure (European governance, Member State nodes, interoperability) / Projects (~12: CERT, Municipality Credentials, European Qualification Passport for Refugees, Transcript of Records, Micro-credentials and others) / Use cases ("Coming soon") / Get started
- **Claims:** verification of diplomas and micro-credentials without manual checks. Institutions keep their own SIS. The CERT project "aligns with the EU Digital Identity Wallet direction". **No dates or status given.** Footer reads "© 2026 Europeum". The use-case section is a placeholder.
- **FAQs:** none.
- **Strengths:** the only real public-sector permissioned-ledger example. Credible for EU buyers.
- **Weaknesses:** marketing-level. No adoption numbers. A placeholder section. Pilot status is unclear: wiki pages list different country sets and are undated. A 2023 MDPI paper names governance onboarding and EBSI-compliant wallets as barriers (https://mdpi.com/2504-2289/7/2/79). Europass EDC (eSeal-signed, .jsonld) does not mention blockchain at all, which is a useful signal that signed credentials work without a chain.

### 2.9 Park (2021): "Promises and challenges of Blockchain in education"
- **URL:** https://pmc.ncbi.nlm.nih.gov/articles/PMC8630989/ (Smart Learning Environments 8:33, DOI 10.1186/s40561-021-00179-2)
- **Type:** peer-reviewed conceptual and review paper
- **Approx length:** ~7,000+ words
- **Outline:** Introduction / Backgrounds / Blockchain in and for education (administration, learning sciences, social contract) / Challenges (technical constraints, sustainability) / Conclusion
- **Claims:** most real uses are single-institution pilots and most literature is speculative. Trusted third parties (states, universities) remain necessary, which undercuts decentralization. Permanent records risk stratification and privacy harm. Real programs cited: University of Nicosia, Holberton, MIT Media Lab/Learning Machine, Sony Global Education, UNICEF.
- **FAQs:** n/a.
- **Strengths:** the critical counterweight, frequently ranking. A good source for "when not to use blockchain".
- **Weaknesses:** no GDPR/FERPA discussion. Critiques proof-of-work, which is less relevant to modern anchoring. No implementation guidance.

---

## 3. Gap summary

What none or few of the analysed pages cover well:

1. **Current standards.** No vendor page names W3C VC Data Model 2.0 (W3C Recommendation since 15 May 2025: https://www.w3.org/TR/vc-data-model-2.0/), Open Badges 3.0 (released 2024), CLR 2.0, DIDs, or Bitstring Status List. Only 1EdTech covers OB 3.0 and CLR 2.0, and it never relates them to blockchain. Europass ELM/EDC and EBSI are absent from all US vendor pages.
2. **Blockchain's actual role.** Nobody clearly explains that the credential is a signed VC held off-chain. A ledger is optional and used for issuer key registries, status/revocation lists, or hash anchoring. VC 2.0 lists distributed ledgers as only one kind of verifiable data registry. SoluLab even implies storing encrypted records on-chain.
3. **FERPA / GDPR specifics.** No vendor names FERPA or GDPR. The gaps include: no PII on-chain; hash-only anchoring and the erasure debate; FERPA directory information vs education records; rights transferring to the student at 18 or at postsecondary (PTAC: https://studentprivacy.ed.gov/resources/credit-interoperability-and-blockchain-solutions-webinar); and data processing agreements with the issuing platform. Only one academic paper surfaced on GDPR-compliant design (https://arxiv.org/pdf/2010.12980).
4. **Revocation and correction.** Nobody but UNIC (https://unic.ac.cy/blockchain-based-certifications) and an arXiv paper (https://arxiv.org/html/2501.06267v1) explains how to revoke a rescinded degree or correct a name change on an immutable record.
5. **Key management and issuer continuity.** Issuer signing-key custody (HSM/KMS), rotation, compromise ("if keys are lost or compromised ... diplomas should be considered compromised", arXiv 2501.06267) and what happens if the vendor or registry disappears (arXiv 2109.11590) are absent from every vendor page.
6. **What happened to real programs.** MIT still issues Blockcerts diplomas. Learning Machine became Hyland Credentials (2020), now Ethereum-anchored (per New Mexico HED case study: https://hed.nm.gov/uploads/documents/New_Mexico_Higher_Education_Department_%28Hyland_Credentials%29_use_case_study.pdf). Malta runs a national Blockcerts rollout (https://mychild.gov.mt/en/service/mc-blockcerts---digital-certificates). Lille issued 20,000+ (2022 press) and reportedly 60,000+ digital diplomas on Avalanche. The DCC renamed itself the Digital Credentials Commons. The ACE Education Blockchain Initiative funded pilots. No competitor tells this story with current status.
7. **Cost ranges and timelines.** No page gives any cost or timeline figures. Even a sourced scoping framework (pilot vs production, per-credential anchoring cost, SIS integration effort) would be unique.
8. **When NOT to use blockchain.** No vendor addresses this. Signed VCs, a status list and a hosted verifier (as Europass EDC does with eSeals and no chain) are often enough. The OECD and Park cover the trade-offs only at policy level.
9. **CPE/CLE/CME and LERs.** No page covers continuing-education credit tracking for licensing boards. CLE was not found anywhere, and the search found nothing connecting CPE to blockchain. LERs appear only on US Chamber/T3 pages (https://www.uschamberfoundation.org/t3-innovation), never on vendor pages.
10. **Academic research and IP records.** Treated only as a one-liner ("copyright protection", "IP protection") with no mechanism: timestamping and hash-proof of priority, data-provenance for research datasets, and its limits as legal evidence.
11. **Integration.** SIS (Banner, PeopleSoft, Workday Student), LMS (Canvas, Moodle), and wallets (Learner Credential Wallet, EU Digital Identity Wallet) appear on none of the vendor pages.
12. **Unsourced stats.** Vendor pages rely on unsourced company metrics. An evidence-led page with citations would stand out.

---

## 4. Competitor scores

Rubric /100: intent match 15, depth 20, accuracy/sourcing 20, standards and compliance 15, structure/UX 10, E-E-A-T 10, conversion 10. Scores are editorial judgments.

| # | Page | Intent /15 | Depth /20 | Accuracy /20 | Standards /15 | Structure /10 | E-E-A-T /10 | Conversion /10 | **Total** | One-line justification |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 1EdTech Open Badges | 4 | 12 | 19 | 15 | 8 | 10 | 2 | **70** | Definitive standards source, but not a buyer page and never mentions blockchain |
| 2 | OECD DEO 2021 chapter* | 6 | 17 | 18 | 10 | 6 | 10 | 0 | **67** | Highest-authority balanced analysis. Dated (pre-VC 2.0/OB 3.0). *Scored from snippets (403)* |
| 3 | EBSI education page | 7 | 9 | 15 | 9 | 7 | 9 | 4 | **60** | Real public-sector ledger with EUDI alignment, but marketing-level, undated, and with a placeholder section |
| 4 | Park 2021 (PMC) | 3 | 17 | 17 | 2 | 6 | 9 | 0 | **54** | Rigorous critical review. No compliance or implementation content. Academic intent |
| 5 | Maryville blog | 6 | 14 | 14 | 3 | 7 | 7 | 2 | **53** | Best-sourced explainer from a real issuer, but 2021 data and no standards |
| 6 | PixelPlex blog | 8 | 11 | 7 | 3 | 7 | 4 | 6 | **46** | Best vendor page: real examples and challenges, but generic 101 padding and no standards or compliance |
| 7 | Appinventiv blog | 9 | 9 | 6 | 1 | 7 | 5 | 8 | **45** | Named author, FAQ and case study, but thin, with no standards and off-topic proof stats |
| 8 | SoluLab service page | 13 | 6 | 4 | 1 | 6 | 3 | 9 | **42** | Exact intent match and strong CTAs, but generic, unsourced, outdated stack, no standards or compliance |
| 9 | Built In listicle | 6 | 7 | 6 | 2 | 7 | 6 | 1 | **35** | Authoritative domain but a stale 2023 list of mostly defunct or unverified startups |

**Best overall:** 1EdTech (70), but it is not a commercial competitor. **Best direct vendor competitor:** PixelPlex (46). **Closest intent match:** SoluLab (42). Every vendor page scores 46 or below. A buyer-intent page that adds standards (VC 2.0, OB 3.0, CLR 2.0), FERPA/GDPR, revocation and key management, real-program status and a "when not to use blockchain" section has a clear opening to beat all of them.

---

## Research limitations

- **No true SERP view:** WebSearch returns a result list without rank positions, People Also Ask, featured snippets or ads. "Ranking" means "returned by the search tool". Results are US-only.
- **Search volumes and difficulty:** not available (no keyword tool).
- **403 Forbidden:** OECD Digital Education Outlook 2021 chapter (both URL variants tried). It was scored from search snippets only.
- **404:** https://www.leewayhertz.com/blockchain-in-education/ (guessed URL). LeewayHertz and ScienceSoft did not surface for any education query, so they were not analysed.
- **TLS error:** https://acenet.edu/ebi (certificate name mismatch). The ACE EBI final report was not read.
- **Redirect:** https://digitalcredentials.mit.edu/ now redirects (302) to https://dcconsortium.org/, an archive page announcing the rename to Digital Credentials Commons (dccommons.org). The DCC's ranking URLs are stale. Its standards page and member list were not read.
- **Partial read:** W3C VC 2.0 spec was read only for its first 100k characters (status, roles, privacy). The Bitstring Status List details were not read.
- **Not verified:** whether ODEM, APPII, BitDegree and Disciplina (named by Built In and PixelPlex) are still active; current EBSI diploma pilot status; current Malta and Lille volumes beyond the dated sources cited; Hyland Credentials' 2026 status (no sunset notice was found, and the newest dated activity seen is Sep 2025).
- **Not found:** Reddit and forum discussion (search returned none); any source connecting CPE, CLE or CME credits to blockchain.
- Word counts are estimates from the fetch tool, not exact counts.
