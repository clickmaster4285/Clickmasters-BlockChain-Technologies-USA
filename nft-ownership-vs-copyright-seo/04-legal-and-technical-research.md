# 04: Legal and Technical Research

**Date:** 17 December 2026. "Verified" means the quoted text was read on the official page. Educational information only, not legal advice.

## A. Copyright (jurisdiction-labelled)

| Point | Source | Status |
|---|---|---|
| **US:** "Ownership of a copyright… is distinct from ownership of any material object in which the work is embodied. Transfer of ownership of any material object… does not of itself convey any rights in the copyrighted work" | 17 U.S.C. § 202, https://www.law.cornell.edu/uscode/text/17/202 | Verified (text read) |
| **US:** a transfer of copyright ownership "is not valid unless an instrument of conveyance… is in writing and signed by the owner of the rights conveyed" | 17 U.S.C. § 204(a), https://www.law.cornell.edu/uscode/text/17/204 | Verified |
| **US:** a "transfer of copyright ownership" includes an "assignment, mortgage, exclusive license…" but not a non-exclusive licence | 17 U.S.C. § 101, https://www.law.cornell.edu/uscode/text/17/101 | Verified |
| **US:** work made for hire belongs to the employer | 17 U.S.C. § 201(b) (general knowledge of the statute; not re-fetched) | Stated generally in the article |
| **US:** notice-and-takedown safe harbor for online service providers | 17 U.S.C. § 512, https://www.law.cornell.edu/uscode/text/17/512 | URL verified; described generally |
| **UK:** "An assignment of copyright is not effective unless it is in writing signed by or on behalf of the assignor" | CDPA 1988 s. 90(3), https://www.legislation.gov.uk/ukpga/1988/48/section/90 | Verified |
| **US:** existing IP law is sufficient for NFTs; no statutory resale remuneration; public education recommended (report released 12 March 2024) | USCO/USPTO NFT Study, https://www.copyright.gov/policy/nft-study/ | Verified via official pages and coverage |
| The token "is not the work itself, rather a unique digital signature that is linked in some way to an original work" | WIPO Magazine, https://www.wipo.int/en/web/wipo-magazine/articles/non-fungible-tokens-nfts-and-copyright-42365 | Verified (text read) |
| **Moral rights:** in many civil-law countries they can't be assigned | General comparative-law position | Stated as "many civil-law countries", not as universal |

## B. NFT token ownership

- **ERC-721** tracks an owner per token ID, with transfers via `transferFrom`/`safeTransferFrom`. The metadata extension's `tokenURI` returns a URI to a JSON document (the "ERC721 Metadata JSON Schema"). Source: https://eips.ethereum.org/EIPS/eip-721 (verified).
- **ERC-1155** supports multiple token types and editions. Source: https://eips.ethereum.org/EIPS/eip-1155.
- Media files are usually off-chain (IPFS, Arweave, servers). The site's own /comparison/ipfs-vs-arweave-vs-on-chain-nft covers the trade-offs.
- Anyone can mint a token pointing to any file. Minting proves nothing about rights (WIPO; INTA report via search).

## C. Licence models

| Model | Basis |
|---|---|
| Personal, non-exclusive commercial, exclusive commercial, CC0 | a16z "Can't Be Evil" licences (August 2022): https://a16zcrypto.com/introducing-nft-licenses/ ; contract interface at https://github.com/a16z/a16z-contracts |
| Exclusive licence needs a signed writing (US) | 17 U.S.C. §§ 101, 204 |
| Licences granted to "the current holder" pass with the token | Common drafting pattern (e.g. a16z licences, many PFP collections). Described as common, not universal |

## D. Smart contracts and licensing

- **ERC-2981:** "The royalty payment must be voluntary, as transfer mechanisms such as transferFrom() include NFT transfers between wallets, and executing them does not always imply a sale occurred." Source: https://eips.ethereum.org/EIPS/eip-2981 (verified).
- **ERC-5218 (NFT Rights Management):** an interface for licences and sublicences that transfer with an NFT. Status **Stagnant**. Source: https://eips.ethereum.org/EIPS/eip-5218.
- **Transfer restrictions and creator tokens (ERC-721C):** OpenSea lists ERC721-C/ERC1155-C compatible contracts as able to enforce earnings. They restrict operators, at a liquidity and composability cost (this matches the site's /services/nft-marketplace-smart-contract wording).
- **License references:** a URI and content hash in the contract or metadata record which version applied; they do not make terms binding. Enforceability depends on drafting, notice and governing law. This is stated as a qualified legal point, not a citation.

## E. Marketplaces

- **OpenSea creator earnings** are "either optional or enforced". They are enforceable for ERC721-C/ERC1155-C compatible contracts and for OpenSea Studio collections created after 2 April 2024 (10:00 PT); optional otherwise. Source: https://support.opensea.io/en/articles/8867026 (verified, fetched 17 Dec 2026).
- **History:** OpenSea disabled its Operator Filter and made creator fees optional for new collections from 31 August 2023. Source: https://www.theblock.co/post/246095/ (via search; the site blocks automated fetches).
- No claim is made about what every marketplace must legally do. The article says US platforms "commonly" run § 512 notice-and-takedown, and that rules elsewhere differ.

## F. Royalties and resale

- There is no general US resale-royalty right (USCO/USPTO report). Some countries have artists' resale rights for physical art; their application to NFTs is described as unsettled.
- Token resale moves the token; copyright stays with its owner; licence transfer depends on licence wording.

## Not used

- **Court cases:** early NFT cases were mainly trademark disputes and are not needed for this copyright-focused article. None were cited, and none were invented.
- **Market statistics:** none used.
