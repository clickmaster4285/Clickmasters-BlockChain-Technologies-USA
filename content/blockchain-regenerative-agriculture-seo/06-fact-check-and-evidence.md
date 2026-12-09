# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Read" = page or PDF text read directly; "Search" = confirmed from search result text naming the primary source; "Compiled" = verified by compiling.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| Verra, 31 May 2022 post: banned "creating instruments or tokens based on retired credits, as their environmental benefits have already been consumed" | https://verra.org/verra-bans-greenwashing-cryptos-using-retired-credits/ | **Read** (date and wording). Bridging context (Toucan, ~22M credits) from S&P Global, 25 May 2022 (search); page says "millions" |
| Verra Registry Terms of Use: no creating, marketing or transacting in "Related Instruments" (incl. tokens) without Verra's "express written consent", granted at its sole discretion; due diligence questionnaire, commercial assessment, bilateral agreement | https://verra.org/verra-releases-legal-due-diligence-questionnaire-for-related-instruments/ (15 Dec 2021); Verra Registry ToU October 2024 version (search) | **Read** (2021 post); ToU 2024 wording via search |
| Verra consultation on third-party crypto instruments, 3 Aug–1 Nov 2022, 71 stakeholders, summary 17 Jan 2023; no final tokenization policy found | Verra "Summary of public comments" PDF (170 pp) | **Read** (PDF extracted with pypdf). Page does not claim a final policy |
| Gold Standard: tokens of its credits "not permitted without express written consent"; consultation announced 14 Sep 2022 (closed 28 Oct 2022), updated 10 Jul 2023 | https://goldstandard.org/blog-item/gold-standard-announces-proposals-allow-creation-digital-tokens-carbon-credits | **Read** |
| Nori (Seattle soil carbon marketplace, paid farmers for regenerative practices, recorded credits on a blockchain) shut down September 2024, citing lack of voluntary carbon market demand | GeekWire, Sept 2024; AgNavigator Dec 2024; Carbon Herald; TechCrunch (Ethereum/Polygon) | Search. Funding figure not used (sources disagree) |
| ICVCM, announced 30 Oct 2025: first sustainable agriculture methodologies approved for CCP label: CAR U.S. Soil Enrichment Protocol v1.1 (conditions: Project Implementation Agreement with minimum 40-year permanence commitment; not rotational and/or intensive grazing practices) and Verra VM0042 v2.2 (any SOC technique allowed by the methodology except Digital Soil Mapping, which was not assessed) | https://icvcm.org/integrity-council-approves-first-sustainable-agriculture-methodologies-from-car-and-verra/ ; decision PDFs M45_CAR_US_SEP_v1.1_2025, M45_VCS_VM42_v2.2_2025 | **Read** (announcement). Board decision 23 Oct 2025 (search) |
| VM0042 v2.2 current; v2.1 also active; Verra consulted on major revision v3.0 in Feb–Mar 2026 (dates differ between Verra pages) | verra.org methodology pages; https://verra.org/verra-consults-on-major-revision-to-improved-agricultural-land-management-methodology-vm0042/ | Search. Page says "early 2026" |
| Soil Enrichment Protocol v1.1 adopted 31 May 2022; v2.0 in development | climateactionreserve.org/how/protocols/soil-enrichment | Search. Page does not give adoption date |
| USDA Regenerative Pilot Program announced 10 Dec 2025, $700M ($400M EQIP, $300M CSP), whole-farm plan; Secretary's description "a conservation management approach that emphasizes natural resources through improved soil health"; no widely agreed definition | https://farmpolicynews.illinois.edu/2025/12/usda-unveils-700m-regenerative-agriculture-program/ (11 Dec 2025); NRCS program page and FAQ PDF (403 to fetch; confirmed via search) | **Read** (Farm Policy News). A later NRCS state page mentions $1B for FY2027: **not used** (unverified) |
| GHG Protocol Land Sector and Removals Standard published 30 Jan 2026, effective 1 Jan 2027; v1.1 current; covers emissions and removals across the value chain | https://ghgprotocol.org/land-sector-and-removals-standard | **Read**. Page does not claim specific traceability requirements |
| ICVCM Core Carbon Principles: Tracking ("operate or make use of a registry to uniquely identify, record and track mitigation activities"), Permanence, Robust quantification, No double counting ("shall only be counted once towards achieving mitigation targets or goals") | https://icvcm.org/core-carbon-principles/ | **Read** |
| FTC Green Guides 16 CFR 260.5: (a) "competent and reliable scientific and accounting methods", do not sell the same reduction more than once; (b) disclose if reductions will not occur for two years or longer; (c) deceptive to claim reductions required by law | eCFR versioner API, title 16 part 260 §260.5 (as of 1 Nov 2026) | **Read** (full text) |
| California AB 1305 (Voluntary Carbon Market Disclosures Act), effective 1 Jan 2024: entities marketing or selling offsets in California disclose project details (protocol, verification, durability, reversal actions, data to reproduce claims) on their website, updated at least annually; penalties up to $2,500/day, cap $500,000 | Cooley alert 16 Oct 2023 (read); Morrison Foerster, Harvard Law corp-gov summaries (search). Statute page on leginfo returned 403 | Read (law firm summary). Penalties not used on page |
| USDA Strengthening Organic Enforcement: effective 20 Mar 2023, implementation 19 Mar 2024; NOP Import Certificate for each organic import shipment | https://www.ams.usda.gov/rules-regulations/strengthening-organic-enforcement ; Federal Register 2023-00702 | Search (AMS and Federal Register text) |
| USDA Greenhouse Gas Technical Assistance Provider and Third-Party Verifier Program (Growing Climate Solutions Act; 7 U.S.C. 6712): advisory council appointments announced 7 Jan 2025; program page says it will be formally established after rulemaking | https://www.ams.usda.gov/rules-regulations/greenhouse-gas-technical-assistance-provider-and-third-party-verifier-program ; usda.gov press release 7 Jan 2025 | Search. Page says "we found no final rule as of 9 December 2026" |
| Regenerative Organic Certified requires USDA Organic (or NOP-recognized equivalent) first; adds soil health, animal welfare, social fairness; Bronze/Silver/Gold; framework revision draft for public consultation 2026 | regenorganic.org framework PDFs (2023, and 2026/03 draft) | Search. Tier thresholds not used (sources conflict) |
| MrvEvidenceLog sketch compiles | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside repo | **Compiled: 0 errors, 0 warnings.** Not tested or audited; labelled on the page |
| Cost starting points: use case assessment $15,000–$30,000; focused pilot (one process, limited participants) $100,000–$200,000 total incl. audit | `data/costs.ts` (`enterprise-blockchain-cost`), rendered at `/cost/enterprise-blockchain-cost` | Copied from our own cost guide |

## Hedged statements (general, no single source)

- Soil carbon "is costly to measure, varies across a field, and can be lost again through tillage or drought"; methodologies use "uncertainty deductions, permanence commitments and buffer contributions". General features of soil carbon crediting (Verra durability pages, FAO 2024 non-permanence report, ICVCM permanence principle). No figures.
- "There is still no single legal definition of 'regenerative'" — supported by Farm Policy News ("no widely agreed-upon definition") and the absence of a federal standard; phrased as "no single legal definition".

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| Timelines "Build 3–8 weeks", "Small module: 2–4 weeks" etc. (template) | Unsourced; scope-dependent |
| "Auditable smart contract source code", "Integrations: The Graph, Alchemy…" (template) | Not specific to this service |
| "Get a quote" | Approved wording is a written scope and estimate |
| md source: `OrganicFarmCertification is SoulboundToken` | Does not compile (undefined base, `issueCredential`, `onlyAccreditedCertifier`); farm and certifier strings on-chain |
| md source: "the USDA Organic label has faced fraud accusations, and 'regenerative' remains undefined" | Unsourced framing; replaced with the sourced USDA description |
| `/carbon-credit-tokenization/` link | No such page |

## Not used

Agreena/Ztlment tokenized certificates (vendor claim, date unclear), Regen Network status, DOVU/VCH soil-sampled credits (press release), voluntary carbon market size figures, Nori funding, ROC tier thresholds, NRCS FY2027 $1B figure, AB 1305 penalty amounts.
