# Fact-check and evidence: The Grant Management Process on Blockchain

## Corrections and choices made during research
- 2 CFR 200.302 is quoted in its current wording ("amount, source, and expenditure"), not the older "source and application".
- FATF Recommendation 8 is quoted through the South African Revenue Service page, because fatf-gafi.org blocks automated access and could not be link-checked.
- WFP Building Blocks: only the published privacy statement is quoted. The article does not call it "permissioned" and does not say what beneficiaries hold, because the source page says neither. WFP's impact figures are not used.
- UNICEF CryptoFund is not cited: it is an investment fund, not a grant-tracking ledger.
- Treasury/NSF: the prototype is quoted as not facilitating real payments.
- Federal timing: CRS's reimbursement statement and 2 CFR 200.305's advance limit are cited, and escrow pre-funding of federal awards is flagged as a possible conflict.
- The accounting mapping is labelled as "to be confirmed by your accountants". It applies the ASU 2018-08 barrier-plus-right-of-release test for conditional awards.

## Claims deliberately not made
- That blockchain eliminates fraud or misallocation, gives "100% transparency", or proves impact.
- That smart contracts verify milestones or ensure compliance.
- Any cost-saving percentage, adoption figure or client result.
- Any legal, tax or accounting conclusion. A disclaimer is in the article.

## Fictional example
"Larkspur Education Fund" and its grantees are fictional. The example is labelled hypothetical, and its amounts are illustrative. The rules shown in it match the tested contract: the $25,000 two-approval threshold, budget lines, award closeout and returns of unbudgeted funds.

## Source quotes (verified 22 December 2026)

# Primary sources: grant management + blockchain/smart contracts (collected 22 Dec 2026)

Status key: VERIFIED = page/document text read directly (quote copied from fetched text). SEARCH-LEVEL = only search snippets or secondary summaries seen.

## A. US federal grants: 2 CFR 200 (Uniform Guidance), eCFR
Fetched via the official eCFR API (www.ecfr.gov HTML blocks bots). eCFR Title 2 is "up to date as of 2026-12-18"; part 200 latest amendment date in eCFR version history = 2024-10-01 (the 2024 revision). Human-readable URLs below.

- **200.302(b)(3) + (b)(5)** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.302
  - "(3) Maintaining records that sufficiently identify the amount, source, and expenditure of Federal funds for Federal awards. These records must contain information necessary to identify Federal awards, authorizations, financial obligations, unobligated balances, as well as assets, expenditures, income, and interest. All records must be supported by source documentation."
  - "(5) Comparison of expenditures with budget amounts for each Federal award."
  - (b)(4): "The recipient or subrecipient must safeguard all assets and ensure they are used solely for authorized purposes."
  - Note: current wording is "amount, source, and expenditure" (older text said "source and application of funds").
- **200.303 internal controls** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.303
  - "(a) Establish, document, and maintain effective internal control over the Federal award that provides reasonable assurance that the recipient or subrecipient is managing the Federal award in compliance with Federal statutes, regulations, and the terms and conditions of the Federal award." Aligns with GAO Green Book or COSO.
  - "(e) Take reasonable cybersecurity and other measures to safeguard information including protected personally identifiable information (PII)..."
- **200.305(b) payment** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.305
  - "payment methods must minimize the time elapsing between the transfer of funds from the Federal agency or the pass-through entity and the disbursement of funds by the recipient or subrecipient regardless of whether the payment is made by electronic funds transfer or by other means."
  - "(1) ... Advance payments to a recipient or subrecipient must be limited to the minimum amounts needed and be timed with actual, immediate cash requirements of the recipient or subrecipient in carrying out the purpose of the approved program or project."
  - (b)(3) reimbursement: "the Federal agency or pass-through entity must make payment within 30 calendar days after receipt of the payment request unless ... the request to be improper."
  - (b)(9): "must not require separate depository accounts ... However, the recipient or subrecipient must be able to account for all Federal funds received, obligated, and expended."
  - (b)(11)-(12): interest-bearing accounts unless < $250,000/yr federal funding, etc.; "may retain up to $500 per year of interest earned".
- **200.308 revisions** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.308
  - "(b) ... The recipient or subrecipient must request prior approvals from the Federal agency or pass-through entity for budget and program plan revisions in accordance with this section."
  - "(d) ... should notify the recipient or subrecipient whether the revisions have been approved within 30 days of receipt of the request."
  - (f) prior written approval list incl. "(1) Change in the scope or the objective of the project or program", "(2) Change in key personnel", "(5) The transfer of funds budgeted for participant support costs to other budget categories", "(10) A no-cost extension".
  - (i) transfers: agency may restrict transfers among direct cost categories when "(1) The Federal share of the Federal award exceeds the simplified acquisition threshold; and (2) The cumulative amount of a transfer exceeds or is expected to exceed 10 percent of the total budget, including cost share, as last approved by the Federal agency."
  - (g)(2) one-time extension "by up to 12 months"; notify "at least 10 calendar days before the conclusion of the period of performance."
- **200.332 pass-through entities** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.332
  - "(a) Verify that the subrecipient is not excluded or disqualified ... confirming in SAM.gov ..."
  - "(b) Ensure that every subaward is clearly identified to the subrecipient as a subaward" with data elements incl. UEI, FAIN, period of performance, amount obligated.
  - "(c) Evaluate each subrecipient's fraud risk and risk of noncompliance with a subaward to determine the appropriate subrecipient monitoring"
  - "(e) Monitor the activities of a subrecipient ... In monitoring a subrecipient, a pass-through entity must: (1) Review financial and performance reports."
- **200.334 record retention** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.334
  - "The recipient and subrecipient must retain all Federal award records for three years from the date of submission of their final financial report." Extended if litigation/claims/audit started before expiry.
- **200.344 closeout** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.344
  - "(b) A recipient must submit all reports (financial, performance, and other reports required by the Federal award) no later than 120 calendar days after the conclusion of the period of performance. A subrecipient must submit all reports ... no later than 90 calendar days after ..."
  - "(c) The recipient must liquidate all financial obligations incurred under the Federal award no later than 120 calendar days after the conclusion of the period of performance."
  - "(e) The recipient or subrecipient must promptly refund any unobligated funds ..."
  - "(h) The Federal agency must make every effort to complete all closeout actions no later than one year after the end of the period of performance."
- **200.346 collection** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.346
  - "Any Federal funds paid to the recipient or subrecipient in excess of the amount that the recipient or subrecipient is determined to be entitled to under the Federal award constitute a debt to the Federal Government."
- **200.501 single audit** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.501
  - "(a) ... A non-Federal entity that expends $1,000,000 or more during the non-Federal entity's fiscal year in Federal awards must have a single or program-specific audit conducted for that year ..." (threshold in effect from the 2024 revision, eCFR amendment date 2024-10-01).
- **200.1 definitions** VERIFIED. https://www.ecfr.gov/current/title-2/section-200.1
  - "Subaward means an award provided by a pass-through entity to a subrecipient for the subrecipient to contribute to the goals and objectives of the project by carrying out part of a Federal award received by the pass-through entity. It does not include payments to a contractor, beneficiary, or participant."
  - "Pass-through entity means a recipient or subrecipient that provides a subaward to a subrecipient (including lower tier subrecipients) to carry out part of a Federal program."
  - "Federal award" (1)(i): "The Federal financial assistance that a recipient receives directly from a Federal agency or indirectly from a pass-through entity ..."

## B. Accounting (FASB)
- **ASU 2018-08 (June 2018)** VERIFIED (official PDF). https://storage.fasb.org/ASU_2018-08.pdf
  - "The amendments in this Update require that an entity determine whether a contribution is conditional on the basis of whether an agreement includes a barrier that must be overcome and either a right of return of assets transferred or a right of release of a promisor's obligation to transfer assets."
  - "Conditional contributions received are accounted for as a liability or are unrecognized initially, that is, until the barriers to entitlement are overcome, at which point the transaction is recognized as unconditional and classified as either net assets with restrictions or net assets without restrictions."
  - Barrier indicator: "The inclusion of a measurable performance-related barrier or other measurable barrier."
  - Title: "Not-for-Profit Entities (Topic 958): Clarifying the Scope and the Accounting Guidance for Contributions Received and Contributions Made". Covers contributions received AND made.
- **ASU 2016-14 (August 2016), ASC 958** VERIFIED (official PDF). https://storage.fasb.org/ASU_2016-14.pdf
  - "Present on the face of the statement of financial position amounts for two classes of net assets at the end of the period, rather than for the currently required three classes. That is, an NFP will report amounts for net assets with donor restrictions and net assets without donor restrictions..."
  - Disclosure: "Composition of net assets with donor restrictions at the end of the period and how the restrictions affect the use of resources."
- fasb.org media pages returned 403; PDFs on storage.fasb.org worked.

## C. IRS
- **Form 990 Schedule I** VERIFIED. https://www.irs.gov/instructions/i990si (Revised 12/2024)
  - Part II: "Enter information only for each recipient domestic organization or domestic government that received more than $5,000 aggregate of grants or assistance from the organization during the tax year." (Part III covers individuals; triggered by Form 990 Part IV lines 21/22 and amounts >$5,000 on Part IX lines 1/2.)
- **Schedule F** VERIFIED (via WebFetch summary, short quotes). https://www.irs.gov/instructions/i990sf (Revised 12/2024)
  - Reports activities "conducted outside the United States by the organization"; Part I applies with "aggregate revenues or expenses of more than $10,000" from foreign grantmaking, fundraising, business, investments or program services.
- **Treas. Reg. 53.4945-5 expenditure responsibility (IRC 4945(h))** VERIFIED (eCFR API). https://www.ecfr.gov/current/title-26/section-53.4945-5
  - "A private foundation will be considered to be exercising 'expenditure responsibility' under section 4945(h) as long as it exerts all reasonable efforts and establishes adequate procedures: (i) To see that the grant is spent solely for the purpose for which made, (ii) To obtain full and complete reports from the grantee on how the funds are spent, and (iii) To make full and detailed reports with respect to such expenditures to the Commissioner."
  - Pre-grant inquiry: "Before making a grant to an organization with respect to which expenditure responsibility must be exercised under this section, a private foundation should conduct a limited inquiry concerning the potential grantee."
  - Written agreement: "...be made subject to a written commitment signed by an appropriate officer, director, or trustee of the grantee organization."
  - Reports: "the granting private foundation shall require reports on the use of the funds, compliance with the terms of the grant, and the progress made by the grantee toward achieving the purposes for which the grant was made."
  - "A private foundation is not an insurer of the activity of the organization to which it makes a grant."

## D. UK
- **Charity Commission CC19 "Charities and reserves"** VERIFIED (WebFetch; page last updated 16 September 2026). https://www.gov.uk/government/publications/charities-and-reserves-cc19/charities-and-reserves
  - Glossary: "Restricted funds: funds subject to specific trusts, which may be declared by the donor(s) or with their authority (eg in a public appeal) or created through legal process, but still within the wider objects of the charity."
  - Annex 2: "Restricted funds can only be used for particular purposes of a charity".
- **Charities SORP (FRS 102), SORP 2026 (October 2025), effective 1 January 2026** VERIFIED (PDF). https://charitiessorp.org/documents/d/guest/charities-sorp-2026-1
  - Two primary classes of fund: "those that are unrestricted in their use, which can be spent for any charitable purposes of a charity" and "those that are restricted in their use".
  - "2.3. The proper management and administration of individual restricted funds is essential and failure in this respect can result in charity trustees acting in breach of trust."
  - "2.4. Restricted funds are further analysed between restricted income funds and endowment funds (also known as capital funds)."
  - Published by the Charity Commission for England and Wales on behalf of the joint SORP-making body (CCEW, CCNI, OSCR).

## E. Sanctions / AML
- **OFAC FAQ 1105** VERIFIED. https://ofac.treasury.gov/faqs/1105 (released December 20, 2022)
  - "On December 9, 2022, the United Nations (UN) Security Council adopted UNSCR 2664, which establishes a humanitarian carveout to the asset freeze measure across United Nations sanctions regimes."
  - "On December 20, 2022, OFAC announced the issuance or amendment of four categories of general licenses (GLs) that support the conduct of U.S. government and humanitarian-related activities across a number of sanctions programs..."
- **OFAC recent action 20 Dec 2022** VERIFIED (short quote). https://ofac.treasury.gov/recent-actions/20221220 — GL authorizes "transactions in support of certain nongovernmental organizations' activities."
- SEARCH-LEVEL: NGO GLs exclude transfers made with knowledge the intended beneficiary is a blocked person (law-firm summaries, e.g. https://www.steptoe.com/en/news-publications/international-compliance-blog/us-treasury-implements-humanitarian-authorizations-across-sanctions-programs-to-comply-with-un-resolution.html). FAQ 1108 (https://ofac.treasury.gov/faqs/1108) said to confirm existing authorizations are not narrowed — not opened.
- **FATF Recommendation 8** SEARCH-LEVEL (fatf-gafi.org returns 403 to automated fetch). Amended R8 and Interpretive Note + updated Best Practices paper published 16 November 2023 to address misapplication leading to disproportionate measures on NPOs. URL: https://www.fatf-gafi.org/en/publications/Fatfrecommendations/protecting-non-profits-abuse-implementation-R8.html
  - Secondary government source VERIFIED (SARS, South Africa): https://www.sars.gov.za/businesses-and-employers/tax-exempt-institutions/fatf-recommendations-on-npo-sector/ — quotes R8: "Countries should apply focused and proportionate measures, in line with the risk-based approach." and IO.10 heading "Measures Do Not Unduly Disrupt Legitimate NPO Work".

## F. Privacy
- **GDPR Art. 5(1)(c)** VERIFIED. https://gdpr-info.eu/art-5-gdpr/ (official text: EUR-Lex Regulation (EU) 2016/679) — personal data shall be "adequate, relevant and limited to what is necessary in relation to the purposes for which they are processed ('data minimisation')".
- **GDPR Art. 17(1)** VERIFIED. https://gdpr-info.eu/art-17-gdpr/ — "The data subject shall have the right to obtain from the controller the erasure of personal data concerning him or her without undue delay..."
- **EDPB Guidelines 02/2025 on blockchain, Version 2.0, adopted 07 July 2026** VERIFIED (PDF). https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf
  - Para 104: "It is technically demanding and often difficult to grant the request for rectification or for erasure made by a data subject when clear text, encrypted or hashed data is recorded on a blockchain. It is therefore not advisable to register personal data in those forms on a blockchain."
  - Preceding para: EDPB "recommends looking at other tools if the strong integrity property of blockchains is not needed."

## G. Smart contract tooling
- **OpenZeppelin Contracts npm latest = 5.6.1** VERIFIED (registry.npmjs.org, package modified 2026-12-07).
- **AccessControl** VERIFIED. https://docs.openzeppelin.com/contracts/5.x/access-control — "Every role has an associated admin role, which grants permission to call the grantRole and revokeRole functions." / "AccessControl includes a special role, called DEFAULT_ADMIN_ROLE, which acts as the default admin role for all roles."
- **Pausable / ReentrancyGuard** VERIFIED. https://docs.openzeppelin.com/contracts/5.x/api/utils — Pausable: "A common emergency response mechanism that can pause functionality while a remediation is pending." ReentrancyGuard: "A modifier that can prevent reentrancy during certain functions."
- **SafeERC20** VERIFIED (short). https://docs.openzeppelin.com/contracts/5.x/api/token/erc20 — "a wrapper around the interface that eliminates the need to handle boolean return values."
- **Safe multisig** VERIFIED. https://docs.safe.global/advanced/smart-account-overview — "Safe Smart Account is a Smart Account with multi-signature functionality at its core." / "Safe's multi-signature functionality allows you to define a list of owner accounts and a threshold number of accounts..." / "Once the threshold of owner accounts have confirmed a transaction, the Safe transaction can be executed." / "Adding and removing a module requires confirmation from the required threshold of owners."

## H. Real-world examples
- **UNICEF CryptoFund** VERIFIED. https://www.unicef.org/innovation/stories/unicef-cryptofund (article dated 23 December 2020)
  - "a new financial vehicle allowing UNICEF to receive, hold, and disburse cryptocurrency"; "The CryptoFund is a pooled fund of bitcoin and ether."; "investments made through the CryptoFund are denominated in crypto". Launched October 2019; by the article date, 12 startup investments across eight countries. (It funds startups; do not describe it as a grant-tracking ledger.)
- **WFP Building Blocks** VERIFIED. https://innovation.wfp.org/project/building-blocks (no date on page; figures "since 2022")
  - "Fundamentally, Building Blocks is a collection of blockchain nodes which are computer servers independently operated by each participating organization."
  - Supports "tracking, coordination, and delivery of multiple types of assistance, including cash, food, WASH".
  - "the platform has helped avoid spending USD 324 million in unintended assistance" (incl. >USD 270 million in Ukraine) "while facilitating coordinated support for 6.3 million households."
  - "More than 160 organizations across Ukraine, Syria and Palestine used Building Blocks to align assistance"
  - "Each person is assigned to a unique blockchain account, allowing agencies to see what aid has been provided"
  - "no sensitive information, such as names, dates of birth, or biometrics, are stored anywhere on Building Blocks." / "The system uses anonymous identifiers to ensure the privacy and security of people served."
  - Page does NOT say "permissioned", "entitlements", or anything about beneficiaries holding crypto — don't claim those from this page.
- **Gitcoin quadratic funding (different model)** VERIFIED. https://gitcoin.co/mechanisms/quadratic-funding — "Quadratic funding (QF) is a capital allocation mechanism that distributes a shared matching pool to projects based on how many individual contributors they attract, not just how much money each contributor gives." (gitcoin.co/blog/quadratic-funding returned 502.)
- USAID pilots: not researched/verified — omit.

## I. Stablecoins
- **GENIUS Act** VERIFIED (govinfo, official GPO text). https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm — Public Law 119-27, S. 1582, July 18, 2025: "An Act To provide for the regulation of payment stablecoins, and for other purposes." Short title "Guiding and Establishing National Innovation for U.S. Stablecoins Act" or "GENIUS Act". (congress.gov returned 403.)

## Fetch failures
ecfr.gov HTML (bot redirect; used eCFR API), fasb.org (403; used storage.fasb.org PDFs), fatf-gafi.org (403; SARS secondary), congress.gov (403; govinfo), gitcoin.co blog (502), OFAC FAQ topic page (nav only).
