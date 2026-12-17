# 05 — Cannibalization Audit

**Decision: keep this URL and write the full package. Merge `/services/blockchain-gaming-economy-design` into it and 301 that URL here** (approved by the owner on 8 December 2026).

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/calculators.js`, `data/case-studies.js`, `data/faqs.js`, `data/services.ts`, `data/md-services.js`, registered content pages in `scripts/content-pages/pages.mjs` and `config/content-redirects.json` (no key for either slug before this change).

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/blockchain-gaming-economy-design` (legacy `data/services.ts`) | Same intent: designing a game economy that lasts. Its funnel, retention and segmentation content is a subset of play-to-earn economy design | **Twin. Merged and 301-redirected here** (see below) |
| `/services/gamefi-development-company` (content page) | Has an "Economy Design Before Contracts" H2 and a shakeout section; its package assigns "sustainable play-to-earn" / "P2E 2.0" to this URL and links here twice | Different intent (choosing a company to build the game). This page links there for the build and does not target "GameFi development company" |
| `/industries/blockchain-development-gaming` (content page) | "What Happened to Play-to-Earn", "Designing an Economy That Survives a Falling Token Price", US rules in depth; links here | Industry overview. This page keeps its rules section short and links to that page's `#us-regulatory-and-compliance-requirements` anchor |
| `/comparison/gamefi-vs-traditional-gaming` (legacy comparison) | Economic model comparison | Comparison intent; linked from key points and Related |
| `/calculators/token-economics-simulator`, `/case-studies/case-study-gamefi-tokenomics-bear-market`, `/services/token-burn-mechanisms`, `/services/vetoken-governance-economics`, `/hire/hire-tokenomics-designer` (in `comparisons.js`) | Token economics tools and content | Tools, case study and component services; the first three are linked. No other page targets "play-to-earn game design" |
| `/cost/gamefi-development-cost` | Tokenomics design and "P2E mechanic added to existing game" prices | Cost intent; source of this page's starting points |

## The merge (applied)

1. **Substance folded in** from the gaming economy page: the five-stage player journey (free start, core loop without money, rewards mid-game, ownership late game), retention mechanics (ladder, guilds, seasons, lasting records, qualified), and the four player types without percentages. Not carried over: the unsourced "$300–$1,000 to start" Axie figure, the 60–70% / 20–30% / 5–10% / 5% segment mix, "US players are the largest market by ARPU" and "verified non-securities purchasers".
2. **301:** `"/services/blockchain-gaming-economy-design": "/services/sustainable-play-to-earn-design"` added to `config/content-redirects.json` (target is a live page and not a redirect key).
3. **Entry removed:** the single `data/services.ts` entry `blockchain-gaming-economy-design` (44 lines). The mirror text in `md/services/11_to_20_enterprise_gamefi_tokenization.md` and `data/md-services.js` (~line 13373) is not routed at that URL and is left (listed in file 10 §6).
4. **Internal links replaced** (exact links to the old URL):
   - `content/blockchain-development-gaming-seo/11-page-content.md` and `08-…`: "see [blockchain gaming economy design]…" → "[sustainable play-to-earn design]"; the two Related items merged into one ("…reward models that do not depend on new buyers, plus acquisition, retention and player segments").
   - `content/gamefi-development-company-seo/11-page-content.md` and `08-…`: the fit-check table cell now links only this page; the metadata comment's not-targeted list now names this URL as owner of "blockchain gaming economy design".
   - `content/blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md`: "[Gaming economy design]" → "[Play-to-earn game design]" (this page).
   - `data/industries.js` (legacy gaming entry, shadowed): the same two edits as the gaming page.
   - Rebuilt JSON: `blockchain-development-gaming.json`, `gamefi-development-company.json`, `blockchain-solutions.json` (link changes only).
   - Analysis files in other packages (01/03/05/09/10) still mention the old URL as history; not edited.

## Keyword ownership

| Keyword | Owner |
|---|---|
| sustainable play-to-earn (game) design, play-to-earn game design, P2E tokenomics, play-to-earn economy design, blockchain gaming economy design, faucets and sinks, dual-token model, emission caps, play-and-earn / play-and-own | **This page** |
| GameFi development company | `/services/gamefi-development-company` |
| blockchain development for gaming; blockchain gaming; US gaming law in depth | `/industries/blockchain-development-gaming` |
| GameFi vs traditional gaming | `/comparison/gamefi-vs-traditional-gaming` |
| GameFi development cost | `/cost/gamefi-development-cost` |
| token burn mechanisms; token economics simulator | Their pages |

## Inbound links

After the change: `/services/gamefi-development-company` (×2), `/industries/blockchain-development-gaming` (×3), `/services` hub (`blockchain-solutions` card) and the 301 from the old URL. Recommended (not applied): `/cost/gamefi-development-cost` could link "tokenomics design" here when its legacy text is rewritten.
