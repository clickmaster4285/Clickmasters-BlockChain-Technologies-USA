# 06 — Fact-Check and Evidence

All checks 9 December 2026. "PDF read" = text extracted with pypdf (`python -I`) from the downloaded PDF and read; "Page read" = official web page fetched and read; "Search" = confirmed from search result text and the source named; "Compiled" = verified with solc. The page carries "not tax, legal or accounting advice" in the opening paragraph, above the rules table and in FAQ 3.

## IRS and accounting claims used on the page

| Claim | Source | Status |
|---|---|---|
| Donor recognizes no income, gain or loss on donating virtual currency to a 170(c) charity (FAQ 34); deduction generally FMV if held more than one year, otherwise lesser of basis or FMV (FAQ 35) | https://www.irs.gov/individuals/international-taxpayers/frequently-asked-questions-on-virtual-currency-transactions (last reviewed 30 June 2026) | Page read |
| Charity may provide the contemporaneous written acknowledgment for $250+; charity generally signs Form 8283 when the donor claims more than $5,000 and presents it; signature acknowledges receipt on the date and Form 8282 duties, not concurrence in the appraised value (FAQ 36) | Same page | Page read |
| Crypto received is a noncash contribution, reported on the 990-series return and Schedule M if applicable; Form 8282 if disposed of within three years, including selling for real currency, copy to donor (FAQ 37) | Same page | Page read |
| Written acknowledgment contents: name, cash amount or description (but not value) of noncash gift, statement on goods or services given | https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-written-acknowledgments (last reviewed 28 June 2026) | Page read |
| Acknowledgment must be received by the earlier of the filing date or the due date (incl. extensions) | IRS Publication 1771 and Pub 526, as returned by search on irs.gov | Search (IRS sources). Page says "by the time they file, or the return's due date if earlier" |
| Form 8283: filed when a noncash deduction is more than $500; Section B above $5,000 per item or group of similar items with a written qualified appraisal; appraisal signed no earlier than 60 days before the gift and received before the return's due date (incl. extensions); appraisal attached above $500,000; "Digital assets" defined in Section B Part I line 2 ("convertible virtual currency and cryptocurrency"); instructions revised 12/2025 | https://www.irs.gov/instructions/i8283 (last reviewed 30 April 2026) | Page read |
| CCA 202302012 (dated 10 January 2023, released 13 January 2023): qualified appraisal required for crypto over $5,000; crypto is not cash, a publicly traded security or other listed readily valued property; using an exchange price is not reasonable cause; deduction disallowed | https://www.irs.gov/pub/irs-wd/202302012.pdf | **PDF read** (5 pages): "Release Date: 1/13/2023"; Conclusions 1 and 2 quoted in the review notes |
| Form 8282: original and successor donees file if they sell, exchange, consume or otherwise dispose of charitable deduction property within 3 years; within 125 days of disposition; exceptions: items the donor marked as $500 or less on Form 8283, and items consumed or distributed without consideration for the exempt purpose; give a copy to the donor; form Rev. October 2021 | https://www.irs.gov/pub/irs-pdf/f8282.pdf ; https://www.irs.gov/forms-pubs/about-form-8282 (last reviewed 9 November 2026) | **PDF read** (form instructions on the form) and page read |
| Quid pro quo: disclosure for payments over $75 with a good-faith estimate; exceptions incl. insubstantial value (Rev. Procs. 90-12 and 92-49); penalty $10 per contribution, max $5,000 per event or mailing | https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-contributions-quid-pro-quo-contributions (last reviewed 26 November 2026) | Page read |
| From tax year 2026, non-itemizers can deduct up to $1,000 ($2,000 joint) of qualifying cash contributions; noncash contributions do not qualify; cash to supporting organizations or DAFs does not qualify | IR-2026-135, 10 November 2026: https://www.irs.gov/newsroom/irs-reminder-permanent-charitable-contribution-deduction-begins-for-returns-filed-next-year-for-taxpayers-who-do-not-itemize | Page read |
| Itemizers can deduct only charitable contributions above 0.5% of AGI | https://www.irs.gov/publications/p505 (2026 edition) | Page read ("you can only deduct charitable contributions that are more than 0.5% of your adjusted gross income") |
| Tax-exempt organizations generally not required to disclose contributors' names or addresses; exceptions: private foundations and 527 political organizations | https://www.irs.gov/charities-non-profits/public-disclosure-and-availability-of-exempt-organizations-returns-and-applications-contributors-identities-not-subject-to-disclosure (last reviewed 28 June 2026) | Page read |
| FASB ASU 2023-08 (December 2023): applies to all entities; scope criteria incl. fungible and no enforceable rights to underlying goods, services or assets; fair value with remeasurement shown separately (statement of activities for NFPs); effective for fiscal years beginning after 15 December 2024 | https://storage.fasb.org/ASU%202023-08.pdf | **PDF read** (summary pages) |
| OFAC may list digital currency addresses on the SDN List; listings "not likely to be exhaustive"; holders should block and report | https://ofac.treasury.gov/faqs/562 | Page read |

## Program examples

| Claim | Source | Status |
|---|---|---|
| Save the Children: first international humanitarian organization to accept a bitcoin donation (2013, Typhoon Haiyan); 2025 Bitcoin Fund holds bitcoin gifts as bitcoin and deploys them directly in humanitarian work | Save the Children pages and 2025 press release (savethechildren.org / .net), via search results | **Search (issuer source).** Both sites return 403 to scripted fetches; the page attributes the "first" claim ("Says it was…"). Its general crypto page says gifts are converted to USD, which conflicts with the fund; the page describes only the fund and the 2013 claim |
| UNICEF CryptoFund launched October 2019, receives, holds and disburses bitcoin and ether | https://www.unicef.org/innovation/stories/unicef-cryptofund | Page read for the grant management package the same day; reused |
| Endaoment: California nonprofit public benefit corporation, 501(c)(3) public charity; accepts most ERC-20s and NFTs; gifts irrevocable and become Endaoment's property; recipient nonprofits receive dollars via its distribution partner | https://docs.endaoment.org/donors/resources/donor-faq | Page read (issuer source) |
| Chronicle of Philanthropy, 7 December 2021: charity NFT results mixed; Beneath the Waves shark-tag NFT bid closed at $23,000; Save the Chimps raised "a few hundred dollars", all buyers first-time donors | https://www.philanthropy.com/article/charities-wade-into-nft-craze-with-mixed-results | Page read. Charities not named on the page beyond descriptions |
| ERC-5192 "Minimal Soulbound NFTs" is Final; `locked(uint256)`, `Locked`/`Unlocked` events; extension of ERC-721 | https://eips.ethereum.org/EIPS/eip-5192 | Page read |
| `DonorBadge` sketch compiles | solc 0.8.28 (npm `solc`), `@openzeppelin/contracts@5.4.0`, scratch folder outside repo | **Compiled: 0 errors, 0 warnings.** Not tested or audited; labelled on the page |
| Legacy `NonprofitImpactNFT` does not compile | Same setup, legacy code with an ERC1155 import added | **Compiled: 1 error** (`DeclarationError: Identifier not found or not unique` on `onlyNonprofitAdmin`) |
| Cost starting points: use case assessment $15,000–$30,000; crypto payment gateway entry $15,000, mid-range $40,000–$80,000; single audited minting contract $14,000–$32,000 | `data/costs.ts`: `enterprise-blockchain-cost`, `blockchain-development-cost` (project type table), `nft-development-cost` | Copied from our own cost guides |

## Hedged statements (kept general)

- "Where privacy laws apply, an address linked to a person may count as personal data. Your counsel decides." No law named.
- "Transactions can sometimes be linked by analysis." General, no vendor named.
- Processor routing through a DAF or partner charity: described as a thing to check ("who is the legal donee"), with Endaoment as the one sourced example of a charity that takes the gift and grants dollars.
- No market size, growth or donor demographic figures are used (The Giving Block's figures are self-reported vendor statistics).

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| "Early adopters of NFT-based impact reporting (Givewell partners, some environmental nonprofits) report … higher retention" | No source; reads as invented evidence |
| "donor loyalty programs that increase retention and average gift size" | Unsourced outcome claim |
| `NonprofitImpactNFT` ERC-1155 contract | Did not compile; transferable tokens; per-donor counts on-chain |
| "Transparent Donation and Grant Tracking" section, "Milestone-based grants" bullet | Grant management topic owned by the grant page |
| "Selling within three years generally triggers Form 8282" | Imprecise: only Section B property, 125-day deadline, copy to donor, exceptions; rewritten from the form |
| Dead `internalLinks` (`/blockchain-development-nonprofits/`, `/carbon-credit-tokenization/`, root-level how-to path) | Routes do not exist |

## Not used

The Giving Block growth and donor-demographic figures (vendor, self-reported); UkraineDAO flag NFT (verified at Decrypt: 2,258 ETH, about $6.75 million, February–March 2022, POAPs for contributors) left out because it was not a US charity and its proceeds went to an organization supplying both civilians and the military; Charity Navigator NFT fundraising page (404); state charitable solicitation registration (no single source; out of scope); IRS Notice 2014-21 (not re-read; the FAQs cover what the page says); the 35% cap on the tax benefit for top-bracket itemizers (not found on the IRS pages read).
