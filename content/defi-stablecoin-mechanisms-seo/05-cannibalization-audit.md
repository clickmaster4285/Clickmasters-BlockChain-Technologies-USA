# 05 — Cannibalization Audit

**Decision: distinct. Keep the URL and write the full package. No new redirect.** (Confirms the 8 December 2026 lightweight decision; this file replaces it.)

Checked 9 December 2026: `data/services.ts`, `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/listicles.js`, `data/news.js`, `data/glossary.js`, every registered page in `scripts/content-pages/pages.mjs` and its `03-keyword-research.md`, and `config/content-redirects.json`.

## 1. Twin check against registered DeFi and stablecoin pages

| Candidate | Primary keyword (from its file 11) | Overlap | Verdict |
|---|---|---|---|
| `/services/defi-stablecoin-mechanics` | — | Same subject | Already 301s here (`content-redirects.json` line 78); not in `services.ts` any more. One hop, target live |
| `/services/defi-development-company` | defi development company | One H3 "Stablecoin mechanisms" paragraph, one cost row, GENIUS note; links here twice for depth | Not a twin. This page stays off "DeFi development company", "stablecoin protocol development", "overcollateralized stablecoin development" |
| `/services/web3-digital-assets` | web3 and digital asset development | Stablecoin payments H3, "issue our own stablecoin?" FAQ; links here for collateral-backed designs | Not a twin (payments/pillar). Off "stablecoin payments for business" |
| `/services/crypto-payment-gateway-development` | crypto payment gateway development | "stablecoin payment gateway development / USDC payment gateway" | Not a twin. Linked for "pay or get paid in stablecoins" |
| `/services/concentrated-liquidity-market-making` | concentrated liquidity market making | None | — |
| `/services/token-burn-mechanisms` | token burn mechanisms | None (supply burns, not pegs) | — |
| `/services/blockchain-p2p-lending-platform` | P2P lending platform development | None (loan notes, not stablecoins) | — |
| `/services/blockchain-consulting-banks` | blockchain consulting for banks | "GENIUS Act readiness for banks", "tokenized deposit or stablecoin decision", bank stablecoin subsidiary | Not a twin. Linked from the rules section; this page does not target bank-subsidiary terms |
| `/industries/blockchain-development-fintech`, `/industries/blockchain-development-finance` | blockchain development for fintech / finance | Stablecoin payouts; bank issuance FAQ | Different intent; fintech lists "launching your own stablecoin" as out of scope |
| `/case-studies/case-study-stablecoin-payroll-protocol`, `/case-studies/case-study-defi-lending-protocol` | case-study queries | Production examples | Not linked (see file 10 §6) |
| `/news/us-stablecoin-legislation` | GENIUS Act / US stablecoin legislation | Law news | Linked; this page summarises rules only as design inputs |
| `/comparison/cbdc-vs-stablecoin`, `/comparison/cbdc-vs-stablecoin-vs-cryptocurrency` | cbdc vs stablecoin | Who issues | Linked once; not targeted |
| `/cost/defi-development-cost` | defi development cost | Stablecoin protocol cost row | Price copied and linked; not targeted |
| Legacy `/services/defi-*` pages (liquidation bot, perpetuals, MEV, etc.) | — | None on peg mechanics | — |
| `/listicles`, `/howto`, `/process`, `/hire`, `/glossary` | — | No stablecoin-mechanism slug (`hire-defi-developer` mentions DAI in passing) | — |

## 2. Who owns "stablecoin development"?

Searched the same files for "stablecoin development", "stablecoin issuance", "issue a/our own stablecoin":

- **No page targets it.** No data file contains the phrase. No registered page lists it as primary or secondary.
- `content/blockchain-development-hr-seo/03-keyword-research.md` line 113 assigns "stablecoin development / stablecoin issuance" to a "Stablecoin/payments services page" that **does not exist**.
- `content/blockchain-development-fintech-seo/03` lists "launching your own stablecoin" and "stablecoin issuance for banks" as **out of scope**.
- `/services/defi-development-company` holds the narrower "stablecoin protocol development" (Med-Low, flagged "watch overlap with stablecoin pages") and "overcollateralized stablecoin development" (long tail), with one paragraph of coverage that hands depth to this URL.
- `/services/blockchain-consulting-banks` owns the bank-subsidiary decision; `/services/web3-digital-assets` answers "should we issue our own stablecoin?" in one FAQ.
- The CBDC comparisons, costs, industries and process data contain no build-intent stablecoin page.

**Decision (on the evidence):** this page takes **"stablecoin development" as a secondary keyword**, not the primary. It is the only page with depth on how a stablecoin is designed and built, and the DeFi page already sends stablecoin depth here. The phrase appears in the "Build, Integrate or Issue" H2 lead, one FAQ question ("How much does stablecoin development cost?") and the metadata comment. Title, H1 and URL stay on "stablecoin mechanisms", which matches every inbound anchor. The DeFi page keeps "stablecoin protocol development" and "overcollateralized stablecoin development".

**Owner question:** should "stablecoin development" become this page's **primary** (title "Stablecoin Development: …", H1 change), or should a separate issuer-side stablecoin development page be created later? The SERP for "stablecoin development company" is agency pages selling issuance (file 02), which is closer to commercial build intent than this page's design focus. Until decided, keep it secondary here and do not let it drift onto the DeFi page.

## 3. Keyword ownership

| Keyword | Owner |
|---|---|
| stablecoin mechanisms; how stablecoins maintain their peg; stablecoin peg mechanism; types of stablecoins (design); collateralized vs algorithmic; CDP stablecoin design; delta-neutral stablecoin; stablecoin depeg risk | **This page** |
| stablecoin development (secondary, pending owner decision) | **This page** |
| defi development company; stablecoin protocol development; overcollateralized stablecoin development | `/services/defi-development-company` |
| defi development cost | `/cost/defi-development-cost` |
| stablecoin payments for business | `/services/web3-digital-assets` |
| stablecoin payment gateway / USDC payment gateway | `/services/crypto-payment-gateway-development` |
| GENIUS Act readiness for banks; stablecoin subsidiary | `/services/blockchain-consulting-banks` |
| GENIUS Act; US stablecoin legislation | `/news/us-stablecoin-legislation` |
| cbdc vs stablecoin | `/comparison/cbdc-vs-stablecoin*` |
| oracle integration | `/process/blockchain-oracle-integration` |

## 4. Inbound links

Unchanged and all still valid: `/services/defi-development-company` (2), `/services/web3-digital-assets` (1), `/solution` (1). Recommended (not applied): `/services/crypto-payment-gateway-development` could link "how stablecoins hold their peg" here; `/news/us-stablecoin-legislation` could link "stablecoin mechanisms" from its reserves paragraph.

## 5. Duplicate entries

One `data/services.ts` entry for this slug; shadowed by the registered content page, file not edited.
