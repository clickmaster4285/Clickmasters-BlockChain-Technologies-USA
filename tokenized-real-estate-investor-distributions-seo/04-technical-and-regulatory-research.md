# 04 — Technical and Regulatory Research

**Date:** 17 December 2026. Each fact below is used in the article (06), with its source and verification status.

Status keys:
- **Opened (200):** the page was fetched and the claim was checked against it.
- **Search-confirmed:** the claim was confirmed through search results from the primary domain.
- **Prior package:** the claim was verified earlier in this repo's real estate tokenization research (`content/real-estate-tokenization-platform-seo/`), and the URL was re-checked today.

## Technical facts

| # | Claim in article | Source | Status |
|---|---|---|---|
| T1 | OpenZeppelin Contracts 5.0 removed `ERC20Snapshot` and `PullPayment` | [OZ v5.0.0 release notes](https://github.com/OpenZeppelin/openzeppelin-contracts/releases/tag/v5.0.0); [OZ forum](https://forum.openzeppelin.com/t/erc20snapshot-alternative-in-new-oz-library/38137) | Opened (200) + search-confirmed |
| T2 | `ERC20Votes` keeps checkpoints of voting power and requires delegation (including self-delegation) to activate checkpoints | [OZ ERC20 API 5.x](https://docs.openzeppelin.com/contracts/5.x/api/token/erc20): "requires users to delegate to themselves in order to activate checkpoints" | Opened (200), text matched |
| T3 | OZ provides `MerkleProof` verification, including multiproofs | [OZ cryptography utils 5.x](https://docs.openzeppelin.com/contracts/5.x/api/utils/cryptography) | Opened (200), `multiProofVerify` present |
| T4 | Uniswap merkle-distributor is an open-source reference | [GitHub](https://github.com/Uniswap/merkle-distributor) | Opened (200) |
| T5 | ERC-3643 defines `recoveryAddress(_lostWallet, _newWallet, _investorOnchainID)`, `forcedTransfer`, `setAddressFrozen`, `freezePartialTokens`, `pause` | [EIP-3643](https://eips.ethereum.org/EIPS/eip-3643) | Opened (200), function signatures matched |
| T6 | ERC-3643 is a Final standard | EIP-3643 | Prior package (status Final, Dec 2026) |
| T7 | Circle's stablecoin contracts include an address blacklist function | [circlefin/stablecoin-evm](https://github.com/circlefin/stablecoin-evm); explainer coverage from The Block (2020) | Opened (200) + search-confirmed. The article says "can block addresses at the contract level" without claiming any specific policy trigger |
| T8 | Record block as the tokenized equivalent of a record date | [Allium](https://allium.so/blog/corporate-actions-for-tokenized-securities/) | Opened (200). Engineering framing, not a legal rule |

## Regulatory facts (all jurisdiction-labelled in the article)

| # | Claim | Jurisdiction | Source | Status |
|---|---|---|---|---|
| R1 | SEC Corp Fin staff statement (28 Jan 2026) describes two models: the issuer integrates the ledger into ownership records, or the off-chain register stays official | US | [SEC statement](https://www.sec.gov/newsroom/speeches-statements/corp-fin-statement-tokenized-securities-012826-statement-tokenized-securities) | Prior package (verified). sec.gov returns 403 to automated requests today; the link is correct |
| R2 | Rule 506(c): general solicitation allowed; all purchasers accredited; reasonable steps to verify | US | [17 CFR 230.506 (eCFR)](https://www.ecfr.gov/current/title-17/section-230.506) | Opened (200) |
| R3 | Rule 144 resale limits | US | [17 CFR 230.144](https://www.ecfr.gov/current/title-17/section-230.144) | Opened (200) |
| R4 | Transfer agent recordkeeping rules | US | [17 CFR 240.17Ad-10 (LII)](https://www.law.cornell.edu/cfr/text/17/240.17Ad-10) | Opened (200) |
| R5 | Duties toward lost securityholders and unresponsive payees | US | [17 CFR 240.17Ad-17 (LII)](https://www.law.cornell.edu/cfr/text/17/240.17Ad-17), title "Lost securityholders and unresponsive payees" | Opened (200), title matched |
| R6 | SEC proposed transfer agent modernisation in Sept 2026 (ledger as master securityholder file under the agent's control); a proposal, not final | US | [WilmerHale, 30 Sep 2026](https://www.wilmerhale.com/en/insights/client-alerts/20260930-the-secs-transfer-agent-modernization-proposal-implications-for-onchain-recordkeeping) | Opened (200) + prior package |
| R7 | GENIUS Act signed 18 July 2025 | US | [White House fact sheet](https://www.whitehouse.gov/fact-sheets/2025/07/fact-sheet-president-donald-j-trump-signs-genius-act-into-law/) | Opened (200) |
| R8 | OCC final GENIUS Act rule issued 21 Oct 2026, effective 18 Jan 2027; BSA/AML and OFAC sanctions handled in separate rulemaking | US | [OCC NR 2026-92](https://www.occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html); [OCC Bulletin 2026-50](https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-50.html) | Opened (200) + search-confirmed. Note: NR 2026-9 is the February *proposal*, not the final rule; do not cite it |
| R9 | FINRA BrokerCheck shows broker-dealer registration | US | [BrokerCheck](https://brokercheck.finra.org) | Opened (200) |
| R10 | Partnerships issue Schedule K-1 (via Form 1065); REITs/corporations issue Form 1099-DIV | US | [IRS Form 1065](https://www.irs.gov/forms-pubs/about-form-1065); [IRS 1099-DIV](https://www.irs.gov/forms-pubs/about-form-1099-div) | Opened (200). The IRS K-1 (1065) "about" URL returned 404, so the article links Form 1065 instead |
| R11 | July 2025 Detroit court order barring rent collection at RealT-linked homes lacking certificates of compliance | US (Michigan) | [City of Detroit](https://detroitmi.gov/news/city-scores-major-win-tenants-living-troubled-real-token-properties-are-subject-sweeping-lawsuit) | Opened (200) + prior package (22 July 2025) |
| R12 | EU: MiCA covers e-money tokens; property interests fall under MiFID II and national law | EU | Named only, not detailed | General statement; links can be added from the asset-tokenization package if wanted |

## Rules applied in the article

- Blockchain is not presented as replacing legal ownership records (deed, official register).
- The article never says contracts verify income or collect rent.
- Stablecoins are presented as *changing* risk, not removing it.
- US rules are labelled "United States" and a separate "Elsewhere" paragraph warns against assuming they apply globally.
- Regulated duties are assigned to the transfer agent, broker-dealer, funding portal, custodian, counsel and accountant, never to ClickMasters.

## Re-check on publication

- GENIUS Act: effective 18 Jan 2027. After that date, change "framework" wording to past tense. Also check other regulators' final rules and the BSA/AML rulemaking.
- SEC transfer agent proposal: has it been adopted?
- ERC-3643 and OZ library versions (OZ 5.x is current as of this date).
- Detroit/RealT proceedings status.
