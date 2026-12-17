# NFT Royalties for Game Assets (service page): SEO Content Package

**Page:** https://clickmastersblockchaintechnologies.com/services/nft-game-asset-royalties (URL unchanged)
**Prepared:** 9 December 2026
**Status:** cannibalization decision (distinct game-item angle; no redirect; generic "NFT royalties" left to `/process/nft-royalty-mechanics`), then the full package. Registered (`scripts/content-pages/pages.mjs`, `data/content-pages/index.ts`, title and description overrides) and built (14 sections, 10 FAQs), replacing the legacy `data/services.ts` entry at the same URL (that file is untouched). `seo-validate --static` (785/0/0), `check-titles` and `tsc` pass. **Render-checked** on this repo's running dev server (port 3000, left running). Not committed or deployed.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | Legacy state and errors (non-compiling Unity sample on an old thirdweb SDK pattern, display-only royalty, unsourced "2.5-5%", Unreal promised but absent, dead links) |
| `02-competitor-research.md` | 3 queries; vendor pages, platform docs, education hubs, research, news (typical ≈ 40–45); gaps |
| `03-keyword-research.md` | Primary "NFT royalties for game assets"; generic royalty, art, GameFi and P2E terms kept off; must-not-target list |
| `04-audience-and-search-intent.md` | Segments (monetization, economy, platform, UGC, legal partner, stuck projects) |
| `05-cannibalization-audit.md` | **Decision: distinct, keep**; royalty-enforcement legacy page assessed (recommend 301 to the process page, not applied); keyword ownership |
| `06-fact-check-and-evidence.md` | EIP-2981, OpenSea help/docs, Operator Filter dates, Magic Eden 2026 exit and Solana policy, Blur (2024, current unconfirmed), Creator Token Standards, Metaplex Core, Roblox resale split, SEC release fn 60 (PDF), Apple 3.1.1, Google Play, Steam; compiled sketch; legacy claims removed |
| `07-content-strategy.md` | Positioning, split from related pages, outline |
| **`08-recommended-page-draft.md`** | **Metadata, owner-confirm items, plus a body identical to file 11** |
| `09-on-page-seo-and-internal-links.md` | Metadata, heading tree, 13 internal destinations, inbound links, schema |
| `10-images.md` | Images and alt text (generated) |
| `10-quality-review.md` | Verification incl. render check, **SEO score 21 → 91** (typical competitor ~45), owner confirmations, problems on other pages |
| `11-page-content.md` | Build source |
| `registration.json` | `PAGES` entry |

Images: `scripts/content-images/pages/nft-game-asset-royalties.mjs` → `public/images/nft-game-asset-royalties/` (`node scripts/content-images/generate.mjs nft-game-asset-royalties`).

## Metadata

- **SEO title (57):** NFT Royalties for Game Assets and Creators | Clickmasters (was "NFT Royalties for Game Assets | Clickmasters" with the H1 as description)
- **Meta description (153):** NFT royalties for game assets: ERC-2981 item royalties, in-game markets that enforce them, UGC creator shares, and what outside marketplaces pay in 2026.
- **H1:** NFT Royalties for Game Assets: In-Game Markets, Creator Shares and ERC-2981

## Key decisions

1. **Keep, not redirect** (file 05): the royalty-enforcement page is generic and overlaps the process page, not this one; this URL already receives game-specific anchors from three registered pages.
2. **Where the royalty is paid** leads the page: own market always; enforcing marketplaces only with ERC-721C/1155C (or a Metaplex Core allowlist); optional elsewhere; nothing on direct transfers.
3. **Dated marketplace policies:** OpenSea (ERC-721C-only enforcement, help article Jan 2026, docs Aug 2026), Magic Eden (EVM wind-down announced Feb 2026), Blur (Nov 2024 policy, current unconfirmed).
4. **Creator shares** grounded in Roblox's published resale split and the SEC/CFTC release footnote on creator royalties; holders never get revenue.
5. **Corrected code:** compiled `GameItems` + `GameMarket` sketch (transfers only via the game's market, per-item creator royalty, one-transaction split), labelled illustrative and not audited.
6. **No invented proof:** no game clients, no rate benchmark, costs copied from the GameFi cost guide and labelled as starting points.

## Owner to confirm

Game royalty work and "takeover or rescue" as services; no relationship with named platforms; cost starting points; legal review of store rules, SEC reading and tax sentence; Blur's current setting.

## Problems found elsewhere

- `/services/nft-royalty-enforcement-architecture` (legacy, live): Operator Filter-era content; recommend 301 to `/process/nft-royalty-mechanics` or a rewrite.
- `/process/nft-royalty-mechanics`: outdated OpenSea and Blur statements, unsourced "90–95%" and "0–10%" figures.
- `/cost/nft-development-cost`: says EIP-2981 makes marketplaces pay "automatically".
- Magic Eden mentioned as a marketplace in several data files; EVM side closed in 2026.
