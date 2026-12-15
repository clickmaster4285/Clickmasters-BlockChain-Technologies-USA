# Partner pages SEO package (15 Dec 2026)

Scope: the 9 `/partners/<slug>` detail pages. URLs, redirects, indexing directives and the /partners hub are unchanged.

## Files in this package

- `02-competitor-research.md`: SERP review and content gaps
- `03-keyword-research.md`: focus terms per page (no volumes; Ubersuggest needs re-authorisation)
- `06-fact-check-part-1.md`: Trail of Bits, Certora, Cooley, OpenZeppelin, Chainlink (sources and dates)
- `06-fact-check-part-2.md`: AWS, Alchemy, Magic/Privy, Fireblocks (sources and dates)

## Code changed

- `lib/partner.ts`: new optional fields `relationship`, `services`, `links`, `relatedSlugs`; related partners now use curated `relatedSlugs` (previously every page showed the first three partners).
- `components/partners/PartnerDetailPage.tsx`: removed the generic capability, expertise, process-description and section-intro text repeated on all 9 pages; added a Relationship panel, a "Where X Fits in Our Work" services section and a "Further reading" list; heading levels h3/h4 now honoured.
- `data/partners.js`: all 9 entries corrected and extended (see below).
- `config/title-overrides-2026.ts`: added the missing Certora title, "Certora Partnership: Formal Verification | Clickmasters" (previously the fallback "Certora Partnership | Clickmasters"). `scripts/check-titles.cjs` reports no new issues.

## Relationship model shown on each page

Partner wording is kept (owner confirmed the 9 partnerships on 8 Dec 2026), but no page claims a programme membership, tier, certification, endorsement or joint project. Each Relationship panel states how a client actually gets access:

| Page | Label | Access model |
|---|---|---|
| Trail of Bits | Independent audit firm | Client signs its own engagement; report independent of us |
| Certora | Formal verification tools and services | Prover open source (GPL-3.0); cloud plans and services contracted with Certora |
| Cooley LLP | Legal counsel (client-engaged) | Client engages the firm; we give no legal advice |
| AWS | Cloud platform we build on | Client-owned account; explicitly no APN or endorsement claim |
| Alchemy | Default RPC provider | Client-held account and plan; we are not a reseller |
| Magic / Privy | Embedded wallet providers | Client-held app and plan |
| Fireblocks | Custody platform we integrate | Client-held workspace; no partner-programme membership claimed |
| Chainlink | Default oracle network | Permissionless, pay per use |
| OpenZeppelin | Open-source contract library | MIT library open to anyone; audits are a separate commercial service |

## Main content corrections

- Trail of Bits: added Medusa, AGPL licensing, off-chain scope, Building Secure Smart Contracts, Slither-MCP; consent-only public reports; removed the unverified alternative-firm list (links to our auditors list instead).
- Certora: "all inputs and paths" qualified by loop bounds; `--optimistic_loop` flagged as unsound; open-source date and licence; Solana/Soroban/Sui provers, Gambit; dated pricing; Halmos/Kontrol claim removed.
- Cooley: practice name corrected; "Exchange licensing" and "DAO formation" chips removed (not Cooley credentials); Chambers FinTech 2027 and Dec 2025 litigation expansion added; new requirement-to-contract-control table.
- AWS: "As an AWS partner" removed; AMB migration table for Fabric, public-chain Access and AMB Query; CloudHSM FIPS 140-3 L3 limited to FIPS-mode clusters; KMS signature conversion, sign-only, pricing; Fabric v3 SmartBFT; Node Runners "no SLA".
- Alchemy: viem fallback sample now `retryCount: 1`; CU pricing; Address Activity webhook limit; `alchemy_simulateAssetChanges`; unverified QuickNode "add-on marketplace" removed.
- Magic/Privy: SDK v31 method rename; pricing comparison (MAW vs MAU); Privy SOC 2 and audits; Stripe acquisition (press-reported); Web3Auth renamed; Dynamic now owned by Fireblocks; Solana limitations.
- Fireblocks: default share split; TAP name; API Co-Signer; vault structure; Sandbox asset IDs `ETH_TEST5` / `BTC_TEST`; dated public pricing; "How the Partnership Works" removed.
- Chainlink: Mango Markets reframed (oracles reported correctly; lesson is collateral caps); Data Streams; VRF v2.5 and Automation billing; CCIP Cross-Chain Token and Risk Management Network; frozen sequencer feed list; Pyth Hermes API key.
- OpenZeppelin: v5.7.0 stable; version history; corrected 5.5+ imports; v4-to-v5 upgrade warning; Defender retirement; S&P Global acquisition; Solady wording softened.

Every page now has 3 page-specific FAQs (before: 5 pages had 1, 4 had none), 4 service links and 3 further-reading links, all checked against the live sitemaps.

## Measurements (local production build, text inside `<main>`, 5-word shingles)

| Metric | Before | After |
|---|---|---|
| Average shared 5-grams per page | 50.1% | 17.2% |
| Average highest overlap with any one page | 47.8% | 12.7% |
| Highest pairwise overlap | 51.0% | 15.8% |
| Blocks repeated on all 9 pages | 20 | 0 |
| Blocks repeated on 2+ pages | 25 | 9 (only related-partner card titles and excerpts) |
| Average words in main | 1,162 | 1,154 |
| FAQs | 5 | 27 |

Validation: all 9 pages return 200 with one H1, no skipped heading levels, self-referencing canonicals, unique titles and descriptions, valid JSON-LD (Organization, WebSite, BreadcrumbList). `seo-validate --static` 1,114 passed; `--base` 2,590 passed. Sitemap URL sets unchanged; partner lastmods now 2026-12-15. `tsc` 0 errors, ESLint clean, `npm run build` passed.

## Claims not verified (kept out of the pages, or flagged)

- Alternative audit firms list (removed); Halmos/Kontrol attribution (removed); QuickNode add-on marketplace (removed).
- Solady/Solmate "fewer safety checks" (softened to a neutral description).
- Chainlink Data Streams access terms (not stated).
- Stripe/Privy closing date (only the June 2025 announcement is cited, via press).
- Verified 15 Dec 2026 after the first pass:
  - KMS signatures: AWS's Sign API reference says ECDSA signatures are DER-encoded; AWS's sample repo (aws-samples/aws-kms-ethereum-accounts README) says s must be flipped if greater than secp256k1n/2 (EIP-2) and v recovered separately. The page says "convert s to its low form where needed", which matches.
  - OpenZeppelin v4 to v5: the Backwards Compatibility page (docs.openzeppelin.com/contracts/5.x/backwards-compatibility) says "Major releases should be assumed incompatible" and "It will never be safe for a live contract to upgrade from one major release to another." Page wording changed from "does not support that upgrade path" to match this.
- Vendor-stated figures are attributed as the vendor's claim (Fireblocks 150+ chains).

## Owner follow-ups

1. Confirm the formal relationship type with each company (referral agreement, technology partner listing, or informal). The panels describe access only, so they stay accurate either way.
2. Get Cooley's written OK before keeping its name on the site (attorney-advertising rules).
3. Re-check dated prices (Certora, Alchemy, Magic, Privy, Fireblocks, AWS KMS) every quarter.
4. Re-authorise the Ubersuggest connector if search volumes are wanted.
