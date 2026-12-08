# /service/defi-stablecoin-mechanisms: Survivor Package (lightweight)

**Page:** https://clickmastersblockchaintechnologies.com/service/defi-stablecoin-mechanisms (legacy `slug: "defi-stablecoin-mechanisms"`, `data/services.ts` 3622–3666 on 8 Dec 2026; single entry)
**Prepared:** 8 December 2026
**Status:** decision documented. **Lightweight package** (01 + 05 + README only). Nothing registered, no content written; no file outside this folder edited. Files 02–11 are a separate job.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy page renders, each claim with its problem, twin comparison, topic coverage elsewhere |
| `05-cannibalization-audit.md` | Decision and evidence, related pages, inbound links, proposed keyword ownership, what the full package should target |

## Decision

**Distinct. Keep this URL as the site's one stablecoin-mechanisms page and rebuild it with a full package. Its twin `/service/defi-stablecoin-mechanics` 301s here.**

- The two `/service/` stablecoin pages duplicate each other; this one survives because it has all three inbound links (DeFi development, Web3 & Digital Assets pillar, `/solution`) and the slug those anchors use. The twin has none.
- The DeFi development page covers stablecoins in one paragraph and explicitly links here for depth; no `/comparison/` or `/listicles/` page covers how stablecoin pegs work (the comparisons are CBDC vs stablecoin; no stablecoin listicle exists).
- Redirecting both to `/service/defi-development-company` was rejected (file 05 §1.4).
- Current copy has factual errors (USDe filed as RWA-backed, "BUIDL backs USDC", MakerDAO naming pre-Sky) and no sources, so it needs a full rewrite, not a patch.

## Redirect spec

None for this URL. The twin's redirect points here:

```json
"/service/defi-stablecoin-mechanics": "/service/defi-stablecoin-mechanisms"
```

If this URL is ever retired later, repoint that entry at the same time (no chains).

## How many `services.ts` entries?

One. `grep -c 'slug: "defi-stablecoin-mechanisms"' data/services.ts` → 1 (line 3625). The twin is a different slug (`defi-stablecoin-mechanics`, 8898–8982); a diff shows no shared text, only the same subject.

## Internal links

| # | File | Line | Current (verbatim) | Replacement |
|---|---|---|---|---|
| 1 | `content/defi-development-company-seo/11-page-content.md` | 35 | `[stablecoin mechanisms](/service/defi-stablecoin-mechanisms)` | None (keep) |
| 2 | `content/defi-development-company-seo/11-page-content.md` | 112 | `See [stablecoin mechanisms](/service/defi-stablecoin-mechanisms).` | None (keep) |
| 3 | `content/web3-digital-assets-seo/11-page-content.md` | 69 | `[DeFi stablecoin mechanisms](/service/defi-stablecoin-mechanisms)` | None (keep) |
| 4 | `content/blockchain-solutions-hub-seo/08-new-blockchain-solutions-hub-content.md` | 91 | `[Stablecoin mechanisms](https://clickmastersblockchaintechnologies.com/service/defi-stablecoin-mechanisms)` | None (keep) |

**Title / description overrides:** none for this URL. The full package should add both (via its registration).

**Old-format `internalLinks`** on the entry (`/stablecoin-development/`, `/defi-development-company/`, `/blockchain-tokenomics-design/`) are not rendered; `/stablecoin-development/` points to a page that does not exist. They go when the entry is replaced by a registered content page.

## What a full package should target

Summary (detail in file 05 §4–5):

- **Primary:** "stablecoin mechanisms" (matches URL and every inbound anchor). Secondary: how stablecoins maintain their peg, collateralized vs algorithmic stablecoins, CDP / delta-neutral / RWA-backed designs.
- **Stay off:** "DeFi development company", "stablecoin protocol development", "overcollateralized stablecoin development" (DeFi page), "stablecoin payments for business" (Web3 & Digital Assets), "GENIUS Act" (news), "cbdc vs stablecoin" (comparisons).
- **Owner decision needed:** whether this page also takes "stablecoin development" (payment-stablecoin issuer side). An HR package assigned it to a stablecoin services page that does not exist.
- Merge the accurate parts of the twin (CDP mint example, PSM, FRAX updated, "no uncollateralized algorithmic stablecoins" position). Do not publish the twin's price table; link the DeFi page's cost row instead.

## Owner notes

- **Price conflict between pages (not edited).** The twin's table says a CDP stablecoin costs "$200,000–$400,000" to develop plus "$80,000–$160,000" audit over "12–18 months"; the DeFi page says "Stablecoin protocol (collateral-backed) $220,000–$420,000, 26–38 weeks". Both are unsourced; the redirect removes the twin's version.
- Render check: not run. Nothing here changes rendered output.
