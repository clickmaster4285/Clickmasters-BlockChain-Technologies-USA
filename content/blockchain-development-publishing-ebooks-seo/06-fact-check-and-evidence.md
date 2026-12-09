# 06 — Fact-Check and Evidence

All checks 9 December 2026. "Read" = primary text read (statute site, regulator or court-index page, standard or official spec); "Compiled" = verified by compiling; "Search" = confirmed across several search results, primary text not fully read.

## Claims used on the page

| Claim | Source | Status |
|---|---|---|
| 17 U.S.C. §109(a): owner of "a particular copy or phonorecord lawfully made" may sell or dispose of it without the copyright owner's authority; §109(d): no privilege for one who acquired possession "by rental, lease, loan, or otherwise, without acquiring ownership of it" | https://www.law.cornell.edu/uscode/text/17/109 | **Read** |
| Capitol Records v. ReDigi, No. 16-2321 (2d Cir. 12 Dec 2018): ReDigi's "data migration" (file never in two places at once) still made unauthorized reproductions (§106(1)); not fair use; first sale did not protect it | US Copyright Office Fair Use Index summary (PDF, extracted with pypdf); Justia opinion page; Foley Hoag, Jones Day summaries | **Read** (USCO summary) + Search |
| Hachette Book Group v. Internet Archive, 115 F.4th 163 (2d Cir. 2024): scanning print books and lending digital copies (generally one-to-one owned-to-loaned) not fair use on all four factors; IA does not license digital books from publishers | USCO Fair Use Index summary (PDF, extracted); govinfo opinion USCOURTS-ca2-23-01260 | **Read** (summary). Decision date 4 September 2024: Search (Stanford Fair Use Project, Venable, Authors Guild) |
| Internet Archive did not seek Supreme Court review (statement 4 December 2024) | https://blog.archive.org/2024/12/04/end-of-hachette-v-internet-archive/ (URL and statement quoted in PW, AAP, InfoDocket) | Search (primary URL; statement quoted consistently) |
| Copyright Office/USPTO joint NFT report delivered 12 March 2024; changes to IP law "not necessary or advisable at this time" | https://copyright.gov/newsnet/2024/1040.html | **Read** |
| Report: transfer of copyright or exclusive licence must be in writing and signed (§204(a)); "Courts have not ruled on whether smart contracts can satisfy this requirement"; first sale "does not, however, generally apply to the distribution of digital works over the internet" because transmissions make new copies (citing ReDigi) | Joint report PDF (copyright.gov/policy/nft-study), downloaded and text-searched with pypdf | **Read** |
| Release 33-11412 (SEC/CFTC), 17 March 2026, effective 23 March 2026; a digital collectible "does not have intrinsic economic properties or rights, such as … conveying rights to future income"; a fractionalized collectible "could constitute the offer or sale of a security"; collectibles may be programmed to pay creator resale royalties | https://www.sec.gov/files/rules/interp/2026/33-11412.pdf (Federal Register-conformed text, saved locally) | **Read** |
| EIP-2981: "The royalty payment must be voluntary"; Final; created 15 Sept 2020 | https://eips.ethereum.org/EIPS/eip-2981 | **Read** |
| ISBN "identifies the registrant as well as the specific title, edition and format"; each product form (paperback, EPUB, PDF) identified separately; "does not convey any form of legal or copyright protection"; 13 digits since 1 January 2007 | https://www.isbn-international.org/content/what-isbn/10 | **Read** |
| E-book guidelines: same format and DRM → one ISBN; platform-tied versions and different DRM usage constraints → separate ISBNs | https://www.isbn-international.org/node/26 | **Read** (no date on page) |
| Bowker is the US ISBN Agency (only official source in the US and territories) | https://www.myidentifiers.com/isbn/US_isbn_agency (quoted in search) | Search |
| EPUB 3.3 is a W3C Recommendation (current TR version dated 13 January 2026); container files `encryption.xml` and `rights.xml`; DRM scheme not defined by the spec ("beyond the scope … to provide a digital rights management or enforcement system for fonts") | https://www.w3.org/TR/epub-33/ | **Read** (first 200k characters). Page says the spec reserves places for encryption and rights information and "does not define a DRM scheme of its own" |
| Readium LCP is "an ISO International Standard, referenced as ISO/IEC 23078-2:2024"; protects EPUB, PDF and audiobooks; "a vendor-neutral solution"; loan extension and early return | https://www.edrlab.org/readium-lcp/ | **Read** (maintainer's description; page says "its maintainer EDRLab describes") |
| LCP License Status Document: statuses include revoked (by issuer) and returned (by user); after return "the client must not allow the user to open the publication anymore" | https://readium.org/lcp-specs/releases/lsd/latest (LSD 1.0 rev. 5) | **Read** |
| Book.io announced a seed round with Ingram Content Group, 30 September 2022 (Dallas); calls itself "the leader in NFT eBooks"; sales/royalty figures self-reported | https://prnewswire.com/news-releases/ingram-content-group-the-worlds-leading-book-distributor-invests-in-web3-ebook-startup-bookio-301637417.html | **Read**. Page uses only the announcement, not the figures |
| Libraries generally lend ebooks under licences from publishers and distributors | General practice; Hachette summary ("IA does not license digital books from publishers") | Stated generally |
| EbookLicence sketch | solc 0.8.28 + @openzeppelin/contracts 5.4.0 (scratch folder outside repo) | **Compiled**: 0 errors, 0 warnings. Labelled illustrative, not tested or audited |
| Legacy contract does not compile | Same toolchain | **Compiled**: as published, DeclarationError (`ERC1155` undeclared); with imports, TypeError (no arguments to the `ERC1155` base constructor); compiles only after adding imports and a constructor |
| Cost starting points | `data/costs.ts` `/cost/nft-development-cost`: ERC-1155 multi-token contract dev $12,000–$25,000, audit $8,000–$15,000; custom NFT marketplace (full) dev $90,000–$180,000, audit $20,000–$40,000 | Copied; labelled starting points |

## Not used (could not verify or not needed)

- Book.io's self-reported revenue ($250,000 in 60 days) and resale prices: company claims, not independently verified.
- A March 2025 "second Ingram investment" in Book.io: found only on secondary sites; dates conflict (CB Insights lists April 2023).
- Publica / Morgan James (2018), Pearson "NFT textbooks" (2021 reports), Written (2025), Inara: trade press or forum posts only, or unclear whether launched; not used.
- EBSCO's move from Adobe DRM to LCP (2026): vendor blog; not needed for the page's point.
- QUT and academic prototypes: research, not deployments; not cited.
- Any statistic on ebook piracy losses: none found from a primary source; the page makes no numeric piracy claim.

## Legacy claims removed

| Legacy claim | Why removed |
|---|---|
| Blockchain "allows used ebook resale … similar to used physical books" | Wrong for US law: §109, ReDigi, NFT report; resale only on the rights holder's licence |
| "Readers can see exactly what percentage goes to the author vs platform" | Overclaim; legacy code did not record royalties on resale |
| "Genuine scarcity proofs" | Legacy code did not enforce edition size on purchase |
| `BlockchainPublishingPlatform` contract and `platformFeeBps = 1500` | Does not compile; logic errors; unsourced fee |
| "Return hash only to verified buyers" | Public contract storage is readable by anyone |
| Dead/old links `/blockchain-photography-licensing/`, `/nft-development-company/`, `/blockchain-media-entertainment/` | Dead or old-style paths |
