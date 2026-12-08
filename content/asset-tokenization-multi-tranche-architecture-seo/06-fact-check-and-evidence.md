# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. EIP pages fetched from eips.ethereum.org; the ERC-1400 issue read through the GitHub API; Centrifuge contract code and READMEs read through the GitHub API; eCFR text read through the eCFR versioner API (Title 17, issue date 4 December 2026). docs.centrifuge.io and Centrifuge's Medium returned **403** to automated clients; those points are marked.

## External facts

| Claim on page | Source | Status |
|---|---|---|
| ERC-3643 is Final; identity registry (`isVerified`), compliance contract checked on every transfer (`canTransfer`), agent roles (mint, burn, freeze), forced transfer, recovery | [EIP-3643](https://eips.ethereum.org/EIPS/eip-3643) (created 2021-07-09) | Verified (fetched) |
| ERC-7540 is Final; requires EIP-20, 165, 4626, 7575; Pending → Claimable → Claimed; requests "MUST NOT skip or otherwise short-circuit the Claim state"; users "MUST 'pull' the tokens via the Claim function"; exchange rate left to the vault implementation | [EIP-7540](https://eips.ethereum.org/EIPS/eip-7540) (created 2023-10-18) | Verified (fetched; quotes copied) |
| ERC-1400 never finalized; GitHub issue #1411 opened 13 Sep 2018, closed 11 Jun 2022 | [ethereum/EIPs#1411](https://github.com/ethereum/EIPs/issues/1411) | Verified via GitHub API (`state: closed`, dates). Matches the pillar's file 04 |
| Tinlake pools: senior token DROP, junior token TIN | Centrifuge docs and Medium (search snippets); [tinlake repo](https://github.com/centrifuge/tinlake) uses `seniorTranche` / `juniorTranche` | Code verified; the DROP/TIN names confirmed via search snippets of docs.centrifuge.io and Centrifuge's Medium (both 403). **Verify on docs.centrifuge.io** |
| Tinlake assessor: senior price = senior asset value capped at NAV + reserve; junior price = 0 when NAV + reserve < senior asset value | `src/lender/assessor.sol`, `_calcSeniorTokenPrice`, `_calcJuniorTokenPrice` (repo last pushed 17 Nov 2023) | Verified from code |
| Tinlake coordinator executes orders at epoch close within min/max senior ratio bounds; submission period when not all orders fit | `src/lender/coordinator.sol` (`seniorRatioBounds`, `submissionPeriod`, comment line 65); `assessor.sol` `minSeniorRatio` / `maxSeniorRatio` | Verified from code |
| Liquidity Pools: "Each of these tranches is a separate deployment of an ERC-7540 Vault and a Tranche Token"; tranche token is ERC-20 linked to a `RestrictionManager`; prices computed on Centrifuge | [centrifuge/liquidity-pools README](https://github.com/centrifuge/liquidity-pools) (last pushed 13 Jan 2025) | Verified (quote copied) |
| Current protocol: share classes; ERC-20 share tokens with transfer hooks; ERC-4626 and ERC-7540 vaults; ERC-7575 multi-asset | [centrifuge/protocol README](https://github.com/centrifuge/protocol) (pushed 6 Dec 2026) | Verified |
| Rule 506(b): ≤ 35 non-accredited purchasers in any 90-calendar-day period; sophistication requirement | [17 CFR 230.506(b)(2)(i)–(ii)](https://www.ecfr.gov/current/title-17/section-230.506) | Verified (text read) |
| Rule 506(c): all purchasers accredited; issuer takes reasonable steps to verify | 230.506(c)(2)(i)–(ii) | Verified |
| No general solicitation under 506(b) | 230.502(c) via 506(b)(1) | Structure verified (506(b)(1) incorporates 502); 502(c) text not quoted |
| Reg D securities cannot be resold without registration or an exemption | [17 CFR 230.502(d)](https://www.ecfr.gov/current/title-17/section-230.502) | Verified, quoted in substance |
| Rule 144 holding period: six months (reporting issuer for ≥ 90 days) / one year (otherwise), from acquisition from the issuer or an affiliate | [17 CFR 230.144(d)(1)(i)–(ii)](https://www.ecfr.gov/current/title-17/section-230.144) | Verified |
| Regulation S Category 3: debt 40-day distribution compliance period; equity one year (six months reporting issuer); no offers/sales to US persons in the period | [17 CFR 230.903(b)(3)](https://www.ecfr.gov/current/title-17/section-230.903) | Verified. Which category applies is counsel's call (page says so) |
| Regulation AB (229.1100–229.1125) governs disclosure for registered asset-backed securities | [17 CFR 229.1100(a)](https://www.ecfr.gov/current/title-17/section-229.1100) | Verified |
| OpenZeppelin `SafeERC20`, `AccessControl`, `MerkleProof.verifyCalldata` exist in Contracts 5.x | Compiled against `@openzeppelin/contracts@5.4.0` | Verified by compilation |
| Code sketch compiles | solc 0.8.28 (npm `solc`), OpenZeppelin Contracts 5.4.0, in a scratch folder outside the repo | **Verified: 0 errors, 0 warnings.** Not tested or audited; labelled so on the page |

## Definitional content (no source needed, phrased as "common" / "the documents define")

Senior/mezzanine/junior ranking; interest vs principal waterfalls; sequential vs pro rata; arrears carry-forward; reserve accounts; bottom-up loss allocation; OC and IC tests and their diversion effect; cumulative loss / delinquency triggers; events of default and acceleration; roles of servicer, trustee, calculation agent, paying agent, transfer agent. No numbers are attached to any of them.

## Company claims

| Claim | Basis |
|---|---|
| Since 2014; 1,000+ projects; US primary market | Approved |
| One project lead; four ways to work | Approved |
| Client owns code, keys and accounts | Approved |
| Independent audit of a frozen commit before launch | Approved |
| Engineering firm, not a trustee, transfer agent, broker-dealer or law firm | Required disclaimer |
| Centrifuge named as a public example; "no relationship" stated | Not a client, partner or integration claim |

## Removed from the legacy page

- "Typical target return: 12-18% IRR" / "8-12%" / "5-7%": unsourced; removed, no return figures on the page.
- "Legal structuring … typically costs 2-3x more": unsourced; removed.
- `MultiTrancheRealEstateFund` contract: undefined modifier and interface, money never moved to holders, no arrears, principal never reduced, no loss allocation; replaced by the compiled sketch.
- H1 "… Multi-Tranche Real Estate Fund": replaced; the page is not real-estate specific.
- "Sophisticated tokenized real estate funds use multi-tranche structures (similar to traditional CMBS)": unsourced generalisation; removed.

## Not used

Return or yield figures, TVL or AUM figures for Centrifuge or the market, Chainlink / Elliptic / agency descriptions, patents, prices, client names, NDA, fixed price, SLAs, 24/7, uptime, awards, ratings, team size, address, "STRATA", "compliant" as a software property.
