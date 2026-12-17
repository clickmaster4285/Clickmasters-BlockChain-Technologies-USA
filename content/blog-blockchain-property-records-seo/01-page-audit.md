# 01 — Page Audit (target service page and real estate cluster)

Audited 16 December 2026 from repo sources (the live pages render from these files).

## Target: /services/blockchain-development-real-estate-agents

- Source: `content/blockchain-development-real-estate-agents-seo/11-page-content.md` (content page, rebuilt earlier in December 2026).
- H1: "Blockchain for Real Estate Agents and Brokerages: Earnest Money, Wire Safety and Deal Records".
- Primary keyword: "blockchain for real estate agents"; secondaries: brokerages, smart contract earnest money, wire fraud prevention, transaction management, NAR settlement buyer agreements, commission splits, MLS listing data.
- Sections: scope, brokerage rules (license law, RESPA, MLS), earnest money, signed wire instructions, buyer agreements and transaction records, commission splits, MLS, tokenized property/NFT listings, on-chain vs off-chain architecture, engagement, cost, when not to use blockchain, Related, 11 FAQs, CTA.
- Dotloop, SkySlope and DocuSign are named only as systems a brokerage already uses; integration experience is listed for owner confirmation in that package's metadata.

**Brief vs live page:** the brief lists "property title verification portals", "NFT listing packages" and "fractional property investment listings" as page capabilities. The live page no longer presents title verification portals as a service; deed and title records are assigned to the industry hub. The blog therefore does not promise a "title verification portal" product.

## Related cluster (checked before writing)

| URL | Owns | Overlap risk with this blog |
|---|---|---|
| /industries/blockchain-development-real-estate | "blockchain development for real estate", deed and title records for recorders/title companies, pilots table, closing settlement | Medium: covers recording and pilots. Blog takes the agent/document-verification angle and links to the hub for recorder/title-company systems |
| /listicles/best-blockchain-use-cases-real-estate | Use-case ranking | Low. Not linked: its schema text carries unsourced ROI claims ("21-day closing to 48 hours") |
| /howto/how-to-tokenize-real-estate | Tokenization steps | Low. Linked once for "a token is not a deed" |
| /services/asset-tokenization-platform, /services/real-estate-tokenization-platform | Tokenization builds | None. Not linked (not relevant to document verification) |
| /services/blockchain-real-estate-crowdfunding, /services/blockchain-reit-tokenization | Investment structures | None. Brief URLs /services/blockchain-for-real-estate-crowdfunding and /services/blockchain-for-real-estate-investment-trusts do not exist; actual slugs are these |
| /faqs/asset-tokenization-faq | Tokenization FAQ | None |
| /case-studies/case-study-smart-contract-escrow-real-estate | Smart contract escrow closings | Low. Linked once in the milestones bullet |
| /blogs/tokenized-real-estate-liquidity | Token liquidity | None |

No existing page targets "blockchain property records", "blockchain property verification" or "what a hash proves vs title search" (grep of pages.mjs, data/*.js, data/*.ts, content/).
