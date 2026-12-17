# 01 — Page Audit

**URL:** https://clickmastersblockchaintechnologies.com/services/sustainable-play-to-earn-design
**Merged into it:** https://clickmastersblockchaintechnologies.com/services/blockchain-gaming-economy-design (301, see file 05)
**Audited:** 9 December 2026, from the sources that render the pages: `data/services.ts` entry `sustainable-play-to-earn-design` (~line 2731) and entry `blockchain-gaming-economy-design` (~line 7765, now removed). Mirror text: `md/services/03_healthcare_token_burn.md` and `md/services/03_medical_insurance_nonprofit_campaign_p2e.md` (line ~307, P2E 2.0), `md/services/11_to_20_enterprise_gamefi_tokenization.md` (line ~534, gaming economy design), and `data/md-services.js` (two P2E 2.0 copies ~lines 5334 and 6655, one gaming economy copy ~line 13373, plus a related "Play-to-Earn Economics 2.0" entry ~line 7490 at the dead path `/play-to-earn-economics-sustainable/`). No content page was registered for either URL, so `app/service/[...slug]` rendered the legacy template.

## Page 1: /services/sustainable-play-to-earn-design (legacy)

| Element | Live value | Problem |
|---|---|---|
| Title / H1 | "P2E 2.0 — Sustainable Play-to-Earn Design Without Token Death Spirals" | 69 characters; a title override ("Sustainable Play-to-Earn Game Design \| Clickmasters") already existed, so the H1 and title disagreed |
| Intro | "First-generation P2E games (Axie Infinity, STEPN) demonstrated both the model's potential and its failure modes" | No dates, no sources, no account of what actually failed |
| "Revenue-backed rewards" | "If 1,000 players each pay $10/month: that $10,000/month funds the reward pool. No token printing required." Lists "corporate wellness contracts" as revenue | Arithmetic only; no mechanism capping payouts at the funded amount; "corporate wellness contracts" is off-topic (copied from a fitness context) |
| "Non-tradeable vs tradeable token separation" | Non-tradeable earning currency plus a tradeable "prestige token" | Sound idea, kept and extended (currency model table) |
| "Real gameplay first" | "if player count drops 90%, you have a farm, not a game. Sustainable P2E games retain 70%+ of players even when reward rates decrease" | **Unsourced numbers** (90%, 70%+); removed. The test itself (a cohort without rewards) is kept without thresholds |
| "Dynamic reward adjustment" | "Fewer players = each player earns a larger share" | Kept as the reward budget principle, with caps |
| Python code "The Sustainable P2E Revenue Model" | Function computing revenue, profit and a 50% reward pool | Runs (Python 3, checked in the scratch folder: 50,000 MAU example returns a $64,962.50 pool, $1.30 per player) but: tournament entry fees counted as revenue although they normally fund prizes; the 50% share is arbitrary; no output shown on the page; not a design tool. Replaced by an illustrative worked example table, no code |
| FAQ (1) | Why SLP collapsed "when the game was generating hundreds of millions in revenue"; "millions of players in developing countries sold 100% of their SLP rewards daily" | **Unsourced** revenue and behaviour claims; "never a mechanism tying SLP emission to actual game revenue" is plausible but stated as fact without source. Replaced by the dated Decrypt/Sky Mavis account (February 2022) |
| Internal links (data) | `/gamefi-development-company/`, `/play-to-earn-economics-sustainable/`, `/gamefi-anti-bot-sybil-resistance/` | All three are dead legacy root paths (no such routes; the GameFi page lives at `/services/gamefi-development-company`) |
| Schema | Article, FAQPage, BreadcrumbList | FAQPage with one question |

About 330 words of prose plus code. Nothing on faucets and sinks as a system, currency models, emission caps, contract enforcement, stress tests, Ronin, STEPN facts, Axie's 2026 changes, store rules, securities or gambling questions, roles, process or cost.

## Page 2: /services/blockchain-gaming-economy-design (legacy, merged)

| Element | Live value | Problem |
|---|---|---|
| Title / H1 | "Blockchain Gaming Economy Design — From Player Acquisition to Long-Term Retention" (80 chars) | Same intent as page 1 (designing a game economy that lasts); the GameFi package already flagged the overlap |
| "The Acquisition Funnel" | Five stages: organic discovery, free onboarding, free core loop, mid-game tokens, late-game NFTs. "Axie Infinity required $300–$1,000 in NFTs at peak" | Funnel is valid design advice and is **kept** (H2 "The Player Journey From First Session to Ownership"). The $300–$1,000 figure is unsourced and removed |
| "Retention Mechanics" | Competitive ladder, guilds, seasonal content every 3 months, achievement permanence | Kept (non-financial motivation, ladder, guilds, seasons). "Achievement permanence ... even if the game shuts down" is qualified: the record persists only if its metadata stays reachable |
| "Player Economic Segmentation" | Casual 60–70%, competitive 20–30%, investors 5–10%, guild managers 5% | **Unsourced percentages** (and they can sum past 100%); removed. The four player types are kept without a mix |
| FAQ (1) | "US players are the largest market by ARPU"; "NFT sales to verified non-securities purchasers" | Unsourced market claim; "non-securities purchasers" is not a legal category. Removed; replaced by the dated rules table and "your counsel decides" |
| Internal links | `/gamefi-development-company/`, `/gamefi-tokenomics-design/`, `/gamefi-play-to-earn-economics/` | All dead legacy paths |

## Errors to correct on the new page

1. Remove all unsourced numbers (90%, 70%+, $300–$1,000, segment percentages, "hundreds of millions in revenue").
2. Replace the Python model with an illustrative, labelled worked example; no code.
3. Add the dated record: Axie SLP changes (February 2022), Ronin (23 March 2022), STEPN GST (2022), CoinGecko failure count (November 2023), Axie play-and-own (September 2022) and the January 2026 SLP farming removal and bAXS announcement.
4. Add the design method: reward budget from revenue, faucets and sinks, currency models, emission caps enforced in code, stress tests.
5. Add the rules that shape a design (SEC/CFTC Release 33-11412, Apple 3.1.1 and 3.1.5, Google Play, Steam, paid random rewards, sweepstakes), short and linked to the industry page for depth; not legal advice.
6. Fold in the valid parts of the gaming economy design page, then 301 it here.
7. Fix internal links to live URLs.

## Duplicate entries

`data/services.ts` has one entry for each slug (checked). The `sustainable-play-to-earn-design` entry is left in place and shadowed by the content page (as for the other service packages). The `blockchain-gaming-economy-design` entry has been removed (required by the 301 pattern; `seo-validate` fails a redirect whose source still exists in `data/`).

## Score before

19/100 on the rubric in file 10 (thin; unsourced benchmarks; a code sample that teaches little; one FAQ with unsourced claims; three dead links; a twin page splitting the topic).
