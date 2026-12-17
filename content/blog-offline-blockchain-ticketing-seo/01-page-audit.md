# 01 — Target page audit, content audit and URL decision

Date: 16 December 2026. Supporting article for `/services/blockchain-development-sports`. Source read: `content/blockchain-development-sports-seo/11-page-content.md` (about 4,000 words).

## Target service page (read only, not changed)

- SEO title: "Blockchain for Sports: Fan Tokens, Ticketing | Clickmasters"
- Meta: "Blockchain for sports teams and leagues: fan tokens, digital tickets, collectibles and memorabilia records, built around 2026 SEC, FTC and ticketing rules."
- H1: "Blockchain for Sports Teams and Leagues: Fan Tokens, Ticketing and Collectibles"
- H2s: What Has Worked in Sports, and What Has Not; US Rules That Shape a Sports Blockchain Product; What We Build for Sports Organizations; Fan Tokens Without Turning Them Into Securities (H3 Fan polls that count each vote once); How Blockchain Ticketing Works for Sports Events; Memorabilia Authentication on a Blockchain; Choosing a Blockchain for a Sports Product; Mistakes We Correct; Who Does What; How We Build It; Cost; Related; FAQ (10); Plan Your Fan Product.
- Intent: commercial. Primary keyword "blockchain for sports"; secondary keywords include "blockchain ticketing for sports" and "NFT tickets for sports events".
- Ticketing coverage: a five-step lifecycle (primary sale, holding, transfer and resale, entry with a rotating code, after-game badge); purchase limits per verified fan. Its products table says "the gate still scans a rotating code; the chain is the record behind it". Its "Who Does What" table says "Primary ticketing system and gate scanners: we integrate with your provider". "Game-day load" appears in testing, and "Tens of thousands of tickets and badges in a few hours" in chain selection.
- **Not covered:** offline validation, scanner synchronization, duplicate entry across gates, refunds and transfers during outages, scan timestamps, reconciliation and attendance rules.
- Links out: /services/biometric-wallet-authentication, /process/nft-royalty-mechanics, /tools/blockchain-technical-due-diligence, /process/smart-contract-audit-process, /services/blockchain-post-launch-support, /cost/nft-development-cost, /services/nft-development-company, /industries/blockchain-development-media, /industries/blockchain-development-gaming, /services/gamefi-development-company, /howto/how-to-build-blockchain-loyalty-program, /services/asset-tokenization-platform. CTA: "Plan Your Fan Product".

## Existing content audit

| Page | Ticketing coverage | Offline or scanner sync? |
|---|---|---|
| /services/blockchain-development-sports | Lifecycle, rotating codes, resale rules | No |
| /case-studies/case-study-nft-ticketing-music-festival | ERC-1155 tickets on Polygon, resale cap, gate check | No. Says "Check tickets on-chain at the gate" (see concerns) |
| /industries/blockchain-development-media | Ticket fees, FTC all-in pricing, fan access | No |
| /services/nft-development-company, /blogs/nft-marketplace-architecture, /process/nft-royalty-mechanics | Contracts, marketplaces, royalties | No |
| /services/blockchain-qa-testing-strategy | Testing strategy | No offline-scanner content |
| /services/biometric-wallet-authentication | Passkey-secured wallets | No |
| /services/blockchain-post-launch-support | Maintenance | No |
| Legacy md-services entries ("ticketing_defender_eip4626" and others) | Not routed as pages | — |

`grep -l -i offline` across all content, filtered for scan, ticket or gate, finds no page covering offline ticket scanning.

## Content-gap assessment

1. The service page covers what a blockchain sports ticket is and its lifecycle and rules, at a commercial level.
2. Ticketing also appears in the festival case study (outcome-focused) and the media industry page (regulatory). There is no ticketing guide.
3. No content covers offline scanning or scanner reconciliation.
4. **Uncovered intent:** technical and operational. How do gates validate tickets when connectivity fails? How are duplicate entries across scanners handled? How do scans sync and reconcile? Where does blockchain stop?
5. **Why it is distinct:** it covers the access-control layer the service page assigns to "your ticketing partner" and integration, not the token or product design.
6. **How it supports the target:** it explains the gate side of the service page's "the chain is the record behind it" and links there for the product build. It avoids the head terms "blockchain for sports" and "blockchain ticketing for sports".

## URL decision

The brief's `/howto/offline-blockchain-sports-ticketing` is provisional, and `/howto/` is a legacy route. New articles use `/blogs/<slug>`. Final URL: **/blogs/offline-blockchain-ticketing**. It matches the primary keyword and is not used in data/blogs.ts, data/howtos.js, pages.mjs or paths.json.
