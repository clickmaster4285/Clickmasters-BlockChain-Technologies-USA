# Research report: Agricultural Data Platforms for Sustainability

Prepared 23 December 2026. This report covers:

- the site audit and cannibalization check;
- keyword evidence;
- the SERP and competitor review;
- the content gap and the angle chosen;
- how the technical content was verified;
- what this research could not establish.

## 1. Site audit and cannibalization

The three target service pages are content pages:

- **`/services/blockchain-regenerative-agriculture`** owns "blockchain for regenerative agriculture" and "regenerative agriculture verification". It already covers soil carbon MRV, practice evidence, an `MrvEvidenceLog` contract, credits versus insets, and the choice of ledger.
- **`/services/blockchain-development-food-safety`** owns FSMA 204 traceability, key data elements and recalls.
- **`/services/blockchain-data-marketplace-platform`** owns data licensing, access grants and compute-to-data.

Existing pages close to this topic, and what each one keeps:

| Page | Keeps | How this post differs |
|---|---|---|
| /blogs/food-provenance-tracking-blockchain | Lots, chain of custody and claims through processing; mentions the Ag Data Transparent principles briefly | No lot tracing here. This post is about farm-level evidence before a product exists |
| /blogs/blockchain-data-sharing-marketplace | Generic data spaces, catalogs, licence policies, gateways | This post covers agriculture-specific consent law, re-identification of farm aggregates, and soil comparability |
| /industries/blockchain-development-agriculture | Sector overview; keeps farm data off-chain | Linked; no overlap in depth |
| /process/blockchain-oracle-integration | How external data reaches contracts | Linked from the sensor section |

**Decision:** the brief's proposed title ("Blockchain for Regenerative Agriculture: Verifying Farm-Level Outcomes…") would compete directly with the regenerative agriculture service page for its own head terms, and it partly repeats the MRV content already on that page. The post therefore takes the **agricultural data platform** angle:

- producer consent under the new farm data ownership laws;
- evidence levels, which separate "recorded" from "verified";
- soil data comparability;
- an aggregation release gate;
- claims and credentials buyers can check.

This still covers the brief's sections A–F. The regenerative agriculture page keeps MRV, the food safety page keeps FSMA, and the marketplace page keeps licensing.

## 2. Keyword evidence

No volume tool was available and no GSC export was provided. The evidence below is presence-only autocomplete data plus Google Trends relative interest. **No volumes, difficulty or CPC figures are claimed.**

### Autocomplete: Google (US), YouTube and DuckDuckGo, 23 December 2026

30 candidates were tested.

| Candidate | Result |
|---|---|
| blockchain regenerative agriculture, blockchain agriculture sustainability, farm sustainability tracking, regenerative agriculture monitoring, agricultural sustainability data platform | No suggestions on Google, YouTube or DuckDuckGo |
| soil health data verification | No Google suggestion |
| regenerative agriculture verification | Google: itself; DDG: "regenerative agriculture certification". Owned by the service page |
| **agricultural data platform** | Google suggestions present (platform, platforms) |
| farm data platform, agri data platform | Present |
| agricultural data privacy act (of 2026), nebraska agricultural data privacy act, ag data privacy | Present |
| ag data transparent (certification) | Present |
| farm data exchange, agricultural data exchange | Present |
| regenerative agriculture data, regenerative agriculture database | Present on Google |
| soil health data, soil health dataset, soil health database | Present on Google and DDG |
| farm data management (software), agricultural data management | Present |
| sustainability data platform, digital mrv (platform), mrv agriculture, supplier sustainability data | Present |

### Google Trends (US, past 12 months, relative interest only)

| Set | Values |
|---|---|
| 1 | agricultural data 5.2 · farm data 13.0 · regenerative agriculture certification 0.0 · soil health data 0.6 · agricultural data platform 0.1 |
| 2 | farm data 13.0 · farm data ownership 0.1 · agricultural data sharing 0.0 · farm data management 0.7 · digital mrv 0.0 |

"Farm data" alone is too broad to target with one article, so it is not the primary keyword.

### Selection

- **Primary:** agricultural data platform. It has autocomplete demand, it is not owned by any page on the site, and it matches the article's angle.
- **Secondary (8):** farm data platform, agricultural data privacy act, Nebraska agricultural data privacy act, Ag Data Transparent, farm data sharing, regenerative agriculture data, soil health data, agricultural data management.
- **Long-tail (6, used as the FAQ questions):**
  - what is an agricultural data platform;
  - can blockchain verify regenerative agriculture;
  - who owns farm data in the US;
  - does aggregated farm data need the farmer's consent;
  - can soil health test results from different years be compared;
  - do farmers need a crypto wallet to use a blockchain data platform.

## 3. SERP and competitor review

Searches were run on 23 December 2026 for "agricultural data platform sustainability farm data", "farm data privacy ownership consent agricultural data platform" and "blockchain regenerative agriculture verification soil data". Pages were fetched where the site allowed it. No ranking positions are claimed.

| URL | Status | What it covers | Gap |
|---|---|---|---|
| https://uaex.uada.edu/media-resources/news/2026/november/11-03-2026-ark-ag-data-webinar.aspx | Loaded; 1,287 words; 3 Nov 2026 | Nebraska LB 525, ownership, history of the 2014 principles; aggregate data is held by vendors | No architecture; no re-identification analysis; no evidence quality |
| https://ohioline.osu.edu/factsheet/fabe-55201 | Loaded; about 2,000–2,500 words; 2018 | The 13 farm data principles, one by one | Predates every state law; no implementation |
| https://omniharmonic.github.io/web3metacrisiswiki/Capacities/Regenerative-Agriculture-and-Soil-Carbon-Markets | Loaded; about 1,000 words; Oct 2025 | Web3 and soil carbon; says a blockchain can show data was recorded, not that it is accurate | No consent, no comparability detail, no architecture or code |
| https://learn.microsoft.com/en-us/azure/data-manager-for-agri/overview-azure-data-manager-for-agriculture | Loaded; about 500 words | Azure Data Manager for Agriculture; the page says the preview retired on 1 September 2025 | Product page for a retired service |
| https://www.weforum.org/stories/food-water-and-clean-air/agriculture-has-more-data-than-ever-how-can-farmers-benefit | 403 to automated fetch | Search snippet only: data spaces, making data "useful, connected and trusted" | Not reviewed in full |
| https://www.oecd.org/en/publications/digital-governance-in-agriculture_619edd1f-en/full-report/component-9.html | 403 | Search snippet only: ownership ambiguity survey | Not reviewed in full |
| https://www.precisionfarmingdealer.com/blogs/1-from-the-virtual-terminal/post/2891-ag-data-ownership | 403 | Search snippet only | Not reviewed in full |

The blockchain results were mainly vendor press releases and short descriptive articles. They were not used as sources.

**Gap:** none of the loaded pages combines farm data consent law with:

- an implementation of consent;
- the difference between a recorded and a verified record;
- soil sampling comparability;
- re-identification of aggregates;
- credentials for claims;
- working code.

The article covers all of these.

## 4. Verification of technical content

- **Consent registry:** `code/FarmDataConsent.sol.txt`, an EIP-712 consent registry where a relayer submits the producer's signature, so the farmer needs no wallet. It is tested on Hardhat 2.26.3 with viem 2.58.15 and OpenZeppelin 5.4.0, Solidity 0.8.28.
- **Off-chain checks:** `code/agdata.mjs.txt` (aggregate release gate, soil comparability, claim check).
- **Tests:** `code/agdata.test.mjs.txt`. 6 of 6 pass. These are the figures quoted in the article:
  - recording a consent costs 83,005 gas;
  - a two-farm total is withheld;
  - a three-farm total in which one farm supplies 81.8% is withheld;
  - a balanced three-farm total (320, mean 106.67) is released;
  - comparability reasons are "depth 0-15 cm vs 0-30 cm", "method dry-combustion vs loss-on-ignition" and "sampled 158 days apart in the season (window 30)";
  - the claim check reports an expired certificate, a non-comparable soil result and an unverified practice log.
- **Release thresholds:** the values of 3 producers and 60% are presented as policy parameters, not as legal or statistical standards. The NASS disclosure page returned 403 and could not be checked, so no threshold is attributed to NASS.

To reproduce, drop the `.txt` suffixes, install `hardhat@2.26.3 viem@2.58.15 @openzeppelin/contracts@5.4.0`, put the contract in `contracts/` and the test in `test/`, and run `node --test test/agdata.test.mjs`.

## 5. What this research could not establish

- Search volumes, difficulty and CPC. These need Search Console or a paid tool.
- The exact effective date of LB 525. Sources give 17 or 18 July 2026, so the article says "mid-2026".
- The outcome of the pending bills in Iowa, Missouri and Colorado, and of federal S. 5459.
- Any environmental result. The article makes no claim about soil carbon, yields or outcomes.
