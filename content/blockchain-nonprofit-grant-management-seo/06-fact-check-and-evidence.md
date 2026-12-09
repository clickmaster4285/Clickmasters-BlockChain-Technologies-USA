# 06 — Fact-Check and Evidence

All checks 9 December 2026. "PDF read" = text extracted with pypdf (`python -I`) from the downloaded PDF and read; "Page read" = official web page fetched and read; "Search" = confirmed from search result text and the source named; "Compiled" = verified with solc. Every linked URL on the page returned HTTP 200 on 9 December 2026 except wfpusa.org, which returns 403 to scripted requests but was read through the fetch tool.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| 2024 revision of 2 CFR 200 applies to awards made on or after 1 October 2024 ("projects that start on or after") | EPA "What's New in the Uniform Grants Guidance 2024 Revision to 2 CFR 200" (https://www.epa.gov/grants/whats-new-uniform-grants-guidance-2024-revision-2-cfr-200); NEH update page (archived 12 March 2025) | Page read (EPA) + Search (NEH). the Federal Register notice could not be fetched (bot block); not cited |
| Single Audit threshold: $1,000,000 or more in federal awards expended in the fiscal year (was $750,000) | eCFR 2 CFR 200.501(a) (https://www.ecfr.gov/current/title-2/section-200.501); EPA page | **Page read**: "expends $1,000,000 or more during the non-Federal entity's fiscal year in Federal awards" |
| De minimis indirect rate up to 15% of MTDC (was 10%); entity may elect lower | eCFR 2 CFR 200.414(f); EPA page | **Page read** |
| Equipment threshold $10,000 (was $5,000) | EPA page | Page read |
| Advances limited to the minimum needed and timed to actual, immediate cash requirements; reimbursement paid within 30 calendar days of the request | eCFR 2 CFR 200.305(b)(1), (b)(3) | **Page read** (quotes: "limited to the minimum amounts needed"; "timed with actual, immediate cash requirements"; "within 30 calendar days after receipt of the payment request") |
| Pass-through entity: risk evaluation, monitoring, review of financial and performance reports, corrective action, audit finding follow-up | eCFR 2 CFR 200.332 | Page read |
| Records retained three years from submission of the final financial report | eCFR 2 CFR 200.334 | **Page read**: "retain all Federal award records for three years from the date of submission of their final financial report" |
| Final reports and liquidation within 120 calendar days after the period of performance; subrecipients 90 | eCFR 2 CFR 200.344(b), (c) | Page read |
| ASU 2016-14 (August 2016): two classes, net assets with and without donor restrictions; "donors include other types of contributors, including makers of certain grants" | https://storage.fasb.org/ASU_2016-14.pdf | **PDF read** (cover "No. 2016-14 August 2016"; glossary text quoted) |
| ASU 2018-08 (June 2018): condition requires a barrier and a right of return or right of release (958-605-25-5A); conditional contributions recognized when barriers are overcome | https://storage.fasb.org/ASU_2018-08.pdf | **PDF read** (cover "No. 2018-08 June 2018"; 958-605-25-5A quoted) |
| Schedule I: Part II for grants to domestic organizations and governments, recipients over $5,000 listed with name, EIN, IRC section, cash, noncash, valuation method, specific purpose (avoid "charitable"/"educational"); Part I line 2 monitoring description; instructions revised December 2024, continuous use | https://www.irs.gov/instructions/i990si | Page read |
| Schedule F covers grants to organizations and individuals outside the US (more than $5,000) with manner of disbursement; Part I line 2 monitoring | https://www.irs.gov/instructions/i990sf | Page read (named on page as "Schedule F", not linked) |
| Expenditure responsibility (private foundations, grants to organizations other than public charities): pre-grant inquiry, signed written agreement, full and complete reports from the grantee, reporting on the annual return | eCFR 26 CFR 53.4945-5(a)–(d) | Page read |
| OFAC Risk Matrix for the Charitable Sector: risk-based approach, useful for overseas activity; written agreement with safeguards, specific disclosure of use, existing relationship = lower risk | https://ofac.treasury.gov/media/15651/download | **PDF read** (4 pages; undated PDF) |
| OFAC lists some digital currency addresses on the SDN List; listings "not likely to be exhaustive" | https://ofac.treasury.gov/faqs/562 | Page read |
| Treasury Fiscal Service FIT with NSF: two proofs of concept tracking awards and funds from prime to subrecipients; more visibility, possible removal of some reports; legal, technical and governance obstacles; not used for actual grant payments; pilot as next step | https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain (last updated 25 February 2026) | Page read |
| World Bank FundsChain: end-to-end traceability of project funds; introduced with early adopters September 2024; global rollout from July 2025; pilot testing control of where and when funds move | https://ebizprd.worldbank.org/wfa/funds_chain.html | Page read |
| WFP Building Blocks: cash in beneficiary accounts, transactions recorded on a blockchain, paired with UNHCR iris-scan ID; used with Syrian refugees in Jordan; encrypted code instead of identity | https://www.wfpusa.org/news/blockchain-tech-helps-refugees-grocery-shop-in-conflict-zones/ (first published 23 December 2020, updated 11 February 2026) | Page read. "Among other places" supported by search results (Bangladesh, Ukraine); no figures used because wfp.org returned 403 |
| UNICEF CryptoFund launched October 2019; receives, holds and disburses bitcoin and ether; part of the Innovation Fund; invests in early-stage startups | https://www.unicef.org/innovation/stories/unicef-cryptofund (23 December 2020) | Page read |
| CryptoFund accepts USDC; invested the equivalent of over US$4 million (5.82 BTC, 2,602 ETH) | https://www.unicef.org/innovation/unicef-cryptofund-use-stablecoins-fund-innovation (undated; refers to the 2026 World Economic Forum) | Page read |
| Cost starting points: escrow / conditional payment $20,000–$48,000 total incl. audit; use case assessment $15,000–$30,000; focused pilot $100,000–$200,000 | `data/costs.ts` (`smart-contract-development-cost`, `enterprise-blockchain-cost`) | Copied from the site's cost guides; labelled as starting points |
| GrantTranches sketch | solc 0.8.28 + @openzeppelin/contracts 5.4.0 (scratch folder outside the repo, `compile-grant.js`) | **Compiled**: 0 errors, 0 warnings. Not tested or audited; labelled so |
| Legacy contract does not compile | Same toolchain, legacy code extracted from `data/services.ts` | **Compiled**: `DeclarationError: Identifier not found or not unique` at `IERC20 public usdc;` |

## Hedged statements (kept general)

- "Single Audit threshold" is stated as the rule; the date auditors first apply it (reported by state auditors as fiscal years ending on or after 30 September 2025) is not on the page, since it rests on the Compliance Supplement as summarised by secondary sources.
- "Some international programs" pay grants in stablecoins: UNICEF's CryptoFund is the named, sourced example; Circle Foundation / UNDP / WFP stablecoin pilots seen only in crypto press, not used.
- "Mixing up conditions and restrictions changes when revenue is recognized" follows from ASU 2018-08; no claim that it is a "common audit finding".

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| `FoundationGrantManager` contract | Did not compile; token never set; any caller could overwrite a grant and drain deposited funds; no return of unspent funds; one key approves and pays; purposes stored as public strings |
| "public auditability" as a goal | Grant documents and beneficiary data should not be public; replaced by hashes on the ledger and per-funder access |
| "unalterable source of truth" (Form 990 FAQ) | Overstated; a ledger proves an entry is unchanged, not correct. Replaced with a specific Schedule I answer |
| "simplify 990 documentation" | Vague; Schedule I fields and threshold now stated |
| Internal links `/blockchain-development-nonprofits/`, `/carbon-credit-tokenization/`, `/enterprise-blockchain-solutions/` | Dead paths; carbon credits unrelated |

## Not used

The Federal Register notice of the 2024 revision (federalregister.gov blocked the fetch; EPA and eCFR used instead, and no FR citation is given on the page). MITRE study (403; search-result summary only). WFP headline figures ($555 million, 25 million transactions) from wfp.org (403, not verified). The Giving Block donation figures, Form 8283 and qualified appraisal rules (reserved for the donor engagement page). GENIUS Act and stablecoin law (not needed for the page's claims).
