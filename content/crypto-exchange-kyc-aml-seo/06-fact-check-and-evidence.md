# 06 — Fact-Check and Evidence

**Checked:** 8 December 2026. eCFR text read through the eCFR renderer API; Federal Register documents through the Federal Register API; FinCEN alert and order PDFs downloaded and their text extracted. ilga.gov, statutes.capitol.texas.gov and app.leg.wa.gov refused connections from this environment (connection refused, not 404); their content was confirmed through other copies, as marked.

## External facts

| Claim on page | Source | Status |
|---|---|---|
| Accepting and transmitting CVC = money transmitter (MSB) | [FinCEN FIN-2019-G001](https://www.fincen.gov/resources/statutes-regulations/guidance/application-fincens-regulations-certain-business-models), issued 9 May 2019 | Verified (FinCEN page: number, date, subject) |
| MSB AML program must include procedures for "verifying customer identification" | [31 CFR 1022.210(d)(1)(i)(A)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-B/section-1022.210) | Verified, quoted. (d)(1)(iv) is the prepaid access rule, not a general CIP |
| MSBs with automated systems "should integrate their compliance procedures with such systems" | Same, (d)(1)(ii) | Verified |
| MSBs have no stand-alone CIP rule (banks: 31 CFR 1020.220) | Structure of Chapter X; 1022.210 holds the MSB identity duty | Verified by reading 1022.210; 1020.220 cited without a link |
| BSA records kept five years, accessible within a reasonable time | [31 CFR 1010.430(d)](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1010/subpart-D/section-1010.430) | Verified, quoted |
| CDD rule applies to "covered financial institutions" defined in 1010.605(e)(1) | [31 CFR 1010.230(f)](https://www.ecfr.gov/current/title-31/section-1010.230) | Verified |
| Covered FI = banks, broker-dealers, FCMs and introducing brokers, mutual funds; MSBs not listed | [31 CFR 1010.605(e)(1)](https://www.ecfr.gov/current/title-31/section-1010.605) | Verified. Page phrasing: "MSBs are not on that list … confirm with counsel" |
| Beneficial owner: 25% or more equity; one individual with significant control | 31 CFR 1010.230(d)(1)–(2) | Verified |
| BO identification records kept five years after account closed (covered FIs) | 1010.230(i)(2) | Verified (in 06 only; page uses 1010.430 for the general rule) |
| NY BitLicense CIP: verify identity "to the extent reasonable and practicable", keep records incl. name and physical address, check against OFAC SDN; EDD; foreign shell prohibition; verify identity of accountholder initiating a transaction over $3,000 | [23 NYCRR 200.15(h)(1)–(4)](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.15) (Cornell LII copy) | Verified on LII. Not re-checked on dfs.ny.gov |
| NY books and records kept at least seven years, including customer identification and verification documents | [23 NYCRR 200.12(a)](https://www.law.cornell.edu/regulations/new-york/23-NYCRR-200.12) | Verified on LII |
| FATF updated guidance for VAs and VASPs, October 2021, applies CDD to VASPs | [FATF](https://www.fatf-gafi.org/en/publications/Fatfrecommendations/Guidance-rba-virtual-assets-2021.html) | Known publication (28 Oct 2021); site returns 403 to scripted clients, as in the AML package. Mentioned as context only |
| FinCEN interim final rule of 26 March 2025 removed BOI reporting for US companies | Abstract of [FR 2026-16576](https://www.federalregister.gov/documents/2026/08/14/2026-16576/beneficial-ownership-information-reporting-requirement-revision) ("its March 26, 2025 interim final rule") | Verified via API |
| Final BOI rule 14 Aug 2026 made the US exemption permanent | Same document: type Rule, published and effective 14 Aug 2026 | Verified via API |
| NIST SP 800-63-4 final, July 2025, supersedes 800-63-3 | [CSRC](https://csrc.nist.gov/pubs/sp/800/63/4/final) (07/31/25; NIST publications DB says 1 Aug 2025) | Verified via search results from nist.gov; stated as "July 2025" |
| FIN-2026-R001, 13 Feb 2026: covered FIs may limit BO identification/verification to first account, when reliability is in question, and per risk-based CDD | [FinCEN order PDF](https://www.fincen.gov/system/files/2026-02/FinCEN-Order-CCDExceptiveRelief.pdf) | Verified from PDF text |
| CDD proposed rule 19 Nov 2026; comments close 19 Jan 2027 | [FR 2026-23614](https://www.federalregister.gov/documents/2026/11/19/2026-23614/customer-due-diligence-requirements-for-covered-financial-institutions) | Verified via API (Proposed Rule). Page says "a proposal only"; the immigration-status element of the proposal is not described on the page |
| FIN-2024-Alert004, 13 Nov 2024: rise in SARs describing deepfakes, esp. fraudulent ID documents | [FinCEN release](https://www.fincen.gov/news/news-releases/fincen-issues-alert-fraud-schemes-involving-deepfake-media-targeting-financial); [alert PDF](https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf) | Verified. **Note:** the URL in README (`…DeepFake-Alert508FINAL.pdf`, singular) returns 404; the working URL is `…DeepFakes-Alert508FINAL.pdf` |
| Red flags: altered/inconsistent photo; inconsistent documents; third-party webcam plugin or glitches/channel switching; declines MFA; reverse image matches GenAI face gallery; flagged by detection software; geographic/device mismatch; new account rapid transactions | Alert PDF p. 5–6 | Verified from PDF text (GenAI-text flag not used on page) |
| Institutions often detect deepfake documents by re-reviewing account opening documents | Alert PDF p. 3–4 | Verified |
| MFA incl. phishing-resistant MFA and live verification checks as best practices | Alert PDF p. 4 | Verified |
| SAR key term "FIN-2024-DEEPFAKEFRAUD" (field 2 and narrative) | Alert PDF p. 6 | Verified |
| OFAC blocked property reports due within 10 business days | [31 CFR 501.603(b)(1)(i)](https://www.ecfr.gov/current/title-31/section-501.603) | Verified, quoted. 501.604 (rejected transactions) also 10 business days per file 01; not re-fetched, not stated on page |
| MSB SAR threshold $2,000; CTR applies to cash over $10,000 | [31 CFR 1022.320](https://www.ecfr.gov/current/title-31/subtitle-B/chapter-X/part-1022/subpart-C/section-1022.320); 1010.311 | Verified in the AML package 06 (same day) |
| BIPA: written public retention/destruction policy; destroy when purpose satisfied or within 3 years of last interaction, whichever first; informed written consent; private right of action | [740 ILCS 14/15, 14/20](https://www.ilga.gov/legislation/ilcs/ilcs3.asp?ActID=3004&ChapterID=57) | **Verify on ilga.gov** (refused connection). Retention policy and consent confirmed through statute snippets in search results; the 3-year outer limit is from secondary sources only. Damages ($1,000 / $5,000) are not stated on the page |
| BIPA 2024 amendment: repeated collection from same person by same method = one violation | Public Act 103-0769, eff. 2 Aug 2024 | Confirmed via search results showing the current section's source note "P.A. 103-769, eff. 8-2-24" and law-firm summaries. **Verify** enrolled text |
| BIPA 25(c) exempts financial institutions subject to GLBA Title V; application to non-banks unsettled | 740 ILCS 14/25(c); [Dorsey, June 2026](https://www.dorsey.com/insights/navigating-the-financial-institution-exemption-under-the-illinois-biometric-information-privacy-act) (cases incl. 3d Cir. 2026 and a pending 7th Cir. appeal) | Exemption text confirmed via secondary copies; page says "a question for counsel" |
| Texas CUBI: inform and consent before capture; destroy within a reasonable time, no later than the first anniversary of the purpose expiring; AG civil penalty up to $25,000 per violation | Tex. Bus. & Com. Code 503.001(b), (c)(3), (d) | Verified via the texas.public.law copy; official site refused connection |
| Washington: notice and consent before enrolling a biometric identifier in a database for a commercial purpose; retention limited; AG enforcement | RCW 19.375.020, .030 | Confirmed via search result snippets of the official RCW page. **Verify** on app.leg.wa.gov |
| ISO/IEC 30107-3 is the common test standard for presentation attack detection | ISO standard | Low-risk, unlinked |

## Company claims

| Claim | Basis |
|---|---|
| Since 2014; 1,000+ projects | Approved |
| One project lead; four ways to work | Approved |
| Client owns code, data, infrastructure and provider accounts, keys | Approved (client ownership) |
| Independent audit of a frozen commit before launch (for any smart contract code) | Approved |
| Engineering firm, not a law firm or compliance provider; no filing or customer-decision role | Required disclaimer; matches the AML page |
| Identity providers named (Jumio, Onfido, Sumsub, Persona, Veriff) | "Examples … integration options, not endorsements". No integration or partnership claimed |
| KYC/AML integration from $20,000 (range $20,000–$50,000) | Copied from `data/costs.ts` (`crypto-exchange-development-cost`, "4. KYC/AML integration ($20,000–$50,000)"); labelled "starting point, not a quote" |

## Not used

Per-verification vendor prices (cost guide and `/hire` how-to quote them, unsourced), vendor conversion statistics, provider partnerships or past integrations, client names, NDA, fixed price, SLAs, 24/7, uptime, awards, ratings, team size, address, "STRATA", "compliant" as a software property, "FinCEN license".
