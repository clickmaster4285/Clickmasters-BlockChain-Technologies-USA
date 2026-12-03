# 02 — Competitor Research

Page under review: **Blockchain Development for Logistics** (`/industries/blockchain-development-logistics`)
Scope: freight and transport intent (eBLs, carrier compliance/vetting records, freight payment and audit, shipment tracking, cold chain). Multi-tier product traceability (FSMA 204, DSCSA, UFLPA, TradeLens/IBM Food Trust history) belongs to the site's supply chain page and is excluded here.
Research date: 3 December 2026. Method: WebSearch (standard mode, US results) plus WebFetch of the pages listed below.

---

## 1. SERP make-up

Note: the search tool returns a curated list of links, not a ranked, position-by-position Google SERP. "Make-up" below means which page types appear, not exact rank positions.

### "blockchain development for logistics"
- Almost entirely informational and old. DHL owns several results: the 2018 trend report PDF (https://dhl.com/content/dam/dhl/global/core/documents/pdf/glo-core-blockchain-trend-report.pdf), two "logistics insights" explainers (https://www.dhl.com/discover/en-hk/logistics-advice/logistics-insights/blockchain-technology-in-logistics, https://www.dhl.com/discover/en-in/logistics-advice/logistics-insights/how-blockchain-technology-streamlines-the-supply-chain-in-logistics) and a blog (https://lot.dhl.com/the-logistics-industry-needs-to-be-ready-for-blockchain-heres-why/).
- BCG 2019 appears four times as locale duplicates (en-mx, en-cz, fr-fr, en-sea), e.g. https://www.bcg.com/en-gb/publications/2019/resolving-blockchain-paradox-transportation-logistics.
- IEEE Computer Society explainer (https://www.computer.org/publications/tech-news/trends/blockchain-technology-for-supply-chains/), an academic paper (https://ceur-ws.org/Vol-3966/W2Paper3.pdf).
- **No vendor service page appears for the exact query.** The only exact-match vendor URL (ilink, https://ilink.dev/blockchain-development-for-logistics/) surfaced on a different query and **failed DNS lookup** (ENOTFOUND) on fetch — treat as dead or unreachable.
- Read: commercial intent is weakly served. A strong, current service page has a realistic opening.

### "blockchain in logistics"
- Informational/academic: DHL, BCG, arXiv (https://arxiv.org/pdf/1904.03633), PMC "Open Logistics" (https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9269546/), MDPI special issues, White Rose editorial (https://eprints.whiterose.ac.uk/id/eprint/221786/8/Editorial%20Blockchains%20in%20Transport%20and%20Logistics.pdf), USPTO patents, Foley 2022 (https://www.foley.com/insights/publications/2022/02/blockchain-for-digital-logistics-smart-warehouses/), Built In listicle (https://builtin.com/blockchain/blockchain-supply-chain-logistics-uses), Medium posts, Entrepreneur India.
- One MDPI link is a library proxy (https://0-www-mdpi-com.brum.beds.ac.uk/...) — proxy duplicate, not a real ranking page.

### "blockchain freight"
- Trade press, mostly 2017–2018: SupplyChainBrain (two URL variants of one article), FreightWaves (https://www.freightwaves.com/news/border-crossings-and-blockchain; ShipChain/BiTA news), Logistics Management "Moore on Pricing", CCJ, TechCrunch (UPS/BiTA, 2017 — `?p=` URL redirects), Fortune Maersk 2017 (also a `dc.fortune.com` duplicate), FleetOwner, Freightera blog, a patent (US11037095).
- Read: the topic's news cycle peaked in 2017–2018; nothing current ranks. Freshness is an open gap.

### "electronic bill of lading blockchain"
- Entirely legal-academic: NUS CML working papers (https://law.nus.edu.sg/wp-content/uploads/2021/04/CML-WPS-2101.pdf, https://law.nus.edu.sg/wp-content/uploads/2023/06/CML-WPS-2304.pdf), Southampton (Todd), Bologna, Doshisha (Takahashi), F1000Research, UCT, Hrčak.
- No vendor or eBL platform pages (CargoX, WaveBL, essDOCS, Bolero) appeared in this result set. Supporting search on DCSA returned DCSA's own pages (https://dcsa.org/100-percent-ebl/), BIMCO, Supply Chain Dive, Maritime Executive, GTR.
- Read: searchers want legal validity and how it works. A vendor page that explains MLETR/UK ETDA/UCC Article 7 and the DCSA interoperability model plainly would be rare in this SERP.

### "blockchain freight payment"
- Trade press and patents: Logistics Management/SCM247 "Moore on Pricing" (multiple URL variants), FreightWaves (dexFreight pilot, https://www.freightwaves.com/?p=233022; skeptical "Blockchain without cryptocurrencies?" https://www.freightwaves.com/?p=12391), PYMNTS MaxxChain 2023, Cointelegraph, Overdrive GoLoad, TTNews, arXiv on predictive factoring (https://arxiv.org/pdf/2203.02799), USPTO patents.
- Read: mixed pilots and skepticism; no vendor explains where a ledger actually beats an ordinary freight audit and payment (FAP) provider.

### "logistics blockchain development company"
- The only query with real vendor results: PixelPlex blog (https://pixelplex.io/blog/blockchain-for-transport-and-logistics/) and industry page (https://pixelplex.io/industries/supply-chain-and-logistics-software-development/), Cleveroad (https://cleveroad.com/industries/logistics/blockchain/), ilink (**dead — DNS failure**), Boosty Labs (https://boostylabs.com/industry/logistics — **HTTP 429 on fetch**, not analysed; `?p=1782` duplicate also listed), MobiDev demo (https://mobidev.biz/blog/blockchain-demo-logistics-transportation), Imaginovation, Unicsoft (https://unicsoft.com/blockchain-development/supply-chain/), Merehead startup list, Medium "top 10", FinChannel sponsored piece, Built In.
- Related query "blockchain in logistics use cases development company 2026" added Innowise (https://innowise.com/blog/blockchain-in-supply-chain/), Acropolium (https://acropolium.com/blog/blockchain-in-logistics-key-benefits-real-life-use-cases/ — **HTTP 403 on fetch**), Hyscaler, Intellectsoft, Fraunhofer IML.

### "blockchain carrier vetting double brokering"
- **No result mentions blockchain.** All results were C.H. Robinson's double-brokering blog in ~10 locale variants (e.g. https://www.chrobinson.com/en-us/resources/blog/carriers-build-trust-and-validate-new-partners-to-avoid-double-brokering-scams/) plus a Yahoo Finance vendor-leaning piece on carrier vetting stacks.
- Read: zero blockchain competition for this angle. Any content here must be honest that the real controls are FMCSA registration data, identity verification and monitoring tools; a ledger is at most a shared, tamper-evident record of vetting events.

### Dead / redirecting / duplicate URLs noted
| URL | Issue |
|---|---|
| https://ilink.dev/blockchain-development-for-logistics/ | DNS failure (ENOTFOUND) — dead or unreachable |
| https://boostylabs.com/industry/logistics | HTTP 429 to our fetcher (not confirmed dead) |
| https://acropolium.com/blog/blockchain-in-logistics-key-benefits-real-life-use-cases/ | HTTP 403 to our fetcher (bot blocking) |
| https://www.dhl.com/discover/en-au/logistics-advice/logistics-insights/blockchain-applications-in-logistics | Timed out (30 s) |
| TechCrunch `?p=1575708`, FreightWaves `?p=` URLs, Boosty `?p=1782` | Shortlink/redirect variants of canonical articles |
| BCG en-mx/en-cz/en-gb/en-sea/fr-fr; C.H. Robinson ~10 locales; SupplyChainBrain two paths; dc.fortune.com | Locale or duplicate variants of one page |
| https://maersk.com/news/articles/2022/12/01/information-on-the-closure-of-tradeLens | TradeLens closure notice (platform shut down Q1 2023) |

---

## 2. Pages analysed

Word counts are estimates from fetched text (body only, excluding nav/footer). Structured data could not be inspected (WebFetch returns rendered markdown, not raw HTML).

### 2.1 Cleveroad — "Blockchain in Supply Chain Development Services"
- **URL:** https://cleveroad.com/industries/logistics/blockchain/
- **Title tag:** "Blockchain Supply Chain Development Company | Cleveroad"
- **Type:** Vendor service page (the closest true commercial competitor).
- **Length:** ~700–800 words of body copy.
- **H2 outline:** Blockchain Development for Supply Chain Services We Offer (custom development, modernization, digitalization) · Blockchain Benefits for Your Business (smart contracts, tracking, product control, item verification) · Our Clients Say About Us · Logistics Solutions We've Delivered · Blockchain Platforms & Tech Stack · Why Hire Cleveroad · Industry contribution awards · Questions you may have · Latest in Blockchain.
- **Notable claims:** "Ship your product 2.5x faster" — **unsourced**. Clutch rankings (2024) — third-party, linked. ISO 9001/27001 badges — certifier not named. Long compliance list (GDPR, SOX, KYC, AML, PCI DSS, PSD2, ERC-20/721) — self-claimed and mostly irrelevant to freight. Tech stack lists "Ethereal" (typo for Ethereum) and 14 chains with no guidance on choosing one.
- **FAQs:** What do blockchain developers do? · What benefits can blockchain-based apps bring to logistics and supply chain? · What are blockchain development services? · How do I hire a blockchain developer?
- **Strengths:** Clear commercial framing; a real logistics case study (TMS with route planning, WMS and CRM integration); many CTAs; FAQ block; third-party trust badges.
- **Weaknesses:** Title/H1 target "supply chain" not "logistics" despite the URL; the case study is not a blockchain project; the testimonial is from a fintech client; no eBL, DCSA, MLETR, FMCSA, freight payment or cold chain content; no pricing; no date.

### 2.2 PixelPlex — "Blockchain Technology for Smarter and Safer Logistics and Transportation"
- **URL:** https://pixelplex.io/blog/blockchain-for-transport-and-logistics/
- **Type:** Vendor blog post (ranks for "logistics blockchain development company").
- **Length:** ~3,000+ words. Author Kira Belova; published 22 Jan 2021; edited since (mentions 2023 TradeLens shutdown) with **no visible updated date**.
- **H2 outline:** What is blockchain? · Industry issues that led to blockchain adoption (payment delays and disputes, admin costs, temperature control, LTL) · Opportunities in trucking (efficiency, immutability, integration, smart-contract payment, theft and fraud, performance monitoring, capacity, pricing, origin) · Benefits in logistics, trucking and freight · Reducing risks in transportation · BiTA · Global companies (FedEx, ZIM, ShipChain, Yojee, IBM, Walmart, Chronicled, Everledger, Provenance, GSBN, VeChain) · Conclusion.
- **Notable claims:** "$140B a day held up in payment disputes; up to 42 days" — linked only to a small trade site (winnesota.com), original source unclear. "$35B pharma losses from temperature excursions" — attributed to IQVIA via a vendor (logmore.com). "Logistics blockchain market $889M in 2025" — Yahoo Finance press release. "BiTA ~500 members, 25+ countries, $1T revenue" — **unsourced on page** (matches BiTA's own site claim, https://www.bita.studio/). "US truckers drive ~140B miles/year" — **unsourced**. Lists **ShipChain as a live example although it shut down after a Dec 2020 SEC settlement** (https://www.coindesk.com/shipchain-ceases-operations-sec-settlement).
- **FAQs:** None.
- **Strengths:** Closest topical match to freight/trucking intent: payment disputes, LTL, cold chain, BiTA, fraud. Long, scannable. Notes the TradeLens shutdown and why (competitor-run network).
- **Weaknesses:** Five years old at core; stale examples (ShipChain); no eBL legal context (MLETR, ETDA, UCC), no DCSA, no FMCSA; weak sourcing; no FAQ; no costs; no "when not to use blockchain".

### 2.3 Unicsoft — "Blockchain Supply Chain Development Services"
- **URL:** https://unicsoft.com/blockchain-development/supply-chain/
- **Type:** Vendor service page.
- **Length:** ~1,500–1,800 words (some duplicated process text).
- **H2 outline:** Our Blockchain Supply Chain Development Services · Our work · Development process · Technology & Tools · Why Unicsoft? · Blockchain experts · FAQ · Latest Insights (plus unlabelled sections on challenges and nine implementation considerations).
- **Notable claims:** PwC "four of six questions" suitability test — sourced (misspelled "PPwC"). "15+ years", "30+ blockchain projects", Gartner/Clutch/GoodFirms recognition, $30M enterprise projects — **all unsourced self-claims**.
- **FAQs:** How can blockchain be used in logistics and supply chains? · Why choose Unicsoft? · Why do you need blockchain for supply chain? · Can it integrate with existing SCM systems? · What SCM challenges do you address? · How do you assess whether blockchain suits my business?
- **Strengths:** Includes a suitability assessment ("do you need blockchain?") — rare and useful; integration FAQ; nine case studies (four supply-chain related).
- **Weaknesses:** Supply chain intent, not freight; "bill of lading" mentioned once in an FAQ; no freight, eBL standards, cold chain, carrier fraud; no date; no pricing.

### 2.4 Innowise — "Blockchain in the supply chain: use cases and examples"
- **URL:** https://innowise.com/blog/blockchain-in-supply-chain/
- **Type:** Vendor blog (the freshest vendor content found; updated 1 Oct 2026).
- **Length:** ~2,500–3,000 words. Author Andrew Nalichaev with bio.
- **H2 outline:** Blockchain in supply chain use cases (traceability, inventory, security and risk, trade finance and settlement, document validation, logistics operations) · Industry examples (logistics, retail, transportation, manufacturing, agriculture, energy, oil and gas) · How Innowise can help.
- **Notable claims:** "Market $253M (2020) to $3,272B by 2026" — sourced to MarketsandMarkets but **implausible as written** (likely a unit error). "~54% of international logistics providers use blockchain tools" — sourced to a low-authority market-report site; **doubtful**. "36% drop in documentation errors, 31% fewer counterfeits" — **unsourced**. Walmart mango 2.2 seconds, ING/Contour LC under 24h, Port of Antwerp-Bruges CPu — sourced.
- **FAQs:** None.
- **Strengths:** Current date and named author; many sourced examples; covers cold chain IoT telemetry and document validation; good CTA density.
- **Weaknesses:** Broad supply chain intent (overlaps the sister page, not this one); no mention of freight, eBL by name, DCSA, legal frameworks, FMCSA; questionable statistics undermine trust; Contour (cited) itself closed in 2023 — not disclosed.

### 2.5 Built In — "Blockchain and Logistics: 19 Examples of the Technology"
- **URL:** https://builtin.com/blockchain/blockchain-supply-chain-logistics-uses
- **Type:** Publisher listicle (ranks on several queries).
- **Length:** ~1,200 words. Updated 24 Feb 2023 by Matthew Urwin (originally Sam Daley).
- **H2 outline:** Applications · Efficiency · Tracking · Smart contracts for transparency · Transactions · Security — each with 3–5 company profiles (Accenture, Slync.io, Chronicled, Koopman, Microsoft Azure, Oracle, CargoLedger, IBM, MuleChain, dexFreight, BiTA, Sweetbridge, OpenPort, 300cubits, Guardtime, Skuchain, SyncFab, SkyCell, Provenance).
- **Notable claims:** Koopman Logistics first paperless blockchain vehicle delivery (Apr 2018) — sourced. Sweetbridge "free up billions tied up in disputes" — company claim. No independent data.
- **FAQs:** None found on page.
- **Strengths:** Breadth of named examples; good authority domain; clean H2s.
- **Weaknesses:** Nearly four years stale; several listed products are discontinued or pivoted (Azure Blockchain Service retired 2021; Slync.io collapsed in 2022 — verify before citing) and none are flagged; no legal or standards content; no costs.

### 2.6 BCG — "Resolving the Blockchain Paradox in Transportation and Logistics"
- **URL:** https://www.bcg.com/en-gb/publications/2019/resolving-blockchain-paradox-transportation-logistics
- **Type:** Consultancy research article (authoritative, ranks on head terms).
- **Length:** ~2,500+ words. 29 Jan 2019; seven named authors.
- **H2 outline:** About the Survey · Blockchain Basics · T&L Needs Blockchain · Exploring the Paradox · Creating an Ecosystem to Overcome the Paradox · Taking Action at the Company Level.
- **Notable claims (survey of 100+ T&L executives, Sep–Oct 2018):** 88% expect disruption; 74% exploring only superficially or not at all; 16% clearly understand it; 60% cite lack of industry coordination as top barrier; ~$300M VC into T&L blockchain since 2013. All sourced to BCG's own survey.
- **FAQs:** None.
- **Strengths:** The best single explanation of why logistics blockchains fail: they need many competitors to join, and mistrust prevents that. This "paradox" correctly predicted TradeLens's 2022 closure. Clear stakeholder incentives (shipper, carrier, broker, bank, government).
- **Weaknesses:** Seven years old; pre-dates DCSA eBL standards, MLETR adoptions, UK ETDA, TradeLens closure; no implementation or cost detail.

### 2.7 DCSA — "We're committed to 100% usage of electronic bill of ladings by 2030"
- **URL:** https://dcsa.org/100-percent-ebl/
- **Type:** Standards body initiative page (authoritative).
- **Length:** ~300 words.
- **H2 outline:** Initiative · Relevant links · Newsletter.
- **Notable claims:** CEOs of all DCSA member carriers committed to 50% eBL within five years (i.e. by early 2028) and 100% by 2030 (commitment made Feb 2023 — https://www.supplychaindive.com/news/9-ocean-carriers-commit-to-100-electronic-bill-of-lading-by-2030/643188/). Links to DCSA Bill of Lading standard.
- **FAQs:** None. **Progress data:** none on page (a Nov 2025 DCSA/FIT Alliance deck put eBL share at 12.8%: https://www.bimco.org/media/25ufac3s/dcsa_fit-alliance-webinar_nov-27-2025.pdf).
- **Strengths:** Primary source for the 2030 target; links to the actual standard.
- **Weaknesses:** Thin; no dates, progress, legal context or explanation for non-specialists.

### 2.8 DCSA — "Electronic bill of lading: building one network" (Omer Guy, General Counsel)
- **URL:** https://dcsa.org/newsroom/bel-interoperability-with-omer-guy
- **Type:** Standards body thought leadership (authoritative, current — references June 2026).
- **Length:** ~1,400 words. No H2s; logical sections: why the B/L stayed on paper · legal and governance obstacles · interoperability and the network model · three elements of network integrity · legal recognition and contracts · data-driven trade · outlook.
- **Notable claims:** In **June 2026** CargoX, edoxOnline, TradeGo, WaveBL and eTEU adopted v2 of the DCSA Standard Annex for eBL Platform Interoperability, with International Group of P&I Clubs approval. First live interoperable eBL transaction: CargoX ↔ edoxOnline, **May 2025**. UK Electronic Trade Documents Act 2023 cited. McKinsey (2022): full digitisation could save ~$6.5B directly and enable up to $40B more trade. "More than a dozen platforms" in the market. Three integrity elements: common technical standard, Control Tracking Registry, shared legal annex. **Does not mention blockchain at all.**
- **FAQs:** None.
- **Strengths:** The most current and accurate eBL source in the research; explains why interoperability, not the ledger, is the hard part.
- **Weaknesses:** No headings (poor for AEO); written for insiders; no "how to build" or vendor guidance.

### 2.9 Logistics Management — "Moore On Pricing: Blockchain and freight payment"
- **URL:** https://www.logisticsmgmt.com/article/moore_on_pricing_blockchain_and_freight_payment/LTL
- **Type:** Trade press column (ranks for "blockchain freight" and "blockchain freight payment").
- **Length:** ~590 words. Peter Moore, Jan 2021.
- **Outline:** No H2s. Argument: LTL carriers still rely on paper invoices and match-pay; shippers duplicate carrier rate tables in their TMS; EDI didn't remove duplication; a shared ledger of tracking, cost and proof of delivery could trigger payment automatically.
- **Notable claims:** LTL is a $35B market; 25 carriers invoice 90%; billing costs ~3% of revenue (author says "Let's say") → ~$1B industry cost — **all unsourced estimates**.
- **FAQs:** None.
- **Strengths:** Explains the real freight audit and payment problem (match-pay, rate-table duplication) in plain terms — the business case the vendor pages skip.
- **Weaknesses:** Short, opinion-based, unsourced numbers, five years old, no follow-up on whether anything shipped.

---

## 3. Gap summary

None of the commercial pages cover the following. Each is a chance for our page to be the most accurate, current vendor page in the SERP.

1. **DCSA eBL standards and the 2030 commitment.** No vendor mentions DCSA. Facts available: 50% by ~2028 / 100% by 2030 commitment (Feb 2023); share ~1.2% in 2023 → 12.8% by Nov 2025 (DCSA/FIT deck) — still far behind target; Standard Annex v2 adopted by five P&I-approved platforms in June 2026; first interoperable eBL May 2025. Sources: https://dcsa.org/100-percent-ebl/, https://dcsa.org/newsroom/bel-interoperability-with-omer-guy, https://www.bimco.org/media/25ufac3s/dcsa_fit-alliance-webinar_nov-27-2025.pdf.
2. **Legal recognition: MLETR, UK ETDA 2023, US UCC Article 7.** No vendor explains that an eBL only works where law (or a closed contractual rulebook) gives it the same effect as paper. MLETR: UNCITRAL status page lists 13 jurisdictions (incl. Bahrain 2018, France 2024, China 2025) — https://uncitral.un.org/en/texts/ecommerce/modellaw/electronic_transferable_records/status. UK Electronic Trade Documents Act 2023 in force (cited by DCSA). US: electronic documents of title already sit under UCC Article 7 "control" rules (§7-106), refined by the 2022 UCC amendments; eBLs are expressly excluded from new Article 12 CERs; adoption is state by state (e.g. New York effective 3 June 2026) — https://www.uniformlaws.org/acts/catalog/current/ucc, https://www.americanbar.org/groups/business_law/resources/business-law-today/2026-january/2022-ucc-revisions-unlock-digital-assets-potential.
3. **Blockchain is optional for eBLs.** DCSA's interoperability model (Control Tracking Registry + legal annex) is technology-neutral; Bolero and essDOCS are registry/rulebook systems. Academic work notes most eBLs use a registry model, not tokens (Pejović & Lee). No vendor says this.
4. **FMCSA broker/carrier fraud and Motus.** Zero blockchain content on double brokering. Facts: FMCSA's Motus registration system (identity and business verification) went live for supporting companies Dec 2025 and replaced legacy registration from 14 May 2026 (https://www.fmcsa.dot.gov/registration; Federal Register 29 Apr 2026, https://www.govinfo.gov/content/pkg/FR-2026-04-29/html/2026-08334.htm); MC numbers retained for now, removal only proposed (https://www.freightwaves.com/news/fmcsa-delivers-on-30-year-promise-with-motus-registration-system); broker $75,000 financial security suspension rule tied to Motus; FMCSA says it lacks data to quantify double brokering (https://www.freightwaves.com/news/fmcsa-says-it-has-too-little-data-to-assess-double-brokering-fraud); CargoNet-reported cargo theft ~$725M in 2025 (secondary: https://www.moneygeek.com/insurance/business/commercial-auto/truck/cargo-theft-broker-minimums/). Honest framing: a ledger can hold a tamper-evident vetting/event history shared between broker, shipper and carrier, but it does not verify identity — Motus, FMCSA data and monitoring tools do.
5. **Freight audit and payment realities.** Vendors promise "instant payment" without explaining match-pay, accessorials, disputes, factoring, or that domestic payment risk is low (FreightWaves skeptic piece, https://www.freightwaves.com/?p=12391). Error-rate figures are vendor-sourced and vary (5–6% of invoices; up to 2% duplicates; 3–7% of spend recoverable — https://nshift.com/content-library/freight-invoice-audit-guide); must be labelled as vendor estimates if used.
6. **What happened to the early projects.** Only PixelPlex mentions TradeLens's closure; none give the full record:
   - TradeLens (Maersk/IBM): discontinued, offline by end of Q1 2023, "not reached commercial viability"; its eBL had IG P&I approval (2021) — https://www.maersk.com/fr-fr/news/articles/2022/11/29/maersk-and-ibm-to-discontinue-tradelens.
   - ShipChain: SEC settlement Dec 2020 ($2.05M penalty on a $27.6M unregistered ICO), ceased operations — https://www.freightwaves.com/news/logistics-provider-shipchain-which-built-on-blockchain-shutting-down-after-big-payment-to-sec.
   - DLT Labs: renamed KNNX Corp., Oct 2023 — https://www.businesswire.com/news/home/20231004604157/en/.
   - CargoX: active; DCSA interoperability adopter (June 2026).
   - WaveBL: active; DCSA interoperability adopter (June 2026).
   - essDOCS: acquired by Intercontinental Exchange (ICE), April 2022, continues as a standalone brand — reported in search results citing https://www.cbinsights.com/compare/electronic-shipping-solutions-vs-ogy (confirm against an ICE press release before citing).
   - Bolero: acquired by WiseTech Global (terms undisclosed) — https://www.gtreview.com/news/top-stories/wisetech-buys-bolero/.
   - dexFreight: 2019–2021 pilots (minutes-to-payment, Hutchison Ports Mexico); current status **unverified** — do not claim it is live.
   - BiTA: still publishing standards (Tracking Data Framework) and claiming ~500 members — https://www.bita.studio/; activity level unclear.
   The lesson (BCG's paradox): networks fail on governance and participation, not code.
7. **Costs and timelines.** Only the dead ilink page gave a figure ("from $15,000"). No live competitor gives cost ranges, phases, or what drives cost (integrations with TMS/ERP/EDI, platform fees, legal rulebook membership, node operations).
8. **When not to use blockchain.** Only Unicsoft offers a suitability test. No logistics page says: if one party controls the data, or you only need a carrier portal, an EDI/API integration or a FAP provider, use those.
9. **Cold chain specifics.** PixelPlex and Innowise mention IoT telemetry; none cover where the ledger fits (anchoring sensor-log hashes, excursion evidence for claims), sensor trust limits, or GDP/FSMA-style evidence needs.
10. **Freshness.** Most ranking content is 2017–2021. Only Innowise (Oct 2026) and the DCSA article (2026) are current.
11. **Structure/AEO.** Few pages have FAQs answering buyer questions (cost, legality of eBL, integration with TMS, public vs. permissioned chain).

---

## 4. Competitor scores

Rubric (/100): Intent & topical coverage 20 · Keyword & on-page 15 · Depth/originality 15 · E-E-A-T & accuracy 15 · Structure/AEO 10 · Internal linking 10 · Structured data & technical 5 · Conversion 5 · Freshness 5.
Structured data could not be inspected; it is scored 3/5 (neutral) for every page unless the page clearly lacks basics.

| Page | Intent 20 | KW 15 | Depth 15 | E-E-A-T 15 | Struct 10 | Links 10 | SD 5 | Conv 5 | Fresh 5 | **Total** | Justification |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PixelPlex blog — https://pixelplex.io/blog/blockchain-for-transport-and-logistics/ | 15 | 11 | 10 | 8 | 5 | 6 | 3 | 3 | 2 | **63** | Best freight/trucking coverage (payments, LTL, cold chain, BiTA, fraud) but 2021 core, stale ShipChain example, no eBL law/DCSA, weak sourcing. |
| DCSA eBL network article — https://dcsa.org/newsroom/bel-interoperability-with-omer-guy | 8 | 6 | 13 | 14 | 5 | 5 | 3 | 1 | 5 | **60** | Most accurate and current eBL source; insider tone, no headings, no logistics breadth. |
| BCG 2019 — https://www.bcg.com/en-gb/publications/2019/resolving-blockchain-paradox-transportation-logistics | 11 | 7 | 12 | 13 | 6 | 5 | 3 | 1 | 1 | **59** | Original survey and the key "paradox" insight; seven years old. |
| Innowise blog — https://innowise.com/blog/blockchain-in-supply-chain/ | 9 | 8 | 9 | 8 | 6 | 7 | 3 | 4 | 5 | **59** | Fresh, named author, many sourced examples; supply chain not freight intent; implausible market stats. |
| Cleveroad — https://cleveroad.com/industries/logistics/blockchain/ | 11 | 11 | 5 | 7 | 6 | 7 | 3 | 5 | 3 | **58** | Strongest pure service page (FAQ, CTAs, badges, TMS case) but thin, supply-chain-titled, no freight specifics. |
| Unicsoft — https://unicsoft.com/blockchain-development/supply-chain/ | 10 | 10 | 6 | 6 | 7 | 7 | 3 | 5 | 2 | **56** | Good FAQ and suitability test; supply chain focus; unsourced self-claims; undated. |
| Built In — https://builtin.com/blockchain/blockchain-supply-chain-logistics-uses | 12 | 9 | 6 | 6 | 6 | 7 | 3 | 1 | 2 | **52** | Broad examples on a strong domain; 2023 stale, defunct products unflagged, no depth. |
| DCSA 100% eBL — https://dcsa.org/100-percent-ebl/ | 6 | 6 | 4 | 13 | 5 | 6 | 3 | 2 | 4 | **49** | Primary source for the 2030 target; ~300 words, no progress or context. |
| Moore on Pricing — https://www.logisticsmgmt.com/article/moore_on_pricing_blockchain_and_freight_payment/LTL | 7 | 6 | 8 | 8 | 4 | 4 | 3 | 1 | 1 | **42** | Clear match-pay problem framing; short, unsourced estimates, 2021. |

**Best commercial competitor: PixelPlex, "Blockchain Technology for Smarter and Safer Logistics and Transportation" — 63/100.** It is the vendor page that best matches freight and transport intent. Cleveroad (58/100) is the best pure service page, but it is thin and titled for supply chain. The benchmark to beat is low: no commercial page scores above 63, and none covers eBL law, DCSA, FMCSA fraud controls, costs, or when not to use blockchain.

---

## Research limitations

- The search tool returns a curated link list (US results), not true Google rank positions, featured snippets or People Also Ask. SERP make-up is directional.
- No search volume, keyword difficulty or traffic data were available.
- Four vendor pages could not be fetched: ilink (DNS failure — likely dead), Boosty Labs (429), Acropolium (403), DHL explainer (timeout). They are not scored.
- Word counts, H2 outlines and claims come from WebFetch's rendered-markdown summaries; exact counts, raw HTML, schema markup and internal link counts were not verifiable, so structured data is scored neutrally and internal linking is estimated.
- Status of dexFreight, BiTA activity levels, Slync.io and Azure Blockchain Service was not re-verified this session; confirm before citing.
- The FMCSA Motus timeline differs slightly between sources (supporting companies Dec 2025; legacy systems replaced from 14 May 2026); check https://www.fmcsa.dot.gov/registration before publishing.
- eBL adoption share for 2026 was not found; the latest figure is 12.8% (Nov 2025 DCSA/FIT deck).
- Cargo theft and freight-billing error figures are secondary or vendor-sourced and must be labelled as such.
