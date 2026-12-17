# 01 — Page Audit (legacy page)

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-nonprofit-donor-engagement
**Audited:** 9 December 2026

## Where the legacy page came from

| Source | What it holds |
|---|---|
| `data/services.ts` (one entry, `slug: "blockchain-nonprofit-donor-engagement"`, line ~3244) | Title "Blockchain for Nonprofits — Donor Engagement and Impact Transparency", description, excerpt, 4 FAQs, 5 text sections (donation and grant tracking, impact records, US tax rules, donor privacy, when blockchain is not right), CTA. No code block. **No duplicate entries** (checked) |
| `config/title-overrides.ts` | "Blockchain for Nonprofits — Donor Engagement \| Clickmasters" (set to avoid a clash with the nonprofit comparison article). Superseded by the new `title-overrides-2026.ts` entry, which takes precedence in `config/metadata.ts`; not edited |
| `md/services/05_nonprofit_organic_p2p_reit_game_royalty_stablecoin.md` and `md/services/03_stablecoin_mechanisms.md`; `data/md-services.js` (two copies, lines ~7217 and ~8576) | The original draft: an `NonprofitImpactNFT` ERC-1155 contract and one FAQ claiming "Early adopters of NFT-based impact reporting (Givewell partners, some environmental nonprofits) report … higher retention" |

The `data/services.ts` entry had already been partly cleaned (its FAQ on retention now says there is no strong evidence). The markdown draft has not.

## Errors found

| # | Problem | Where | Severity |
|---|---|---|---|
| 1 | **Contract does not compile.** `NonprofitImpactNFT` uses `onlyNonprofitAdmin`, which is never defined (solc 0.8.28: `DeclarationError: Identifier not found or not unique`), has no import and no constructor for ERC1155's required URI | md draft / md-services.js | High (if ever rendered) |
| 2 | **Impact tokens are transferable ERC-1155 tokens**, so they can be traded; the legacy services.ts text recommends "ideally non-transferable" but the code does the opposite | md draft; services.ts section 2 | Medium |
| 3 | **Unsourced claim**: "Givewell partners … report … higher retention" and "increase retention and average gift size" | md draft intro and FAQ | High (fabricated-looking evidence) |
| 4 | **Grant management mixed in**: section "Transparent Donation and Grant Tracking", "Milestone-based grants" bullet; this topic is owned by `/services/blockchain-nonprofit-grant-management` (written earlier today) | services.ts | Medium (cannibalization) |
| 5 | **Tax summary incomplete or loose**: "Selling within three years generally triggers Form 8282" without saying it applies only to Section B (over $5,000) property, the 125-day deadline, the donor copy or the exceptions; no mention of the donee signature meaning, quid pro quo rules for perks, the 2026 non-itemizer deduction excluding noncash gifts, Schedule M or ASU 2023-08 | services.ts section 3 | Medium |
| 6 | **"Hashed receipts link on-chain entries to audited accounting records"** and multisig payouts: generic, mostly grant/disbursement content | services.ts section 1 | Low |
| 7 | **Dead `internalLinks`**: `/blockchain-development-nonprofits/` (no such route), `/carbon-credit-tokenization/` (no root route; only a case study exists), `/how-to-build-blockchain-loyalty-program/` (lives at `/howto/...`). Not rendered by the service template, but wrong | services.ts | Low |
| 8 | **Thin**: ~600 words of section text, no table, no sources, no dates, no process, no cost, no "who does what" | services.ts | High for SEO |
| 9 | **Title**: 60 chars with an em dash, built around "Blockchain for Nonprofits", the comparison article's head term | title-overrides.ts | Medium |

## What was right and kept (rewritten)

- Crypto as property, Form 8283 above $500, qualified appraisal above $5,000, CCA 202302012 (now verified in the PDF).
- Acknowledgments for $250 or more "without valuing them" (verified against the IRS page).
- Donor privacy points (names off-chain, fresh addresses, opt-in recognition).
- "Accept crypto without holding it" through a processor as the safest start.
- "When blockchain is not the right tool" (now the "Choosing a setup" table).

## Legacy SEO score

**25 / 100** (rubric in file 10).
