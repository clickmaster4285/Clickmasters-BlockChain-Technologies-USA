# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`, `data/content-pages/*.json`) and `config/content-redirects.json`, searching for "ebook", "e-book", "book publish", "publishing", "ISBN", "first sale", "ReDigi" and "library lending".

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/blockchain-development-media` (registered content page) | Music, film and TV: royalty splits (ISRC/ISWC, The MLC, DDEX), rights records, provenance, fan passes. "Publisher" there means **music** publisher. One H3, "Film, TV and publishing participations", covers film/TV revenue waterfalls only. No ebooks, books, ISBNs, first sale, DRM or library lending | Not a twin. Different head keyword (media and entertainment vs book publishing) and different rules. Linked from this page's key points and Related; this page does not target media terms |
| `/services/nft-art-platform-development` | Art drops, galleries, artist royalties | Not a twin (art). Linked |
| `/services/nft-development-company` | Generic NFT contracts and marketplaces | Parent topic; this page links to it for generic NFT engineering |
| `/process/nft-royalty-mechanics` (`data/process.js`) | EIP-2981 mechanics and enforcement | Linked for royalty mechanics; this page does not target "NFT royalties" |
| `/services/nft-royalty-enforcement-architecture` (legacy `data/services.ts`) | Royalty enforcement contracts | Not linked (legacy, unreviewed) |
| `/industries/blockchain-development-education` | Credentials, research timestamps; no ebooks or textbooks | Linked for credentials; no overlap of intent |
| `/comparison/nft-vs-traditional-digital-asset` | One line: ebook licences "explicitly non-transferable" | Comparison intent; not linked (see file 10 §6) |
| `/comparison/blockchain-media-entertainment` | Media comparison | Not linked |
| `data/costs.ts` `/cost/nft-development-cost` | NFT contract and marketplace pricing | Two starting points copied, labelled and linked |
| `data/hire.js`, `data/howtos.js`, `data/industries.js` | No ebook or book publishing pages ("first sale" hits are Form D filings and product serials) | No overlap |
| `config/content-redirects.json` | No entry for this slug or any publishing page | — |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain book publishing, blockchain for publishing, tokenized ebooks, NFT books, ebook resale, author royalty splits, book rights records, blockchain library lending | **This page** |
| blockchain for media and entertainment, music royalties | Media industry page |
| NFT art platform | Art page |
| NFT development company / marketplace | NFT pillar |
| NFT royalties, EIP-2981 | Process page |
| NFT development cost | Cost page |
| blockchain in education | Education industry page |

## Inbound links

None exist today. Recommended (not applied): `/industries/blockchain-development-media` "When Blockchain Is Not the Right Fit" or use cases could link "book publishing" here; `/services/nft-development-company` sector list could link "ebooks and book publishing" here. Owner to approve.

## Duplicate entries

`data/services.ts` has one entry for this slug (checked). It is shadowed by the content page once registered; the file is not edited.
