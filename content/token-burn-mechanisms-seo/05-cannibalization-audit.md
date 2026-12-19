# 05 — Cannibalization Audit

**Checked:** 8 December 2026 against the sitemap (552 paths), `data/services.ts`, `data/content-pages/*.json`, `components/landing/nav-config.ts`, and the local render of each page below (all HTTP 200). `/services/tokenomics`, `/services/tokenomics-design`, `/services/blockchain-tokenomics-design`, `/services/token-development` and `/cost/token-development-cost` return 404: the site has no tokenomics or token development service page.

## 1. Decision: keep and differentiate this URL; recommend a 301 for one duplicate

- This is the only page whose title, H1 and slug target "token burn mechanisms". The registered how-to links here with that exact anchor, and seven tokenomics and launch pages link here in related cards.
- The adjacent pages cover the whole token (launch steps, tokenomics hiring, templates, a simulator). None covers burn methods, supply accounting, buyback execution, burn exploits or the SEC/IRS/FASB points. Keeping the page as the burn depth page does not compete with them.
- **One page duplicates the topic and cannot be differentiated:** `/services/healthcare-token-burn-mechanisms` (legacy `data/services.ts` entry, ~line 4603). Its live title is "Concentrated Liquidity Healthcare Tokenomics \| Clickmasters", its H1 reads "Concentrated Liquidity Healthcare Tokenomics — Token Burns and Deflationary Mechanisms", its only content is a revenue-funded buyback-and-burn contract ("HealthDataProtocolBurn", 20% of revenue) and a FAQ on buyback percentages, and its meta description repeats the H1. It has no healthcare-specific substance and mixes in an unrelated term ("concentrated liquidity"). **Recommendation: 301 `/services/healthcare-token-burn-mechanisms` → `/services/token-burn-mechanisms`**, remove it from the sitemap and related-card pools, and update any card that labels it "Concentrated Liquidity Healthcare Tokenomics". Not actioned (outside this task's scope; needs owner sign-off).

## 2. Related pages

| Page | Live title | Overlap | Resolution |
|---|---|---|---|
| `/howto/how-to-launch-a-token` (registered; nav "Token Development") | How to Launch a Token: Step-by-Step Guide | Low–medium: "Minting and burning" bullet, burnable flag in contract table | How-to keeps launch steps and the overall contract set; links here ("token burn mechanisms"). This page links back with anchor "token contract decisions" |
| `/comparison/hire-tokenomics-designer` | Hire a Tokenomics Designer | Low: tokenomics design as a whole | Linked as "hiring a tokenomics designer"; page says it covers only the burn and its code |
| `/calculators/token-economics-simulator` | Token Economics Simulator | Low–medium: burn rate input, "Net supply change = Minted − Burned" | Linked for net-supply modelling; no simulator terms in headings |
| `/templates/tokenomics-audit-template` | Tokenomics Audit Template | Low (burn×8 is mostly related cards) | Linked as a supply-question checklist |
| `/templates/token-economics-whitepaper-template` | Token Economics Whitepaper Template | Low: "sinks" section | Not linked |
| `/templates/defi-tokenomics-modeling-template` | DeFi Tokenomics Model Spreadsheet | Low | Not linked |
| `/templates/erc20-token-template` | ERC-20 Token Contract Template | Low (no burn mention) | Linked as the base contract |
| `/comparison/erc20-vs-erc721-vs-erc1155` | ERC-20 vs ERC-721 vs ERC-1155 | None on burns | Not linked |
| `/comparison/how-to-launch-a-token` (legacy) | Token Launch: Design to Exchange Listing | Low: "sinks (what burns tokens…)" | Not linked (see §5.4) |
| `/howto/how-to-launch-token-checklist`, `/tools/token-launch-checklist` | How to Launch a Token Step by Step; Token Launch Readiness Checklist | Low: "burn" tested in checklist | Checklist linked in Related |
| `/services/smart-contract-development` (registered) | Smart Contract Development Services | Low: "mint and burn authority", "whether burns are user-initiated, fee-based or programmatic" | Up-link (Related, first item) |
| `/services/vetoken-governance-economics` | veToken Governance Economics | Low (locks, not burns) | Linked as the "lock instead of burn" alternative |
| `/services/defi-vesting-attack-vectors` | Token Vesting Attack Vectors | Low | Linked: unlocks that burns must outpace |
| `/services/concentrated-liquidity-market-making` (registered) | Concentrated Liquidity Market Making Systems | None (fee switch mentioned there only as LP income) | Not linked |
| `/cost/smart-contract-development-cost` | Smart Contract Development Cost | None | Linked for budgets; no figures repeated |
| `/case-studies/case-study-gamefi-tokenomics-bear-market` | GameFi Tokenomics: Illustrative Case Study | Low: "LOOT burned monthly" | Not linked (see §5.3) |

## 3. Keyword ownership

| Keyword | Owner | This page |
|---|---|---|
| token burn mechanism(s); burn mechanism design; buyback-and-burn contract; fee burn; ERC20Burnable / burn vs dead address; redemption burns; burn exploits | **This page** | Own (title, H1, first sentence) |
| how to launch a token; token launch checklist | How-to / tools | Link only |
| tokenomics design / designer; token economics simulator; tokenomics audit | Comparison / calculator / template | Link only, not in headings |
| ERC-20 template; ERC standard comparison | Templates / comparison | Link / not linked |
| smart contract development; its cost | Service / cost page | Up-link / link, no figures |
| veToken, vesting, MEV protection | Their pages | Link only |

## 4. Nav and pillar

- **No nav change.** Nav "Token Development" (What We Do › Development) points to `/howto/how-to-launch-a-token`, which links here with the exact anchor. A burn depth page is too narrow for the nav. No pillar under `/services/` covers tokens; if the owner later builds a token development pillar, this page should sit under it.
- `kicker` "Token Development" (matches the nav label); breadcrumb Home › Services (same as the other depth pages).

## 5. Issues found on other pages (not actioned)

1. **Duplicate legacy entries:** `data/services.ts` defines `token-burn-mechanisms` twice (ids 5 and 8). The `/services` listing links to this URL twice (checked 8 Dec 2026), one card per entry, with the legacy title and excerpt. Remove one entry and update the other's `title`/`excerpt` (or make the listing read content-page metadata).
2. **`/services/healthcare-token-burn-mechanisms`:** garbled title/H1 ("Concentrated Liquidity Healthcare Tokenomics"), meta description equals H1, unsourced buyback allocation advice ("reinvest 80–90%… up to 50% of excess revenue to buyback-and-burn is defensible"), template "Build 3–8 weeks" blocks; source entry lists internal links to non-existent paths (`/blockchain-tokenomics-design/`, `/defi-tokenomics-stress-testing/`). Recommend the 301 in §1.
3. **`/case-studies/case-study-gamefi-tokenomics-bear-market`:** title says "Illustrative Case Study", but the body shows "LOOT token price vs launch +34%" and "Figures as reported by the client six months after launch", which reads as a real client result and a price outcome. Align the wording with "illustrative" or remove the price figure.
4. **"How to launch a token" cannibalization:** `/comparison/how-to-launch-a-token` ("Token Launch: Design to Exchange Listing") and `/howto/how-to-launch-token-checklist` ("How to Launch a Token Step by Step") both target the phrase owned by the registered `/howto/how-to-launch-a-token`. Consider 301s or re-targeting.
5. **Legacy text** in `md/services/01_concentrated_liquidity_healthcare_token_burn.md` and `md/services/03_healthcare_token_burn.md` repeats the legacy burn copy; remove or correct if anything consumes it.
6. **Style guide conflict (carried over):** `md/CLICKMASTERS_CONTENT_STYLE_GUIDE.md` still requires an NDA line; the owner rejected it. This page has none.
