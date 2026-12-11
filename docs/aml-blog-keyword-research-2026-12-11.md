# Phase 1: keyword research and blog opportunity analysis for the crypto exchange AML service

**Target service:** https://clickmastersblockchaintechnologies.com/service/crypto-exchange-aml-compliance
**Data collected:** 11 December 2026
**Status:** research only. No website files were changed and no article has been written.

## Data sources and limits (read first)

| Source | Used? | Notes |
|---|---|---|
| Site crawl (522 URLs, local production build of the current working tree) | Yes | Titles, meta, H1–H3, link graph and body text for every page |
| Existing research packages: `content/crypto-exchange-aml-compliance-seo/`, `content/crypto-exchange-kyc-aml-seo/` | Yes | Competitor review, keyword map and "must not target" list from the service rebuilds |
| Google Search Console | **No** | Not connected. **No impressions, clicks, CTR or positions are reported, and none are estimated.** |
| Owner-supplied GSC query files (`content/gsc-keywords/*.md`, 51 files) | Checked | **None contains an AML, KYC, KYT, sanctions, Travel Rule or monitoring query** |
| Keyword tool (volume, difficulty, CPC) | **No** | Ubersuggest is not authorized. Every metric below says **Not available** |
| Live SERP checks | Yes | 15 web searches (US, standard mode). These approximate Google results but are not a rank tracker. People Also Ask boxes and related searches are not returned by the tool. Question keywords come from competitor FAQs and search result titles instead |
| Competitor pages read in full | 5 | TRM Labs, Sumsub, SEON, Chainlink, Elliptic (2020). Refused by automated fetch: AUSTRAC (403) and an Elliptic gated page (403); Crowe returned 404 |

---

## 1. Website keyword audit

### Pages that already target AML, KYC and compliance intent

| URL | Words | Primary keyword (owner) | Covers | Notes |
|---|---|---|---|---|
| `/service/crypto-exchange-aml-compliance` | 3,571 | **crypto exchange AML compliance** | US rules, 2025–26 changes, engine architecture, deposit/withdrawal screening, **"Transaction Monitoring Rules for Crypto Exchanges" (H2)**, **Travel Rule (H2)**, **SAR case management (H2)**, who does what, enforcement, 10 FAQs (KYT vs KYC, SAR threshold, Travel Rule threshold, CTRs, build vs buy, GENIUS Act, fixing an existing setup) | Commercial service page. 29 inbound links. Secondaries: crypto exchange transaction monitoring, Travel Rule compliance for crypto exchanges, crypto sanctions screening, KYT, SAR case management, crypto AML software (build vs buy), crypto exchange AML requirements US |
| `/service/crypto-exchange-kyc-aml` | 4,437 | crypto exchange KYC | Onboarding, tiers, KYB, deepfakes, biometrics, sanctions match at onboarding | Owns all KYC and identity verification terms |
| `/service/crypto-exchange-regulatory-strategy` | 530 | crypto exchange license / regulatory roadmap | FinCEN MSB registration, AML program, state licensing | Thin legacy page (no FAQ markup). Owns licensing terms |
| `/service/crypto-exchange-development` | 6,678 | crypto exchange development company | Has H2 "KYC/AML and Compliance Integrations" | Pillar. Links to both AML services |
| `/glossary/regulatory-glossary` | 1,008 | blockchain regulatory glossary | Short definitions of AML, BSA, FinCEN, OFAC, MSB | Definitions only |
| `/news/us-stablecoin-legislation` | — | GENIUS Act | Stablecoin law | Owns GENIUS Act |
| `/listicles/us-blockchain-regulations-complete` | — | US blockchain regulations | Regulation overview | Owns the broad regulation query |
| `/howto/how-to-set-up-blockchain-monitoring` | — | blockchain monitoring (infrastructure) | Node and contract monitoring, not AML | Links to the AML service |
| `/service/crypto-tax-reporting-integration` | 4,509 | crypto tax reporting / 1099-DA | Tax, not AML | Related exchange compliance |

**Blog section (`/blogs`, 7 posts):** what is blockchain development, how to build a blockchain application, cost factors, blockchain vs traditional software, how blockchain is transforming industries, how to choose the right blockchain. **There is no AML, compliance or crypto-exchange article.**

### Keyword-to-URL map (current owners)

| Keyword theme | Owner URL | A new article may target it? |
|---|---|---|
| crypto exchange AML compliance, crypto AML compliance (commercial) | `/service/crypto-exchange-aml-compliance` | **No** |
| crypto exchange transaction monitoring (system/vendor intent) | AML service (H2) | **No** as a primary. An article may go deeper on *red flags and rule design* and link to it |
| Travel Rule compliance for exchanges, US threshold | AML service (H2 and FAQ) | **No.** Strengthen the service instead |
| SAR case management, SAR threshold | AML service (H2 and FAQ) | **No** as a primary. An article may reference it |
| KYT definition, KYT vs KYC | AML service (FAQ) | Partly: a full explainer is possible but overlaps |
| crypto AML software, build vs buy | AML service (FAQ) | **No** |
| crypto exchange KYC, identity verification | `/service/crypto-exchange-kyc-aml` | **No** |
| crypto exchange license, MSB registration, BitLicense | `/service/crypto-exchange-regulatory-strategy` | **No** |
| GENIUS Act | `/news/us-stablecoin-legislation` | **No** |
| crypto AML red flags, suspicious activity indicators | **none** | **Yes: unowned** |
| blockchain analytics (how clustering and risk scores work) | **none** | Yes: unowned |
| Chainalysis vs Elliptic vs TRM | **none** | Yes, but it belongs in `/comparison` |
| false positives in crypto monitoring | **none** | Yes: unowned |

### Internal linking around the AML service today

- **Inbound (29):** service hub and pagination, crypto exchange development, KYC service, regulatory strategy, tax reporting, payment gateway, exchange sub-pages (microstructure, customer support), cost guide, FinTech industry page, three exchange comparisons, the exchange FAQ, `/howto/how-to-set-up-blockchain-monitoring` and two case studies.
- **Outbound:** KYC service, regulatory strategy, matching engine, cold storage, key management, due diligence tool, audit process, post-launch support, cost guide, exchange development, start-an-exchange how-to, stablecoin news, regulatory glossary.
- **Gap:** no informational page feeds the service with people who are *learning* about AML detection. Every inbound link comes from another commercial or exchange page.

---

## 2. GSC findings

**Search Console is not connected, so there is no GSC data for this research.** No impressions, clicks, CTR, positions, query-to-page relationships, 3-month or 12-month trends were available, and none are estimated here.

The owner-supplied query files (`content/gsc-keywords`, 51 pages) contain **no AML-related query**. That is consistent with the AML service page being new (rebuilt in December 2026). It does not show that there is no demand.

**When GSC is connected,** re-check this decision with the following filters:
- queries containing aml, kyt, travel rule, sanction, screening, red flag or suspicious, on `/service/crypto-exchange-aml-compliance` and `/service/crypto-exchange-kyc-aml`;
- positions 5–20;
- high impressions with low CTR.

---

## 3–7. Keyword lists

All keywords come from live SERP titles and snippets, competitor headings and FAQs, and regulator document titles. **None has measured volume.**

### 3. Primary keyword candidates (one per cluster)

crypto exchange AML compliance (service, already owned) · **crypto AML red flags** · crypto transaction monitoring · KYT (know your transaction) · crypto wallet screening · crypto sanctions screening · crypto AML software · crypto Travel Rule · crypto suspicious activity report · crypto exchange AML requirements · crypto transaction monitoring rules

### 4. Secondary keywords

cryptocurrency money laundering red flags · virtual asset red flag indicators · FATF red flags virtual assets · FinCEN CVC advisory red flags · crypto suspicious activity indicators · crypto transaction monitoring rules · crypto AML monitoring scenarios · blockchain analytics · wallet risk score · OFAC crypto wallet addresses · VASP Travel Rule · SAR filing crypto exchange · false positives transaction monitoring · Chainalysis alternatives

### 5. Long-tail keywords

red flags of money laundering in cryptocurrency · how do crypto exchanges detect money laundering · what are red flags for suspicious crypto transactions · FATF red flag indicators for virtual assets · crypto transaction monitoring rules examples · how to detect chain hopping · how to detect mixer exposure crypto · peel chain detection · structuring crypto transactions below reporting threshold · unhosted wallet risk indicators · how is a crypto wallet risk score calculated · how to reduce false positives in crypto transaction monitoring · how to search OFAC list for crypto address · when does a crypto exchange have to file a SAR · Chainalysis vs Elliptic vs TRM Labs

### 6. Semantic and related terms

typology · exposure (direct and indirect) · hop count / proximity · clustering / attribution · co-spend heuristic · mixer / tumbler · privacy coin · chain-hopping · bridge · peel chain · structuring · layering · rapid in-and-out · dormant account · unhosted (self-hosted) wallet · high-risk VASP · darknet market · ransomware · pig butchering / investment scam · sanctions evasion · SDN list · blocking report · alert triage · case management · back-testing · alert-to-SAR conversion · risk-based approach · know/suspect standard · MSB · BSA · 31 CFR 1022.320 · FATF Recommendation 15/16 · Wolfsberg

### 7. Question-based keywords

From competitor FAQs, SERP titles and regulator documents:

- What are the red flags of money laundering in cryptocurrency?
- How do crypto exchanges detect suspicious activity?
- Is one red flag enough to file a SAR?
- What is the SAR threshold for a crypto exchange?
- What are transaction monitoring rules, scenarios and alerts?
- What is a false positive AML alert?
- What is the difference between transaction monitoring and blockchain analytics?
- What is the difference between wallet screening and transaction monitoring?
- What suspicious activity patterns should trigger a SAR in crypto?
- How is a crypto wallet risk score calculated?
- What is chain-hopping?
- What is a peel chain?
- Can you search the OFAC list for a crypto address?
- What is KYT, and how is it different from KYC?

---

## 8. Search intent classification

| Keyword group | Intent | Who searches | Fit |
|---|---|---|---|
| crypto exchange AML compliance / systems | Commercial | Exchange founders, CTOs, compliance leads | Service page (owned) |
| crypto AML software, KYT software, Chainalysis vs Elliptic vs TRM | Commercial investigation | Compliance leads choosing vendors | Vendor SERP; comparison page possible |
| crypto AML red flags, suspicious activity indicators | Informational (professional) | Compliance analysts, MLROs, BSA officers, founders building a program | **Open; fits a blog** |
| crypto transaction monitoring rules / scenarios | Informational → commercial | Compliance leads, engineers | Partly owned by the service H2 |
| what is KYT / wallet screening / blockchain analytics | Informational (definitional) | Newcomers, students, analysts | Vendor glossaries dominate |
| Travel Rule, SAR filing, OFAC screening | Informational / regulatory | Compliance officers | Service sections plus regulator pages |
| crypto exchange AML requirements US | Informational / regulatory | Founders, counsel | Service H2 plus law firms |

---

## 9. Keyword metrics table

**Measured metrics:** none were available, so volume, difficulty and CPC are **Not available** for every keyword. The SERP and relevance columns are **qualitative judgements** from the 11 Dec searches, not metrics.

| Keyword | Volume | KD | CPC | Intent | SERP competition (observed) | Ranking opportunity (judgement) | Business relevance (judgement) |
|---|---|---|---|---|---|---|---|
| crypto exchange AML compliance | Not available | Not available | Not available | Commercial | Vendors (Elliptic, Sumsub, BlockSec), advisory firms (Grant Thornton), agencies (PixelPlex) | Owned by the service | Very high |
| crypto AML red flags | Not available | Not available | Not available | Informational | Regulators (FATF PDF, FinCEN 2019 PDF, AUSTRAC), Elliptic (2020 blog plus gated pages), Crowe, Medium | **Medium–high:** top results are PDFs, dated pages or lists without detection guidance | High |
| crypto transaction monitoring | Not available | Not available | Not available | Informational / commercial | SEON, Chainlink, Sumsub docs, TRM, Elliptic, Scorechain, Coinbase | Low–medium: vendor-saturated | High |
| crypto transaction monitoring rules | Not available | Not available | Not available | Informational | Sumsub (Oct 2026, fiat-centric), SEON, Elliptic programmatic pages, YouVerify, Sanction Scanner | Medium: no crypto-specific rule guide | High |
| KYT / know your transaction | Not available | Not available | Not available | Informational | TRM, Coinbase, Scorechain, PixelPlex, Sardine, Elliptic | Low: glossary-saturated | Medium |
| crypto wallet screening | Not available | Not available | Not available | Informational / commercial | Elliptic, Flagright, TRM, Scorechain, Shufti Pro, Circle docs | Low | Medium |
| crypto sanctions screening / OFAC crypto address | Not available | Not available | Not available | Informational / regulatory | **OFAC FAQ pages**, Elliptic, law firms | Low (official source wins) | Medium |
| crypto AML software | Not available | Not available | Not available | Commercial investigation | Vendors and software directories (Scorechain, TRM, SourceForge, Capterra) | Low | High |
| crypto Travel Rule | Not available | Not available | Not available | Informational / regulatory | Sumsub, Elliptic, Hacken, Jersey FSC, Cointelegraph | Low–medium | Medium (covered on service) |
| crypto SAR filing | Not available | Not available | Not available | Informational / regulatory | Elliptic (many pages), FinCEN PDFs, Thomson Reuters | Medium | Medium (covered on service) |
| Chainalysis vs Elliptic vs TRM | Not available | Not available | Not available | Commercial investigation | CB Insights, Spark, Scorechain, AMLBot, Elliptic (self-interested), TrustRadius | Medium: comparisons are vendor-biased with conflicting figures | High |
| crypto wallet risk score | Not available | Not available | Not available | Informational | Elliptic, Sumsub docs, GetBlock docs, patents | Medium | Medium |
| reduce false positives crypto monitoring | Not available | Not available | Not available | Informational (operational) | Almost entirely Elliptic (blog plus programmatic pages) | Medium | Medium–high (existing exchanges) |
| blockchain analytics clustering | Not available | Not available | Not available | Informational (technical) | Elliptic programmatic pages, UCL and arXiv papers | Medium | Medium |

**SERP observation worth noting:** Elliptic publishes large numbers of machine-generated "corpus" pages (URLs like `/corpus/gen-3641/...`) that rank on many of these queries. They are thin and repetitive; a well-sourced, specific human article competes well against them.

---

## 10. Competitor analysis

Five pages were read in full on 11 December 2026, plus the 10 pages assessed in the AML service's own package (`content/crypto-exchange-aml-compliance-seo/02-competitor-research.md`).

| Competitor page | Title / H1 | Words | Fresh | Audience | External references | FAQ | Strengths | Fails to explain |
|---|---|---|---|---|---|---|---|---|
| [TRM Labs: build a crypto transaction monitoring program](https://www.trmlabs.com/resources/blog/how-financial-institutions-can-build-a-strong-crypto-transaction-monitoring-program) | "How Financial Institutions Can Build a Strong Crypto Transaction Monitoring Program" | ~3,000 | Published 8 Jul 2026, modified 17 Nov 2026 | Banks, VASPs, exchanges, BSA officers | FATF R.16, FATF 2021 guidance, FinCEN (314(b)), OFAC, MiCA, AMLR, FCA | 5 | Best investigation workflow (5-step triage); strongest tuning and governance; most crypto typologies (peel chains, bridge-hopping, direct vs indirect exposure, daily rescreening) | No numeric parameters; no FATF 2020 or FinCEN 2019 red-flag mapping; no MSB SAR rule (31 CFR 1022.320); product in every section |
| [Sumsub: AML transaction monitoring rules](https://sumsub.com/blog/aml-transaction-monitoring-rules-scenarios/) | "Building Effective AML Transaction Monitoring Rules" | ~3,000–3,500 | 12 Oct 2026, modified 13 Nov 2026 | Fintech compliance teams, MLROs | FATF, EU AMLR/AMLA, FinCEN, UK MLR, FINTRAC, AUSTRAC, MAS, OFAC | 4 | Concrete rule-building and calibration steps (back-testing, segmentation, alert-to-SAR tracking) | **Fiat-centric:** no mixer, hop, bridge, peel-chain or unhosted-wallet rules; bank SAR rule only |
| [SEON: crypto transaction monitoring](https://seon.io/resources/cryptocurrency-transaction-monitoring/) | "What Is Crypto Transaction Monitoring? Tracing Risk Across Blockchains" | ~2,000 | Updated 15 Apr 2026 | Exchanges, wallet providers | Kroll, Europarl, Bloomberg; FATF, OFAC, MiCA and BSA named but not linked | 5 | Names crypto typologies (mixers, chain-hopping, peel chains, round numbers, new-wallet bursts, unhosted wallets); lists data inputs including device and IP | No thresholds or rule logic; loose regulatory claims; heavy marketing |
| [Chainlink: crypto transaction monitoring](https://chain.link/article/crypto-transaction-monitoring) | (title equals the meta description) | ~1,000 | Updated 6 Feb 2026 | Institutions, Web3 developers | None to regulators | 0 | The only hop-count risk example; on-chain enforcement ideas | No AML rule design, alert review or SAR; conflates on-chain enforcement with AML monitoring |
| [Elliptic: FATF crypto red flags report](https://www.elliptic.co/blog/the-fatfs-crypto-red-flags-report) | "The FATF's Crypto Red Flags Report: Three Ways Your Compliance Team Can Leverage Blockchain Analytics" | ~1,700 | **22 Oct 2020** | Compliance teams | FATF 2020 report, FinCEN, RUSI | 0 | Explains three FATF lessons (weak-AML VASPs, mixers, privacy coins) | **Six years old**; product features instead of process; no thresholds, Travel Rule, unhosted wallets, or anything after 2020 |

**Regulator sources that rank on "crypto AML red flags"** (primary references for the article, not competitors to imitate):
- [FATF red-flag handout (PDF)](https://www.fatf-gafi.org/content/dam/fatf-gafi/brochures/Handout-Red-Flags-VA-Financial-Non-Financial.pdf)
- [FinCEN 2019 CVC advisory (PDF)](https://www.fincen.gov/sites/default/files/advisory/2019-05-10/FinCEN%20Advisory%20CVC%20FINAL%20508.pdf)
- [AUSTRAC indicators for digital currency](https://www.austrac.gov.au/business/how-comply-guidance-and-resources/guidance-resources/indicators-suspicious-activity-digital-currency-cryptocurrency-sector)

These pages are authoritative but are lists or PDFs, and none explains detection.

**What competitors explain well:** what monitoring is; typology names; vendor selection criteria; investigation steps (TRM); rule calibration in general (Sumsub).

**Gaps none of them covers:**
1. A mapping from the **regulators' red flags** (FATF 2020, FinCEN 2019) to **specific detection logic**.
2. For each flag: what **data** it needs (on-chain exposure, KYC profile, device/IP, Travel Rule message, internal ledger) and who reviews the alert.
3. Crypto-specific rule *structure*: trigger, lookback window, threshold set by compliance, exclusions and severity. This applies to mixer exposure, bridge hops, peel chains, dormant reactivation and unhosted-wallet patterns.
4. **The US MSB SAR rule** (31 CFR 1022.320: $2,000 threshold, 30-day deadline). Every competitor read omits it or gives only the bank rule.
5. A worked path: **red flag → rule → alert → case → SAR or documented no-file decision**.
6. Freshness: the most specific red-flag article ranking is from 2020.

---

## 11. Keyword clusters

| # | Cluster | Primary | Secondary | Long-tail | Intent | Existing target URL | Recommended content type | Internal link destination |
|---|---|---|---|---|---|---|---|---|
| 1 | Crypto exchange AML compliance | crypto exchange AML compliance | crypto AML compliance, AML for crypto exchanges | crypto exchange AML compliance system | Commercial | `/service/crypto-exchange-aml-compliance` | Service page (exists) | — (this is the money page) |
| 2 | Crypto transaction monitoring | crypto exchange transaction monitoring | crypto transaction monitoring rules, monitoring scenarios | crypto transaction monitoring rules examples | Commercial / informational | Service H2 | Keep on the service; the blog covers the rule detail via red flags | AML service |
| 3 | KYT and blockchain analytics | KYT | know your transaction, blockchain analytics, clustering, wallet risk score | how is a wallet risk score calculated | Informational | Service FAQ (KYT vs KYC) | Future explainer: "Blockchain analytics: clustering, risk scores and their limits" | AML service |
| 4 | Crypto wallet screening | crypto wallet screening | wallet screening vs transaction monitoring | screen a wallet before withdrawal | Informational | Service H2 "Screening Deposits and Withdrawals" | Strengthen the service section | AML service |
| 5 | Sanctions screening | crypto sanctions screening | OFAC crypto addresses, SDN list crypto | how to search OFAC list for crypto address | Informational / regulatory | Service H2 | Strengthen the service; cite OFAC FAQ 1626 | AML service |
| 6 | AML software and automation | crypto AML software | Chainalysis vs Elliptic vs TRM, build vs buy | Chainalysis alternatives | Commercial investigation | Service FAQ (build vs buy) | Future `/comparison` page (neutral, sourced) | AML service |
| 7 | Travel Rule | crypto Travel Rule | VASP Travel Rule, US $3,000 threshold, EU zero threshold | travel rule unhosted wallets | Informational / regulatory | Service H2 and FAQ | Strengthen the service | AML service |
| 8 | **Suspicious activity detection** | **crypto AML red flags** | cryptocurrency money laundering red flags, virtual asset red flag indicators, crypto suspicious activity indicators, FATF/FinCEN red flags | how do crypto exchanges detect money laundering; is one red flag enough to file a SAR | **Informational (professional)** | **None** | **New blog article (selected)** | AML service, KYC service |
| 9 | Exchange regulatory requirements | crypto exchange AML requirements US | FinCEN MSB, BSA, SAR threshold | does a crypto exchange need to register with FinCEN | Informational / regulatory | Service H2 plus `/service/crypto-exchange-regulatory-strategy` | Expand the thin regulatory strategy page (530 words) rather than write a blog | Regulatory strategy, AML service |
| 10 | AML system architecture and implementation | crypto AML system architecture | build AML monitoring system, rules engine, case management | crypto transaction monitoring architecture | Commercial / technical | Service H2 "How an Exchange AML Compliance Engine Fits Together" | Keep on the service | AML service |

---

## 12. Keyword cannibalization report

| Proposed keyword | Conflicts with | Verdict |
|---|---|---|
| crypto exchange AML compliance | AML service (primary) | **Do not target in a blog.** The service keeps its commercial focus |
| crypto exchange transaction monitoring | AML service H2 | Do not target as a primary. The blog uses "transaction monitoring rules" only as supporting text under red flags, and links to the service with a descriptive anchor |
| Travel Rule, SAR filing, sanctions screening, wallet screening | AML service H2s and FAQs | **Strengthen the service instead** of creating articles |
| KYT, KYT vs KYC | AML service FAQ | Only a deeper analytics explainer later; no standalone "what is KYT" page |
| crypto AML software, build vs buy | AML service FAQ | Comparison page later, not a blog |
| crypto exchange license / MSB / FinCEN registration | Regulatory strategy page | Expand that page, not a blog |
| crypto exchange KYC | KYC service | No |
| **crypto AML red flags** | **Nothing on the site** | **Safe: distinct informational intent** |
| crypto AML red flags (glossary) | `/glossary/regulatory-glossary` defines AML only | No overlap |

**Pages to strengthen instead of writing new content:**
- `/service/crypto-exchange-regulatory-strategy` (530 words, legacy template)
- the AML service's sanctions and Travel Rule sections, when GSC shows queries for them

---

## 13. Content gap analysis

| Gap | Evidence | Who fills it best |
|---|---|---|
| Regulator red flags mapped to detection rules, data and review | None of the 5 competitors read does it; regulator pages are lists or PDFs; the best vendor article is from 2020 | **New blog: crypto AML red flags** |
| US MSB SAR rule in practice (31 CFR 1022.320) | Missing from all competitors read; the service covers it only as one FAQ | Blog section, linking to the service's SAR section |
| Crypto-specific rule structure (mixer exposure, bridge hops, peel chains, dormant reactivation, unhosted wallets) | Sumsub is fiat-only; SEON, TRM and Chainlink name typologies but give no structure | Blog section |
| Neutral analytics vendor comparison | Comparisons are vendor-written or aggregator pages with conflicting figures | Future `/comparison` page |
| How clustering and risk scores work and fail | Elliptic programmatic pages and academic papers only | Future blog |
| False-positive reduction for exchanges | Almost entirely Elliptic | Future blog |
| Thin regulatory roadmap page | 530 words, no FAQ markup | Rebuild the existing page |

---

## 14. Top 10 blog topic candidates (ranked)

Demand cannot be measured, so ranking weighs SERP openness, intent distinctness, business relevance and how well the site's existing pages support the topic.

| Rank | Proposed title | Primary keyword | Secondary keywords | Intent | Audience | Business relevance | Overlap with existing content | Internal link opportunity | Priority and reasoning |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Crypto AML Red Flags: How Exchanges Turn FATF and FinCEN Indicators Into Monitoring Rules** | crypto AML red flags | virtual asset red flag indicators, crypto suspicious activity indicators, crypto transaction monitoring rules, FATF red flags virtual assets | Informational (professional) | Compliance officers, MLROs, founders building a program, exchange engineers | High: the reader is the person who specifies or buys the monitoring system | **None.** The service covers rules at system level only | Strong: service (monitoring, SAR), KYC service, regulatory strategy, glossary | **Highest.** Unowned intent; the SERP's best specific article is six years old; the regulators' lists are PDFs; it fills the biggest gap (flag → rule → SAR) |
| 2 | Blockchain Analytics Explained: Clustering, Risk Scores and Where They Go Wrong | blockchain analytics | wallet risk score, clustering heuristics, KYT | Informational (technical) | Compliance analysts, engineers | Medium–high | Light (service FAQ on KYT) | Service, wallet pages | High: open SERP (programmatic pages and papers). Less directly tied to buying |
| 3 | How to Reduce False Positives in Crypto Transaction Monitoring | reduce false positives crypto transaction monitoring | alert tuning, alert triage | Informational (operational) | Compliance ops at live exchanges | High for "fix our setup" leads (service FAQ) | None | Service FAQ "Can you fix our existing monitoring setup?" | High, but the audience is narrower (existing exchanges) and demand is probably lower than for red flags |
| 4 | Chainalysis vs Elliptic vs TRM Labs: Choosing a Blockchain Analytics Provider | chainalysis vs elliptic vs trm labs | Chainalysis alternatives, crypto AML software | Commercial investigation | Compliance leads choosing vendors | Very high | Service FAQ build vs buy | Service | High value but **belongs in `/comparison`**. Needs verified neutral data (pricing is not public), so it is riskier to write accurately |
| 5 | Wallet Screening vs Transaction Monitoring vs KYT: What Each Control Does | wallet screening vs transaction monitoring | KYT, KYC vs KYT | Informational (definitional) | Newcomers, founders | Medium | Overlaps the service KYT FAQ | Service | Medium: glossary-saturated SERP; overlaps |
| 6 | Chain-Hopping and Bridges: How Exchanges Trace Cross-Chain Laundering | chain hopping crypto | cross-chain laundering, bridge risk | Informational (technical) | Investigators, engineers | Medium | None | Service, bridge architecture page | Medium: niche; better as a deep section of topic 1 first |
| 7 | OFAC Sanctions Screening for Crypto Addresses: A Practical Guide | OFAC crypto address screening | SDN list crypto, sanctions screening | Informational / regulatory | Compliance officers | Medium–high | **Overlaps the service screening H2** | Service | Medium–low: OFAC's own FAQ ranks; strengthen the service instead |
| 8 | Crypto Travel Rule: US $3,000 Rule vs EU Zero Threshold | crypto travel rule | VASP travel rule, unhosted wallets | Informational / regulatory | Compliance officers | Medium | **Overlaps the service Travel Rule H2 and FAQ** | Service | Low: cannibalization risk; strengthen the service |
| 9 | How Crypto Exchanges File a SAR: Thresholds, Deadlines and Narratives | crypto SAR filing | SAR threshold crypto, SAR narrative | Informational / regulatory | Compliance officers | Medium | **Overlaps the service SAR H2 and FAQ** | Service | Low: overlap; becomes a section of topic 1 |
| 10 | Crypto Exchange AML Requirements in the US (2026) | crypto exchange AML requirements | FinCEN MSB, BSA | Informational / regulatory | Founders, counsel | Medium | **Overlaps the service H2 and the regulatory strategy page** | Regulatory strategy | Low: rebuild the 530-word regulatory strategy page instead |

---

## 15. Final recommended blog topic

**"Crypto AML Red Flags: How Exchanges Turn FATF and FinCEN Indicators Into Monitoring Rules"**

Proposed URL: `/blogs/crypto-aml-red-flags`. The `/blogs` route already exists.

### Why this topic beats the others

- **Distinct intent from the service.** The service answers "who can build our AML system". This article answers "what are the warning signs, and how is each one detected". The two do not compete, and the reader of one is the natural reader of the other.
- **A real content gap, with evidence.**
  - Regulators publish the red flags as lists and PDFs.
  - Vendors publish typologies and product features.
  - The most specific red-flag article ranking is Elliptic's from October 2020.
  - None of the five competitors read connects a regulator red flag to data, rule logic, review and the SAR decision, and none states the US MSB SAR rule.
- **Realistic ranking potential.** The SERP mixes PDFs, a dated blog, vendor glossaries and machine-generated corpus pages. A current, well-sourced, structured HTML article can compete. That is a judgement; no difficulty metric was available.
- **The right audience.** Compliance leads, MLROs and exchange engineers are the people who specify, budget for and buy monitoring systems.
- **A natural reason to link to the service.** Every rule described needs a monitoring engine, screening, case management and a SAR workflow, which is exactly what the service page sells.
- **Why not the runners-up:**
  - Topics 7–10 would cannibalize sections the service already owns.
  - Topic 4 belongs in `/comparison` and needs pricing data that isn't public.
  - Topics 2 and 3 are strong follow-ups, but they serve narrower or less purchase-ready readers.

## 16. Recommended keywords for the article

- **Primary:** crypto AML red flags
- **Secondary:**
  - cryptocurrency money laundering red flags
  - virtual asset red flag indicators
  - crypto suspicious activity indicators
  - crypto transaction monitoring rules
  - FATF red flags virtual assets
  - FinCEN virtual currency red flags
- **Supporting terms (use where accurate):** structuring, rapid in-and-out, dormant account, mixer exposure, privacy coins, chain-hopping, bridges, peel chain, unhosted wallet, high-risk VASP, sanctions exposure (direct and indirect), Travel Rule data gaps, alert triage, SAR, 31 CFR 1022.320
- **Do not target:** crypto exchange AML compliance, crypto exchange transaction monitoring (as primary), Travel Rule compliance, crypto AML software, crypto exchange KYC. These belong to the service pages.

## 17. Proposed article outline

H1: **Crypto AML Red Flags: How Exchanges Turn FATF and FinCEN Indicators Into Monitoring Rules**

1. **Intro (about 120 words):** what a crypto AML red flag is. One flag is a reason to look, not proof. The article maps each flag to data, a rule and a review step.
2. **H2 What Counts as a Red Flag, and What Doesn't**
   - The FATF 2020 virtual-asset red-flag report and the FinCEN 2019 CVC advisory.
   - The know/suspect standard.
   - Unusual is not the same as suspicious.
3. **H2 The Red Flags, Mapped to Detection.** The core table: category, indicator, source (FATF/FinCEN), data needed, detection logic, first reviewer action. H3 groups:
   - Transaction size and frequency (structuring, round amounts, bursts)
   - Account behavior (rapid in-and-out, dormant reactivation, loss-making conversions)
   - Anonymity (mixers, privacy coins, chain-hopping and bridges, peel chains)
   - Counterparties (high-risk or unlicensed VASPs, unhosted wallets, direct and indirect sanctions exposure)
   - Source of funds (darknet markets, ransomware, scams, stolen funds)
   - Geography and customer profile (high-risk jurisdictions, IP/KYC mismatch, inconsistent KYC, possible scam victims)
   - Travel Rule data gaps
4. **H2 Turning a Red Flag Into a Rule: A Worked Example.** Rule anatomy: trigger, lookback, threshold (set and back-tested by compliance; no invented numbers), exclusions, severity, owner, test data.
5. **H2 The Data Each Rule Needs.** On-chain analytics (exposure, hops), KYC profile, device and IP, Travel Rule messages, the internal ledger. Why missing data creates blind spots.
6. **H2 From Alert to Case to SAR**
   - Triage and investigation.
   - US MSB SAR rule: 31 CFR 1022.320, $2,000, 30 days.
   - Documenting no-file decisions.
   - OFAC blocking and reporting as a separate duty.
   - SAR confidentiality.
7. **H2 Tuning Without Hiding Risk.** Back-testing, alert-to-SAR rate, suppression rules, watching for false negatives.
8. **H2 Red Flags That Changed After 2020.** Scam and pig-butchering typologies, stablecoin flows, bridges, and FATF and FinCEN updates since 2020. Each must be verified against primary sources at writing time.
9. **H2 Common Mistakes**
   - fiat rules copied to crypto
   - direct exposure only
   - no rule documentation
   - alerts with no owner
10. **H2 FAQ (8–10 questions).** Draw from the question list in section 7: one red flag enough to file? SAR threshold for an exchange? Wallet screening vs transaction monitoring? What is chain-hopping? What is a peel chain? Can you search OFAC for a crypto address? How are wallet risk scores calculated? How do you reduce false positives?
11. **H2 Sources and How We Checked:** dated primary sources.
12. **CTA:** a short, honest bridge to the AML service ("we build the monitoring, screening and case systems; your compliance team owns the decisions").

Target length is set by coverage, not word count: probably 3,000–4,000 words, given the 2,000–3,500-word competitors and the extra mapping table. Schema: BlogPosting plus FAQPage, BreadcrumbList.

## 18. Internal linking strategy

**From the new article (outbound):**

| Anchor (vary; no repeated exact match) | Destination | Where in the article |
|---|---|---|
| crypto exchange AML compliance systems | `/service/crypto-exchange-aml-compliance` | Intro or alert-to-SAR section, plus the closing CTA |
| transaction monitoring engine / SAR case management | `/service/crypto-exchange-aml-compliance` (section anchor if available) | Worked-example and SAR sections |
| KYC and onboarding data | `/service/crypto-exchange-kyc-aml` | "Data each rule needs" |
| FinCEN registration and licensing roadmap | `/service/crypto-exchange-regulatory-strategy` | "What counts as a red flag" |
| BSA, MSB and OFAC definitions | `/glossary/regulatory-glossary` | First use of the terms |
| crypto exchange development | `/service/crypto-exchange-development` | Data section (internal ledger) |
| cross-chain bridges | `/process/cross-chain-bridge-architecture` | Chain-hopping H3 |
| GENIUS Act | `/news/us-stablecoin-legislation` | "Changed after 2020" (stablecoins) |

**To the new article (inbound, to add in Phase 2):**

| Source page | Anchor | Placement |
|---|---|---|
| `/service/crypto-exchange-aml-compliance` | crypto AML red flags mapped to monitoring rules | End of "Transaction Monitoring Rules for Crypto Exchanges" section |
| `/service/crypto-exchange-kyc-aml` | red flags in customer behavior | KYC tiers or deepfake section |
| `/service/crypto-exchange-development` | how exchanges detect suspicious activity | "KYC/AML and Compliance Integrations" H2 |
| `/blogs` hub | (card) | Automatic listing |
| `/glossary/regulatory-glossary` | AML red flags | AML entry |
| `/faqs/crypto-exchange-development-faq` | crypto AML red flags | Relevant Q |

---

## Sources (collected 11 December 2026)

**Read in full:**
- [TRM Labs program guide](https://www.trmlabs.com/resources/blog/how-financial-institutions-can-build-a-strong-crypto-transaction-monitoring-program)
- [Sumsub monitoring rules](https://sumsub.com/blog/aml-transaction-monitoring-rules-scenarios/)
- [SEON crypto transaction monitoring](https://seon.io/resources/cryptocurrency-transaction-monitoring/)
- [Chainlink crypto transaction monitoring](https://chain.link/article/crypto-transaction-monitoring)
- [Elliptic FATF red flags (2020)](https://www.elliptic.co/blog/the-fatfs-crypto-red-flags-report)

**SERP results reviewed:**
- [Elliptic transaction monitoring](https://www.elliptic.co/blockchain-basics/what-is-crypto-transaction-monitoring)
- [TRM KYT glossary](https://www.trmlabs.com/resources/glossary/know-your-transaction-kyt)
- [Coinbase KYT](https://www.coinbase.com/blog/introducing-coinbase-intelligence-crypto-compliance-at-scale)
- [Elliptic wallet screening](https://www.elliptic.co/blockchain-basics/what-is-crypto-wallet-screening)
- [Flagright wallet screening](https://www.flagright.com/insight/wallet-screening)
- [OFAC FAQ topic 1626](https://ofac.treasury.gov/faqs/topic/1626)
- [TRM AML software buyer's guide](https://www.trmlabs.com/resources/blog/crypto-aml-software-for-detecting-money-laundering-a-buyers-guide)
- [Scorechain crypto AML software](https://www.scorechain.com/resources/crypto-glossary/crypto-aml-software)
- [Sumsub Travel Rule](https://www.sumsub.com/blog/what-is-the-fatf-travel-rule/)
- [Elliptic Travel Rule](https://www.elliptic.co/blockchain-basics/what-is-the-travel-rule)
- [Jersey FSC Travel Rule note](https://www.jerseyfsc.org/industry/guidance-and-policy/travel-rule-guidance-note)
- [AUSTRAC indicators](https://www.austrac.gov.au/business/how-comply-guidance-and-resources/guidance-resources/indicators-suspicious-activity-digital-currency-cryptocurrency-sector)
- [FATF red-flag handout](https://www.fatf-gafi.org/content/dam/fatf-gafi/brochures/Handout-Red-Flags-VA-Financial-Non-Financial.pdf)
- [FinCEN 2019 CVC advisory](https://www.fincen.gov/sites/default/files/advisory/2019-05-10/FinCEN%20Advisory%20CVC%20FINAL%20508.pdf)
- [Mayer Brown Dec 2025 enforcement](https://www.mayerbrown.com/en/insights/publications/2025/12/virtual-currency-exchange-pleads-guilty-to-criminal-charges-related-to-anti-money-laundering-violations-and-pays-multi-million-dollar-fine-to-fincen)
- [WSGR AML obligations](https://www.wsgr.com/en/insights/anti-money-laundering-obligations-for-virtual-currency-companies.html)
- [crypto.news FinCEN](https://crypto.news/us/fincen/)
- [Sumsub crypto monitoring 2026 guide](https://sumsub.com/blog/guides-reports/aml-transaction-monitoring-for-crypto-a-2026-guide/)
- [Elliptic false positives](https://www.elliptic.co/blog/how-to-reduce-aml-false-positives-in-crypto)
- [Elliptic wallet risk scoring](https://www.elliptic.co/risk-scoring-gate-gate.html)
- [Sumsub wallet risk scoring docs](https://docs.sumsub.com/docs/wallet-risk-scoring)
- [UCL clustering paper](https://discovery.ucl.ac.uk/10206678/1/sec22-kappos.pdf)
- [CB Insights Chainalysis vs TRM](https://www.cbinsights.com/compare/chainalysis-vs-trm-labs)
- [Spark AML tool comparison](https://www.spark.money/tools/crypto-aml-tool-comparison)
- [Elliptic SAR guide](https://www.elliptic.co/sar-reporting-gate-gate.html)

**Not readable by automated fetch:** AUSTRAC (403), an Elliptic gated page (403), Crowe (404).
