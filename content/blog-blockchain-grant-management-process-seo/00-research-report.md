# Research report: The Grant Management Process on Blockchain (22 December 2026)

## 1. Overlap check (existing site content)
| Existing page | Owns | How this post avoids it |
|---|---|---|
| /services/blockchain-nonprofit-grant-management | blockchain grant management, restricted funds tracking, milestone-based grant payments, grant audit trail, the US rules table, a per-grant tranche contract | Links to it (including the sanctions section) for the rules; does not repeat the rules table; its code sits one level up, at the program |
| /blogs/blockchain-grant-milestone-verification | evidence packages, reviewer quorums, disputes, the milestone state machine | Links to it for milestones and disputes; covers them in one paragraph |
| /blogs/nonprofit-grant-cost-allocation | shared-cost allocation and reconciliation | Linked; not covered |
| /services/blockchain-nonprofit-donor-engagement | donor engagement, crypto donations, receipts | Linked for donor updates |
| /services/blockchain-political-campaign-finance | blockchain campaign finance | Linked in the jurisdiction and "when worth it" sections |
| /comparison/blockchain-nonprofit-solutions | blockchain for nonprofits | Not targeted |
| /resources/blockchain-grant-funding | blockchain grants (Web3 funding) | Not targeted |

## 2. Keyword decision
- **Primary:** grant management process. It has measurable relative demand, informational intent, and no page on the site targets it.
- **Secondary:**
  - grant lifecycle
  - grant management process flow chart (the lifecycle diagram serves this)
  - grant disbursement process
  - grant tracking system
  - smart contract grant disbursement
  - transparent grant distribution
  - blockchain fund tracking
  - restricted grant funds
  - grant closeout
- **Not chosen:**
  - "blockchain grant management": owned by the service page, and Trends shows 0.
  - "blockchain for nonprofit organizations": owned by the comparison page, and Trends shows 0.
  - "nonprofit grant management software": commercial software-comparison intent; vendor SERP.

## 3. Keyword evidence (no volumes, CPC or difficulty are claimed)
Sources: Google, DuckDuckGo and YouTube autocomplete; Google Trends (US, relative interest, last-52-week average); Ethereum Stack Exchange result counts. Ubersuggest was unavailable.

| Trends set | Last-52w relative values |
|---|---|
| A | blockchain donation 6.9 · blockchain charity 6.2 · blockchain grant management 0.0 · blockchain for nonprofits 0.0 · blockchain fund tracking 0.0 |
| B | restricted funds 39.2 · grant management software 34.7 · grant disbursement 22.4 · grant management process 9.8 · grant tracking software 4.3 |
| C | grant management software 34.8 · blockchain transparency 19.0 · grant lifecycle 5.3 · blockchain for nonprofits 0.0 · smart contract escrow 0.0 |

Autocomplete (verified suggestions):
- "grant management process" → flow chart, process flow, procedures, "what is grant management process"
- "grant lifecycle" → phases, diagram, management software, and vendor product names
- "grant disbursement" → meaning, process, agreement, plus program-specific news (Nigeria, SASSA)
- "grant tracking system" → software, for nonprofits, federal
- "restricted grant" → accounting, agreement, funds, revenue recognition; "restricted funds tracking" → QuickBooks
- "blockchain donation tracking" → "blockchain based donation tracking system"
- No suggestions came back for: blockchain grant management, transparent grant distribution, automated grant disbursement, nonprofit fund transparency, donor fund tracking, charitable fund accountability.
- Ethereum Stack Exchange: "smart contract grant" 18, "blockchain grant" 10.

Qualitative reading:
- Blockchain-specific grant phrases have no measurable demand.
- Process and lifecycle terms have real, informational demand, and their SERPs hold no blockchain content.
- So the post targets the process query and brings in the blockchain angle.
- "Grant management software" is commercial and vendor-dominated, so it is mentioned only.

## 4. Content gap
The full SERP and competitor review follows below.
- No ranking page maps each stage to on-chain, off-chain, enforced or human.
- None reconciles with fund accounting (ASU 2018-08 conditional awards, releases from restriction).
- None mentions reimbursement-based federal funding (CRS) against escrow designs.
- None covers payment rails, governance of admin keys, closeout and unused funds, or exceptions.
- None says plainly that proof of payment is not proof of impact.

## 5. Code verification
- `code/GrantProgram.sol.txt` matches the article's code block (checked with diff after the build).
- 10 Hardhat tests pass: Hardhat 2.30, OpenZeppelin Contracts 5.6.1, Solidity 0.8.28.

---

# SERP and competitor research: grant management process + blockchain

Date of research: 2026-12-22. Tool: the built-in WebSearch (US) and WebFetch.

**Caveats:** The result order below is the order the search tool returned. It is NOT a verified Google rank. I have NO search volume, CPC, keyword difficulty or ranking data for any query. Anything said about intent below is a qualitative reading of the result types.

## 1. Search results (titles + URLs, in the order returned)

### "grant management process"
1. Grant Management: Process, Roles & Tips for Nonprofits (Asana): https://asana.com/resources/grant-management
2. HHS grant process: https://www.hhs.gov/grants/grants/get-ready-for-grants-management/grant-process/
3. NetSuite grant management: https://www.netsuite.com/portal/resource/articles/crm/grant-management.shtml
4. USDA FNS overview of the grants process: https://www.fna.usda.gov/fm/overview-grants-process
5. The Grant Lifecycle (Grants.gov): https://grants.gov/learn-grants/grants-101/the-grant-lifecycle
6. Steps of the grant management process (Jotform): https://jotform.com/nonprofit/grant-management
7. NetSuite grant management life cycle: https://www.netsuite.com/portal/resource/articles/crm/grant-management-life-cycle.shtml
8. Keys to Succeeding in Grant Management (Smartsheet): https://www.smartsheet.com/grant-management
9. What is grant management? (Sage US): https://www.sage.com/en-us/blog/what-is-grant-management/
10. What is Grant Management? (Blackbaud): https://www.blackbaud.com/industry-insights/glossary/what-is-grant-management
11. Grant Management Process Flow (Infor docs): https://docs.infor.com/lwsnapps/10.1/en-us/lwsncsolh/lwsngmug/spe1584458800350.html
12. Grant Management (Deltek): https://www.deltek.com/resources/articles/grant-management/
13. Strategies for streamlining the grant management process (RSM): https://rsmus.com/insights/industries/nonprofit/strategies-for-streamlining-the-grant-management-process.html
14. What is the grant process (DevelopmentAid): https://www.developmentaid.org/news-stream/post/149791/what-is-the-grant-process
15. Grant management guide (Vena): https://www.venasolutions.com/blog/grant-management-guide
Also returned: CommunityForce, Replicon, and archived HHS GrantsNet pages.
Intent reading: informational and educational. The results mix government explainers (HHS, USDA, Grants.gov) with software vendors (Asana, NetSuite, Sage, Blackbaud, Deltek, Vena, Smartsheet, Jotform) who use the term to lead into a product. No blockchain result appeared.

### "grant lifecycle"
1. The Grant Lifecycle (Grants.gov): https://www.grants.gov/learn-grants/grants-101/the-grant-lifecycle.html
2. Grants lifecycle (Australia Dept of Finance): https://www.finance.gov.au/procurement-and-grants/commonwealth-grants/grants-lifecycle
3. ACL grant lifecycle: https://acl.gov/grants/grant-lifecycle
4. CDC Life Cycle Overview: https://www.cdc.gov/grants/lifecycle-overview
5. UW Bothell Grant Lifecycle: https://www.uwb.edu/research/grant-lifecycle
6. NIFA lifecycle: https://www.nifa.usda.gov/grants/lifecycle
7. NetSuite grant management life cycle: https://www.netsuite.com/portal/resource/articles/crm/grant-management-life-cycle.shtml
8. Saylor Grant Lifecycle Timeline: https://learn.saylor.org/mod/page/view.php?id=28541
9. The Grant Lifecycle: What It Is and How to Streamline It (Submittable): https://blog.submittable.com/grant-lifecycle
10. The Grant Lifecycle: Pre-Award to Close-Out (Graduate School USA): https://www.graduateschool.edu/learn/grants-management/understanding-grant-lifecycle
11. Aplos glossary: https://www.aplos.com/glossary/grant-lifecycle
12. SmarterSelect stages: https://smarterselect.com/blog/stages-in-the-grant-lifecycle
13. Optimy glossary: https://www.optimy.com/glossary/grant-lifecycle
14. Blackbaud blog: https://blog.blackbaud.com/?p=32252
Also returned: Macalester, BMC, CGI help, FWS wiki, and IIT.
Intent reading: informational. Government and university pages dominate, with vendors after them. No blockchain result appeared.

### "grant disbursement process"
1. CRS IF12924 PDF (congress.gov): https://www.congress.gov/crs_external_products/IF/PDF/IF12924/IF12924.5.pdf
2. ITU, Making and managing disbursements: https://www.itu.int/itu-d/reports/regulatory-market/2022/09/12/making-and-managing-disbursements
3. NC Commerce JDIG disbursement guidelines: https://www.commerce.nc.gov/guidelines-disbursement-process-job-development-investment-grants-jdig/open
4. Oracle docs: https://docs.oracle.com/cd/E56917_01/cs9pbr4/eng/cs/lsfa/task_DisbursingACGandSMARTGrants-dd7b80.html
5. CPUC Disbursement of Grant Funds: https://docs.cpuc.ca.gov/published/FINAL_DECISION/138087-08.htm
6. Salesforce Trailhead, Manage Requirements and Disburse Funds: https://trailhead.salesforce.com/content/learn/modules/grants-management-tools-and-processes/manage-requirements-and-disburse-funds
7. Cal OES Grants Payment Info: https://www.caloes.ca.gov/wp-content/uploads/Recovery/Documents/8-Grants-Payment-Info.pdf
8. Understanding Federal Agency Grant Disbursement, Payment Processes, and "Freezes" (EveryCRSReport): https://www.everycrsreport.com/reports/IF12924.html
9. Global Fund funding decisions and disbursements: https://resources.theglobalfund.org/media/13814/cr_annual-funding-decisions-disbursements_op_en.pdf
10. UNDP Global Fund disbursements: https://healthimplementation.undp.org/functional-areas/financial-management/grant-implementation/revenue-management/global-fund-funding-decisions-and-disbursements/
11. fundsforNGOs, how nonprofit grant funds are disbursed: https://us.fundsforngos.org/grant-writing/how-are-nonprofit-grant-funds-typically-disbursed-and-is-there-a-timeline-for-receiving-the-money
12. Optimy Fund Disbursement: https://www.optimy.com/glossary/fund-disbursement
13. Chariot for grantmakers: https://help.givechariot.com/disbursements/for-grantmakers
Also returned: Santa Ana, Sachs Arts, Texas Ag, ACL memo, Oracle, and CNMI drawdown procedures.
Intent reading: procedural and how-to, very fragmented. Program-specific government documents dominate. No broad explainer owns the query, and no blockchain result appeared.

### "blockchain grant management"
1. MITRE, Assessing the Potential to Improve Grants Management Using Blockchain Technology: https://www.mitre.org/news-insights/publication/assessing-potential-improve-grants-management-using-blockchain-technology
2. MITRE study report PDF: https://mitre.org/sites/default/files/2021-11/prs-19-1654-MITRE-grants-mgt-blockchain-study-report.pdf
3. IGI Global, Blockchain Tokenisation in Grant Management: https://igi-global.com/chapter/blockchain-tokenisation-in-grant-management/294031
4. Treasury FM Vision, blockchain and the possible future of federal grant management: https://fmvision.fiscal.treasury.gov/blockchain-and-the-possible-future-of-federal-grant-management.html
5. Treasury FIT, Another Link in the Chain: https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain
6. Hyperledger wiki: https://wiki.hyperledger.org/x/FSL5
7. Route Fifty, Can blockchain smooth grant management?: https://route-fifty.com/emerging-tech/2019/12/can-blockchain-smooth-grant-management/298200
8. arXiv 2505.06801 (Web3 grant management platform, user research): https://arxiv.org/html/2505.06801v1
9. GovCIO, How Blockchain is Transforming Federal Grants Management: https://govciomedia.com/?p=4469
10. ACT-IAC Fed Grants PDF: https://www.actiac.org/system/files/2022-01/Direct%20Post%202%20-%20Feb%202022%20-%20Fed%20Grants.pdf
11. Nextgov, Treasury to Experiment with Blockchain for Grants Management: https://nextgov.com/emerging-tech/2020/09/treasury-experiment-blockchain-grants-management/168724
12. Medium/KTrade, Improving Grant Management with Blockchain Technology: https://medium.com/ktrade/improving-grant-management-with-blockchain-technology-f819382a0a21
13. JFMIP-24-01 (cfo.gov): https://www.cfo.gov/assets/files/JFMIP-24-01.pdf
14. The Block, BFS blockchain grant payments study: https://www.theblock.co/linked/78656/security
15. performance.gov grants innovation blockchain PDF: https://trumpadministration.archives.performance.gov/CAP/innovation-sessions/grants-innovation-block-chain.pdf
Intent reading: research and evaluation. US federal pilots from 2019 to 2023 and academic papers dominate. Almost no commercial or vendor pages appear, which is a gap for a well-sourced practitioner explainer.

### "smart contract grant disbursement"
1. EIP-7794 Grant Registry: https://eips.ethereum.org/EIPS/eip-7794
2. Chainscore Labs, launching a smart contract framework for grant disbursement: https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/automated-compliance-and-tax/launching-a-smart-contract-framework-for-grant-disbursement
3. ERC-7794: https://ercs.ethereum.org/ERCS/erc-7794
4. Chainscore, the future of grantmaking is a smart contract: https://www.chainscorelabs.com/blog/the-state-of-web3-education-and-onboarding/decentralized-science-desci/the-future-of-grantmaking-is-a-smart-contract
5. Chainscore, milestone-based grant disbursement system: https://www.chainscorelabs.com/guides/decentralized-science-desci/decentralized-research-funding/how-to-implement-a-milestone-based-grant-disbursement-system
6. Chainscore, from manual committees to autonomous contracts: https://www.chainscorelabs.com/blog/public-goods-funding-and-quadratic-voting/grant-dao-architectures/the-future-of-grant-disbursement-from-manual-committees-to-autonomous-contracts
7. Chainscore, grant disbursement tracking: https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/transparent-procurement/how-to-design-a-blockchain-solution-for-grant-disbursement-tracking
8. IGI Global chapter (same as above)
9. Chainscore, transparent public grant disbursement ledger: https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/public-fund-management/setting-up-a-transparent-public-grant-disbursement-ledger
10. Chainscore, why smart contracts will revolutionize grantmaking: https://www.chainscorelabs.com/blog/global-crypto-adoption-emerging-markets/aid-and-philanthropy-on-chain/why-smart-contracts-will-revolutionize-grantmaking
11. GitHub, blockchain developer bootcamp final project: https://github.com/ChrisStoneCSE/blockchain-developer-bootcamp-final-project
12. Chainscore, setting up smart contract based grant milestone payments: https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/public-fund-management/setting-up-smart-contract-based-grant-milestone-payments
13. Project Catalyst, automated funding: https://projectcatalyst.io/funds/9/legal-and-financial-implementations/automated-funding-4-funded-projects
14. Chainscore, why smart contracts will automate grant compliance: https://www.chainscorelabs.com/blog/decentralized-science-desci-fixing-research/bridging-web2-academia-to-web3/why-smart-contracts-will-automate-grant-compliance
15. Chainscore, why smart contract grants eliminate administrative bloat: https://www.chainscorelabs.com/blog/decentralized-science-desci-fixing-research/decentralized-funding-models/why-smart-contract-grants-eliminate-administrative-bloat
16. Chainscore, the future of the grant proposal is a smart contract: https://www.chainscorelabs.com/blog/decentralized-science-desci-fixing-research/decentralized-funding-models/the-future-of-the-grant-proposal-is-a-smart-contract
Intent reading: developer and technical. One blockchain agency (Chainscore Labs, which runs a "Free 30-min Web3 Consultation" call to action) holds roughly 11 of the 17 results. These pages are mass-produced, Web3- and DeSci-oriented, and say nothing about institutional grant administration.

### "blockchain donation tracking system"
1. arXiv 2311.03573 (DonateBlocks), PDF: https://arxiv.org/pdf/2311.03573v2 (plus duplicates /pdf/2311.03573.pdf, /abs/2311.03573v3)
2. Donation Tracking System using Blockchain (academia.edu): https://www.academia.edu/96651683/Donation_Tracking_System_using_Blockchain
3. Smart Blockchain Networks: Revolutionizing Donation Tracking in the Web 3.0: https://arxiv.org/pdf/2311.03573
4. IRJET v10i1122 (issuu): https://issuu.com/irjet/docs/irjet-v10i1122
5. Fundraising Tracking System Using Blockchain (academia.edu): https://www.academia.edu/92803256/Fundraising_Tracking_System_Using_Blockchain
6. IEEE 8943788: https://ieeexplore.ieee.org/document/8943788
7. USPTO patents 12148012 / 11682053
Intent reading: academic and student-project. Papers, theses and patents fill the results, with no commercial results. Some searchers may be students building a project, so the commercial value of this query is uncertain.

### "blockchain for nonprofits grants transparency"
1 to 19: about 17 fundsforngos.org articles (for example https://us.fundsforngos.org/articles/blockchain-for-nonprofit-transparency-a-complete-guide/, https://us.fundsforngos.org/articles/how-blockchain-can-transform-nonprofit-accountability/, https://www.fundsforngos.org/how-to-write-a-proposal/blockchain-for-donor-transparency-in-grant-proposals/), plus Dell Perspectives, Is cryptocurrency the new philanthropic frontier?: https://www.dell.com/en-us/perspectives/is-cryptocurrency-the-new-philanthropic-frontier/
20. Instrumentl, The Role of Blockchain for Nonprofits in 2025: https://instrumentl.com/blog/blockchain-for-nonprofits
Intent reading: informational. A single content farm dominates the results with thin, generic pages, which is a clear quality gap.

### "milestone based grant payments smart contract"
1. Gitcoin, Milestone-Based Funding: https://gitcoin.co/mechanisms/milestone-based-funding
2. Chainscore, grant milestone payments (same as above)
3. Chainscore, milestone-based grant disbursement system
4. Gitcoin explore, Milestone-Based: https://explore.gitcoin.co/mechanisms/milestone-based
5. Smart Invoice, Smart Grants Scope (HackMD): https://hackmd.io/@smartinvoice/Byc_HRPAh
6. Chainscore, smart contract based milestone payments (DeSci)
7. Giveth MilestoneTracker (GitHub): https://github.com/Giveth/milestonetracker
8. Chainscore, automated milestone payments for research phases
9. W3F grant application template: https://github.com/w3f/Web3-collaboration/blob/master/grants/grant_application_template.md
10. HackMD, smartinvoice: https://hackmd.io/@smartinvoice/rJFXANloh
11. Chainscore, the future of grantmaking is a smart contract
12. and 13. Gitcoin checker, Smart Invoice project pages
14. Chainscore, launching a smart contract framework
15. Chainscore glossary, milestone-based payout
Intent reading: developer and Web3 ecosystem, with low institutional relevance.

### "restricted grant funds tracking"
1. Intuit Enterprise Suite, restricted funds nonprofit accounting: https://erp.intuit.com/blog/non-profit/restricted-funds-nonprofit-accounting/
2. Aplos, grant restriction glossary: https://www.aplos.com/glossary/grant-restriction
3. Sage, nonprofit grant tracking changes: https://sage.com/en-us/blog/nonprofit-grant-tracking-changes
4. Intuit, grant financial management: https://erp.intuit.com/blog/non-profit/grant-financial-management/
5. MonkeyPod, accounting for restricted gifts: https://monkeypod.helpscoutdocs.com/article/482-learn-about-accounting-for-restricted-funds
6. Sage, what is grant accounting: https://www.sage.com/en-us/blog/what-is-grant-accounting/
7. OJP FMSC resources: https://www.ojp.gov/training-and-technical-assistance/fmsc/resources
8. Larimer County post-award accounting: https://www.larimer.gov/behavioralhealth/impact-fund/post-award/accounting
9. Boston, special revenue tracking: https://www.cityofboston.gov/auditing/grantmanagement/Spec_Rev_Track.asp
10. Harvest, grant tracking: https://www.getharvest.com/features/grant-tracking
11. CBIZ, What Not-for-Profits Need to Know About Restricted Grants: https://www.cbiz.com/Article-Details/what-not-for-profits-need-to-know-about-restricted-grants
12. Holdings answers: https://getholdings.com/answers/how-do-nonprofits-track-restricted-grants
13. Chron, Accounting for Restricted Grants: https://smallbusiness.chron.com/accounting-restricted-grants-61026.html
14. Keela, how to manage and track grants: https://www.keela.co/?p=19794
Intent reading: accounting and fund accounting, commercial investigation for nonprofit accounting software. No blockchain result appeared. This makes the query a useful bridge topic between fund accounting and the ledger.

### Extra queries (for vendor and publication pages)
- "blockchain development company nonprofit grant management smart contracts charity transparency solution": returned mostly fundsforngos pages, Dell, IGI, academia.edu and arXiv. No dev-agency page covered grants.
- "blockchain in charity and nonprofit use cases development company guide": returned Alchemy (/blockchain-for/nonprofits), PixelPlex, two dev.to posts, fundsforngos, The Giving Block (17 Ways Blockchain Can Drive Social Impact), PMC 7925260, Consensys social impact, Candid blog, Chronicle of Philanthropy, Cointelegraph Magazine, and TechSoup on Slideshare.

## 2. Pages fetched

### Pages that failed to load
- Submittable grant lifecycle: the old blog URL 301-redirects to /blog, and www.submittable.com/blog/grant-lifecycle returned 403.
- Instrumentl, blockchain for nonprofits: 403.
- MITRE publication page and the MITRE PDF: both 403. Only the search snippet is available, and it says MITRE recommended a demonstration project or proof of concept.
- NetSuite grant management life cycle: 403.
- Treasury FM Vision page: 302 to the fiscal.treasury.gov homepage, so the article is gone.
- UNICEF CryptoFund (https://www.unicef.org/innovation/cryptofund): 404.
- Alchemy /blockchain-for/nonprofits: served a generic "Guides" index page with no nonprofit content. Not usable.

### Pages read (16)
Legend: S = substance, M = mention, A = absent.
Columns: App/review | Alloc & restricted budgets | Milestone release | Recipient verif/KYC | Donor/funder reporting | GL reconciliation | Audit trail | Smart-contract detail | Human vs automation boundary | Disputes/exceptions | Governance/multisig/keys | Beneficiary privacy | Payment ≠ impact | Unused funds/closeout | Payment rails

| # | Page | H1 | Length / date | App | Alloc | Mile | KYC | Rep | GL | Audit | SC | H/A | Disp | Gov | Priv | P≠I | Close | Rails |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Blackbaud glossary https://www.blackbaud.com/industry-insights/glossary/what-is-grant-management | What is Grant Management? | ~850–900 words, no date | S | A | S (staged payments on milestones) | M | S | A | M | A | M | A | S (board/ED roles) | A | M | M | A |
| 2 | Optimy https://www.optimy.com/glossary/fund-disbursement | Fund Disbursement: how funders release grant money and keep it controlled | ~550 words, 29 Jul 2026 | M | M (committed/paid/remaining) | S | A | M | A | S | A | M | M | M | A | M | A | A |
| 3 | Intuit https://erp.intuit.com/blog/non-profit/restricted-funds-nonprofit-accounting/ | A complete guide to restricted funds tracking for nonprofits | ~2,000 words, no date | A | S (ASU 2016-14 net asset classes, ASC 958 releases, grant/program/funder dimensions) | A | A | S | S | M | A | A | A | A | A | A | M (spot unused balances before they lapse) | A |
| 4 | Grants.gov https://grants.gov/learn-grants/grants-101/the-grant-lifecycle | The Grant Lifecycle | ~650 words, no date | S | A | A | M | S (financial + programmatic reports) | A | M (audits) | A | A | A | M | A | A | S (final financial + technical reports) | A |
| 5 | CRS IF12924 https://www.everycrsreport.com/reports/IF12924.html | Understanding Federal Agency Grant Disbursement, Payment Processes, and "Freezes" | ~1,300 words, 21 Feb 2025 (updated 18 Dec 2026) | M | S (appropriation, apportionment, allotment, obligation) | A | A | A | A | A | A | A | S (payment freezes) | M | A | A | A | S (reimbursement drawdowns via PMS such as ASAP, G5, WAWF) |
| 6 | Treasury FIT https://fiscal.treasury.gov/financial-management-solutions/financial-innovation-transformation-fit/blog/another-link-in-the-chain | Another Link in the Chain | ~350 words, last updated 25 Feb 2026 | A | M (prime to sub-recipient visibility) | A | A | M (could end some financial reports) | A | M | A | A | A | M (governance challenges) | A | A | A | M |
| 7 | Chainscore guide https://www.chainscorelabs.com/guides/blockchain-for-government-and-public-services/public-fund-management/setting-up-smart-contract-based-grant-milestone-payments | Setting Up Smart Contract-Based Grant Milestone Payments | ~4,500–5,000 words, no date | M | M | S | A | M | A | S | S | S (manual, oracle, multisig, ZK) | S (Kleros/UMA, dispute window) | S | M | A | M (cancelGrant/reclaimFunds) | M (stablecoins, CCTP; no bank off-ramp) |
| 8 | Chainscore blog https://www.chainscorelabs.com/blog/decentralized-science-desci-fixing-research/decentralized-funding-models/why-smart-contract-grants-eliminate-administrative-bloat | Why Smart Contract Grants Eliminate Administrative Bloat | ~1,400 words, no date | M | A | M | A | A | A | M | M | M (its own "Oracles Are Still Human" section) | A | A | A | M | A | A |
| 9 | Gitcoin https://gitcoin.co/mechanisms/milestone-based-funding | Milestone-Based Funding | ~1,050 words, 13 Feb 2026 | M | M | S | A | M | M | M | M | M | A | M | A | S (governs payment execution, not outcomes) | M (withheld or cancelled tranches; no recovery of paid funds) | M |
| 10 | Giveth MilestoneTracker https://github.com/Giveth/milestonetracker | README (archived 30 Dec 2024) | short README | A | A | S | A | A | A | M | S (donor, recipient, reviewer, arbitrator; vault-held funds) | S (reviewer approves; approved by default after review time) | S (arbitrator) | M | A | A | M (cancel) | M (ether) |
| 11 | Smart Invoice / Smart Grants scope https://hackmd.io/@smartinvoice/Byc_HRPAh | Smart Grants Scope | short, no date | M | A | S (committee releases) | A | A | A | A | M | S | S (either side can lock the escrow, arbitrator decides) | M | A | A | M | A |
| 12 | ERC-7794 https://eips.ethereum.org/EIPS/eip-7794 | ERC-7794: Grant Registry | Draft, created 22 Oct 2024 | A | A | M (milestone dates, DisbursementMade) | A | A | A | M (events) | S (interface) | A | A | M (grant manager role) | A | A | A | M (token per milestone) |
| 13 | fundsforNGOs https://us.fundsforngos.org/articles/blockchain-for-nonprofit-transparency-a-complete-guide/ | Blockchain for Nonprofit Transparency: A Complete Guide | ~1,300 words, 19 Jan 2025 | M | M | A | A | S | M | S | M | M | A | M | M | A | A | M |
| 14 | WFP Building Blocks https://innovation.wfp.org/project/building-blocks | Building Blocks | ~650 words, updated 16 Oct 2026 | A | M | A | M (unique account per person) | M | A | M | A | A | A | S ("100 percent equal co-owners, co-operators, and co-governors") | S (no names, DOB or biometrics; anonymous IDs) | A | A | A (crypto or fiat not stated) |
| 15 | PixelPlex https://pixelplex.io/blog/blockchain-charity-projects-and-their-philanthropic-benefits/ (blockchain dev firm) | Blockchain Charity Projects and Their Philanthropic Benefits | Nov 2020 | A | A | M (Alice, refund if goals missed) | A | M | A | M | M | A | A | A | A | A | M | M (volatility, stablecoins) |
| 16 | Cointelegraph Magazine https://cointelegraph.com/magazine/blockchain-charity-transparency-adoption | Blockchain improves charity transparency — But is it right for everyone? | ~1,500 words, 20 Oct 2023 | A | A | A | A | M | A | M | A | M | A | A | A | S (misuse happens off-chain; "An independent audit must still be carried out.") | A | A |

Other useful facts:
- WFP Building Blocks reports: USD 324 million in unintended assistance avoided, including more than USD 270 million in Ukraine; 6.3 million households; more than 160 organizations; first field test in Pakistan in January 2017. These are WFP's own figures.
- Treasury FIT and NSF: the prototype "was not used to facilitate any 'real' grant payments". The team found "legal, technical, and governance challenges". The next phase is about connecting to legacy systems.
- CRS: "Most federal grants are distributed based on a reimbursement process" (draw-down requests through payment management systems). This matters because escrow-and-release designs assume advance funding, which does not match most US federal grants.
- Giveth: a milestone is treated as approved if the reviewer does nothing within the review time. Funds sit in a vault, and "this contract never holds funds."

## 3. Misleading or oversimplified claims (verbatim)
- Chainscore guide (#7): "eliminates counterparty risk of fund misallocation". It also says terms "cannot be altered unilaterally by either the grantor or grantee", while later suggesting a UUPS or transparent proxy upgrade path. Unsourced figures: "reduce costs by 50-80%", "over $1B in total value streamed", "> 99.9%" oracle uptime.
- Chainscore blog (#8): the headline says smart contract grants "eliminate the administrative bloat". It claims "$0 Legal Overhead" and "~0% Admin Cost" while its own table says "< 2% (gas costs only)". It claims "Zero human discretion after rule deployment" despite its own "Oracles Are Still Human" section. Other unsourced figures: "10-100x Donor Impact", "Treasury efficiency improves by >50%". The page treats KYC only as a cost to avoid.
- fundsforNGOs (#13): "tamper-proof ledger"; "see exactly where their money is going"; "verifiable proof of how funds are allocated and spent"; smart contracts "ensuring compliance". All of these confuse a recorded transfer with how the money was actually spent.
- PixelPlex (#15): says crypto donations avoid capital gains tax and can give higher deductions, with no jurisdiction caveats. The page also contained an embedded "AI summary" prompt-injection block, which was ignored.
- Gitcoin (#9): "the most widely adopted disbursement model in web3 grant programs", which is unsourced. Its claim that capital at risk is limited to the current tranche ignores tranches already paid out.
- WFP's "the world's largest blockchain-based humanitarian platform" is a self-description and should be attributed to WFP if used.

## 4. Content gaps (what no page explained well)
1. **Mapping the full institutional lifecycle to on-chain and off-chain layers.** Vendors cover the lifecycle with no blockchain. Blockchain pages cover only escrow and milestones. No page goes stage by stage (NOFO or application, review, award, obligation, restricted budget, milestones, drawdown, reporting, closeout) and says which stage belongs on a ledger and which stays in the GMS, ERP or CRM.
2. **Reconciliation with fund accounting.** Only Intuit covers ASU 2016-14 net asset classes, ASC 958 releases from restriction, and grant, program and funder dimensions, and it never mentions blockchain. No blockchain page explains how on-chain events map to GL entries, net-asset releases, fiat conversion, or the period-end close.
3. **Reimbursement vs advance funding.** CRS says most federal grants are paid by reimbursement drawdown. No blockchain page deals with this, so escrow-first designs do not fit government programs as written.
4. **Restricted budgets as enforceable rules.** Budget lines, allowable cost categories, budget-modification approvals, and cost-share rules are not modelled in any smart-contract page.
5. **Recipient verification and sanctions screening.** These are absent from every blockchain page, or treated as a cost to avoid. How grantee identity and bank or wallet ownership checks happen off-chain and get attested on-chain is not explained anywhere.
6. **Where human review ends and automation begins.** Only the Chainscore guide and Giveth go into depth. Nobody frames it plainly: contracts enforce release rules after a human or attested decision, and they do not judge whether a deliverable is any good. Giveth's approved-by-default timeout is a design choice that has to be made deliberately.
7. **Proof of payment is not proof of impact.** Only Cointelegraph and Gitcoin raise it. Donor-facing pages overclaim.
8. **Beneficiary and grantee privacy.** WFP keeps personal data off-chain using anonymous IDs. No grant-focused page explains hashing, commitments, or permissioned and private ledgers for grantee financials or beneficiary data, or the tension with immutability under GDPR-style erasure rules.
9. **Unused funds, clawback and closeout.** Covered only as code functions (cancelGrant/reclaimFunds) or in passing. Nobody covers returning unspent restricted funds, refunds to donors, re-granting with consent, or final reports that reconcile with the ledger.
10. **Payment rails.** Stablecoin vs ACH/wire, off-ramps for grantees, FX, and how a fiat payment can still be anchored to a ledger (by hashing the payment reference) are mostly absent. CRS covers the federal payment systems with no blockchain.
11. **Governance and admin keys.** Multisig is mentioned, but upgradeability, who holds keys, emergency pause, and segregation of duties (program officer, finance, board) as on-chain roles are not covered for institutional funders.
12. **Exceptions and disputes in institutional terms.** Kleros and UMA are crypto-native arbitration services. No page covers no-cost extensions, budget re-allocations, payment holds or freezes (which CRS does discuss), or audit findings that lead to repayment.
13. **Honest status of pilots.** Treasury and NSF did not process real payments, MITRE recommended a proof of concept, and Giveth's tracker is archived. Few pages give readers this balanced evidence.
14. **The SERP opportunity.** "grant management process", "grant lifecycle" and "grant disbursement process" show no blockchain results. "blockchain grant management" is government and academic research with almost no practitioner explainer. "smart contract grant disbursement" is filled by one Web3 agency's templated pages. A well-sourced institutional architecture explainer would face little direct competition in quality. This is a qualitative observation, not a measured difficulty.
