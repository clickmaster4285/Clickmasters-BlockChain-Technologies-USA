# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.**

Checked 9 December 2026: `data/industries.js`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, `data/services.ts`, all registered content pages (`scripts/content-pages/pages.mjs`, `data/content-pages/*.json`) and `config/content-redirects.json`, searching for "ESOP", "employee stock", "cap table", "vesting", "equity" and "stock option".

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/services/asset-tokenization-platform` (pillar) | One line: "operating companies, including employee equity, follows similar cap-table logic. See ESOP tokenization", linking here. Cap table appears only as part of an investor register | Not a twin. The pillar delegates employee equity to this page. This page links up to the pillar for investor-facing securities |
| `/services/asset-tokenization-multi-tranche-architecture` | Tranches, waterfalls for funds and credit | No overlap |
| `/process/asset-tokenization-legal-structure` | SPVs and offering exemptions (Reg D/A+/CF) for asset offerings | Different: this page covers compensation exemptions (Rule 701, S-8). Linked in Related |
| `/cost/asset-tokenization-cost` | Price ranges for token and platform builds | Linked; two starting points copied and labelled |
| `/howto/how-to-launch-a-token` | Team and investor vesting at a token launch (tokenomics) | Different intent (launch planning). This page covers employee grants and their tax/termination handling; links there for tokenomics |
| `/services/defi-vesting-attack-vectors` (legacy `data/services.ts`) | Security of vesting contracts | Linked for security patterns; this page does not target "token vesting attack vectors" |
| `/industries/blockchain-development-hr` | Stablecoin payroll, contractor payouts, credentials | Different: pay vs equity. Linked both for scope ("What this page is not") and Related |
| `/services/blockchain-private-equity-venture-capital` (legacy) | Mentions portfolio company cap table management | Fund-side, not employee plans. Not linked (legacy page, not reviewed) |
| `/services/blockchain-development-startups` | Mentions tax on tokens and equity given to employees (section 83) | Broad startup page; linked in Related |
| `data/hire.js` security token developer | "cap table" in a skills list | No overlap |
| `data/industries.js` legal industry page | Mentions Delaware stock ledgers since 2017 | Legal sector page; no overlap of intent |
| `config/content-redirects.json` | No entry for this slug or any ESOP/equity page | — |

## Keyword ownership

| Keyword | Owner |
|---|---|
| ESOP tokenization, tokenized employee equity, tokenized stock options, on-chain stock ledger for employee plans, employee token grants | **This page** |
| asset tokenization platform | Pillar |
| asset tokenization cost | Cost page |
| asset tokenization legal structure | Process page |
| token launch / tokenomics vesting | How-to |
| token vesting attack vectors | Legacy security page |
| stablecoin payroll | HR industry page |

## Inbound links

Existing: the pillar links here ("ESOP tokenization"). Recommended (not applied): `/services/blockchain-development-startups` "Tax on tokens and equity" paragraph could link "tokens or shares given to employees" here; `/howto/how-to-launch-a-token` team-vesting section could link "employee token grants" here. Owner to approve.

## Duplicate entries

`data/services.ts` has one entry for this slug (checked). It is shadowed by the content page once registered; the file is not edited.
