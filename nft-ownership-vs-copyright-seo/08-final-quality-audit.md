# 08: Final Quality Audit

**Date:** 17 December 2026. This is an editorial assessment, not a prediction of Google rankings.

## SEO review

| Check | Result |
|---|---|
| Title matches intent | Yes. The title is the searcher's question. The H1 keeps "NFT ownership vs. copyright" at the start |
| Primary keyword used naturally | H1, opening answer, the comparison H2 and the conclusion. No stuffing |
| Introduction answers the question | Yes: the first paragraph is a bolded short answer |
| Heading structure | 1 H1, 14 H2s, 11 H3s (scenarios and FAQs); no skipped levels |
| More useful than the ranking set | Adds the technical layer (ERC-2981 text, current OpenSea rules, licence hashes, ERC-5218), licence-model and resale tables, product guidance, jurisdiction labels and 2024 sources. Most ranking pages date from 2021–2022 |
| Internal links | 9 links to 9 distinct pages, all checked 200; each service linked once in context |
| Metadata and URL | Title 58 characters; description 149 characters; /blogs/ slug unused |
| Length | About 3,900 words including tables, FAQs and the sources list, slightly over the 2,500–3,500 guide. The prose is close to the guide; tables and sources add the rest. Shortening candidates: the misconceptions table, or merging the buyer checklist into the FAQ |

## Legal accuracy

| Check | Result |
|---|---|
| Token ownership separated from copyright | Yes, in the opening, a dedicated H2, the comparison table and the FAQ |
| Licensing vs assignment | Yes. Assignment needs a signed writing (US § 204, UK s. 90(3)); in the US an exclusive licence counts as a transfer (§ 101); a non-exclusive licence doesn't |
| Jurisdictions identified | US and UK statutes named; other countries described as varying; moral rights qualified ("many civil-law countries") |
| Conclusions qualified | Licence transfer on resale "depends on its wording"; enforceability of on-chain licence references "depends on drafting, notice and governing law"; artists' resale rights for NFTs "unsettled" |
| Hypotheticals labelled | All five scenarios are marked hypothetical and "not ClickMasters client projects" |
| Legal-advice disclaimer | In the introduction and after the conclusion |

## Technical accuracy

| Check | Result |
|---|---|
| Ownership and transfers | ERC-721 owner-per-token and transfers; ERC-1155 for editions; `tokenURI` metadata (verified against EIP-721) |
| Contract capabilities and limits | Two-column table; no claim that contracts transfer copyright |
| ERC standards | ERC-721, ERC-1155, ERC-2981 (with the verified "must be voluntary" quote), ERC-5218 marked stagnant, ERC-721C described through OpenSea's own help text |
| Royalty limits | Stated in the contract section, the misconceptions table and the FAQ; consistent with the site's existing royalty pages |
| Metadata and licence references | A hash or URI records which terms applied; it doesn't make them binding |

## Editorial review

- **Original:** structure and wording written from scratch; no competitor headings or examples reused.
- **Repetition:** the FAQ answers are deliberately short and point back to the sections, not repeating them.
- **Claims sourced:** every legal and standards claim links to a primary source. No statistics are used.
- **Services:** integrated in three places where the reader's problem leads to them (contract layer, marketplace layer, product build), plus a one-paragraph CTA.
- **CTA tone:** one sentence offering help aligning token, contract and marketplace with the rights "your lawyers define"; free call (owner-confirmed).

## Issues found and corrected during the audit

1. **OpenSea:** "enforced earnings only for contracts that use transfer restrictions" was inaccurate. Corrected to OpenSea's help-center wording: ERC721-C/1155-C compatible contracts and OpenSea Studio collections after 2 April 2024 are enforceable; others optional. The help center is now cited.
2. **Invented outcome:** the marketplace scenario's "disputes over use drop" was an outcome the article couldn't support. Replaced with "Buyers see the terms before they pay".
3. **Metadata character counts** in 07 corrected after measurement.

## Items requiring ClickMasters confirmation

1. **Inconsistent existing page:** /comparison/nft-vs-traditional-ownership lists "on-chain royalties" as something NFTs enable. That conflicts with ERC-2981 and with the site's own royalty pages. Correct it before linking it to this article.
2. **Publication:** approve the /blogs/nft-ownership-vs-copyright URL and registration (steps in 07). Nothing was published.
3. **Legal review:** a qualified lawyer should review the article before publication, especially the US/UK statements and the licence-model table.
4. **Keyword data:** volumes and difficulty are unverified. Pull them from a keyword tool or Search Console.

## Editorial score

| Area | Score | Reason |
|---|---|---|
| Search intent and keyword fit | 13 / 15 | Answers the exact question first; no measured volume data |
| Legal accuracy and qualification | 18 / 20 | Primary statutes quoted and jurisdictions labelled; awaits lawyer review |
| Technical accuracy | 14 / 15 | Verified against EIPs and OpenSea docs |
| Usefulness and differentiation | 14 / 15 | Tables, scenarios, checklist, product guidance; current sources |
| Structure and readability | 8 / 10 | Clear headings; slightly long |
| Internal linking and service fit | 9 / 10 | Natural, verified, single links |
| Trust (E-E-A-T) | 8 / 10 | Strong sourcing; organisation byline only, no named expert reviewer |
| Conversion relevance | 4 / 5 | Relevant, low-pressure CTA |
| **Total** | **88 / 100** | |
