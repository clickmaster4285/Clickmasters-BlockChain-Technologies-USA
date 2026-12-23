# Fact check and evidence: Customer Risk Rating for Crypto Exchanges

Checked 23 December 2026. Every regulatory statement in `11-page-content.md` is listed with its source and how it was checked.

## Regulatory claims

| Claim in the article | Source | Check |
|---|---|---|
| MSB AML program "shall be commensurate with the risks posed by the location and size of, and the nature and volume of the financial services provided" | 31 CFR 1022.210(b), eCFR API (up to date as of 2026-12-21) | Quoted verbatim |
| MSBs with automated systems "should integrate their compliance procedures with such systems" | 31 CFR 1022.210(d)(1)(ii) | Quoted verbatim |
| Independent review "commensurate with the risk" | 31 CFR 1022.210(d)(4): "scope and frequency of the review shall be commensurate with the risk of the financial services provided" | Shortened quote; meaning kept |
| Bank rule: "understanding the nature and purpose of customer relationships for the purpose of developing a customer risk profile" | 31 CFR 1020.210(a)(2)(v)(A) | Quoted verbatim. Similar text for broker-dealers, mutual funds and FCMs is confirmed in the 2026 proposal, which shows each program rule |
| CDD beneficial ownership rule covers "covered financial institutions" per 1010.605(e)(1): banks, broker-dealers, FCMs and IBs, mutual funds; not MSBs | 31 CFR 1010.230(f); 1010.605(e)(1) | Both checked. Consistent with the KYC service page FAQ |
| April 2026 proposal: MSB "risk assessment processes" covering "products, services, distribution channels, customers, and geographic locations"; "directing more attention and resources toward higher-risk customers and activities" | Proposed § 1022.210(b)(1)(i)–(ii), FR 2026-07033 (91 FR 18704), govinfo text | Quoted verbatim |
| Proposal published 10 April 2026; comments closed 9 June 2026; not final | Federal Register API: action "Proposed rule.", comments_close_on 2026-06-09 | Checked. No final rule found in the FinCEN document list (newest item: CDD proposal, 19 Nov 2026) |
| NY: initial risk assessment covering "activities, services, customers, counterparties, and geographic location"; annually "or more frequently as risks change"; EDD "may be required … for high risk customers" | 23 NYCRR 200.15(b) and (h), Cornell LII | Quoted verbatim |
| SAR: transaction of at least $2,000; "knows, suspects, or has reason to suspect"; within "30 calendar days after the date of the initial detection" | 31 CFR 1022.320(a)(2) and (b)(3) | Quoted verbatim |
| SAR confidentiality limits disclosure | 31 CFR 1022.320(d) | Stated generally, without a quote |
| Records required by the chapter are kept five years | 31 CFR 1010.430(d): "shall be retained for a period of five years" | Quoted. The article says rating records support required records and that counsel decides |
| OFAC: "a tailored, risk-based sanctions compliance program"; screening "at the time of onboarding"; transaction screening; geolocation | OFAC Sanctions Compliance Guidance for the Virtual Currency Industry (Oct 2021), PDF text extracted | Quoted |
| FATF Updated Guidance for a Risk-Based Approach to VAs and VASPs, October 2021 | FATF | Cited by title and date only. fatf-gafi.org returned 403 to automated fetches; no content is quoted |
| A US exchange that exchanges or transmits CVC is "generally" an MSB | FinCEN's 2019 CVC guidance; also stated on the AML service page | Hedged with "generally"; not quoted |

## Technical claims

All figures come from `code/crr.test.mjs.txt` (10 of 10 pass). The migration counts come from a seeded synthetic population and are labelled as such in the article and the image.

## Claims deliberately not made

- No search volume, difficulty or CPC.
- No recommended weights, thresholds or limits. All are labelled illustrative and set by the compliance officer.
- No real-world distribution of ratings, false-positive rate or enforcement statistic.
- No claim that the CDD rule or a "customer risk profile" requirement currently applies to MSBs.
- No claim that the April 2026 proposal is final.
- No vendor endorsements.
- No client case studies.
- No statement that OFAC liability is strict: the extracted guidance text did not contain that wording.

## Owner flags

1. A lawyer should review the regulatory table before promotion, especially the MSB versus bank distinction.
2. If FinCEN finalizes the April 2026 proposal, update the table, the FAQ answer "Is a customer risk rating required…" and the Limitations section.
