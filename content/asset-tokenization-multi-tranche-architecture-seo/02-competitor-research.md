# 02 — Competitor Research

**Checked:** 8 December 2026 with web search (US results). No rank-tracking or volume tool was connected (Ubersuggest needs re-authorisation), so positions are as observed, not measured.

## Queries

1. multi-tranche tokenization smart contract waterfall senior junior tranche tokens
2. tokenized tranches private credit waterfall distribution smart contract
3. Centrifuge docs tranches senior junior DROP TIN waterfall epoch (to locate the primary example)

## Who ranks

| Type | Examples seen | Strengths | Weaknesses |
|---|---|---|---|
| Protocol docs | Centrifuge docs ("multi tranche system", Tinlake pages), Centrifuge Medium ("A tale of two tokens") | Primary source for one live design; subordination ratio, epochs | Protocol-specific; docs site refuses automated clients (403) |
| Oracle / infrastructure explainers | Chainlink "Tokenized Credit", "Blockchain Structured Finance" | Clear senior/junior explanation | Says the contract "enforces" the waterfall without the off-chain inputs, arrears or triggers |
| Academic | arXiv "SoK of RWA Tokenization" (2026) | Neutral framing; notes servicing stays off-chain | Not a build guide |
| Analytics vendor content farm | Elliptic "corpus" page on on-chain cash-flow waterfalls | Long, keyword-rich | Generic, auto-generated feel |
| Agency / glossary pages | Chainscore Labs glossary, unofficial "tokenized CLO" demo site, Bitbond blog | Target the head term | Thin, no sources, "contract reads all holders and pays" (push model), no code, no transfer rules |
| Patents (USPTO) | Waterfall tiers in smart contracts | Show design space | Not evidence of deployed systems |

## Scoring (same rubric as file 10, out of 100)

| Page type | Typical score | Best seen |
|---|---|---|
| Protocol docs | ~50 | ~55 (Centrifuge multi-tranche page, not fully readable here) |
| Infrastructure explainers | ~45 | ~50 |
| Agency / glossary pages | ~25 | ~30 |
| **Typical across the SERP** | **~40** | |

## Gaps this page fills

1. **Arrears, bottom-up write-downs and triggers (OC/IC, loss, subordination ratio)** as contract requirements. Competitors stop at "senior first".
2. **Where the math runs:** an explicit off-chain calculation / on-chain check-and-pay split with a two-key proposal and approval; competitors either claim "fully on-chain" or skip it.
3. **Token representation with dated standard statuses** (ERC-3643 Final, ERC-1400 never finalized, ERC-7540 Final).
4. **Per-tranche transfer rules** tied to eCFR text (506(b)/(c), 502(d), 144(d), Reg S Category 3).
5. **A dated example read from code** (Centrifuge Tinlake assessor pricing; one ERC-7540 vault per tranche).
6. **A compiling, illustrative contract** with invariants (no double principal, loss order, arrears stored, claims capped).
7. **Failure modes table**, and the roles that stay off-chain.

## What not to copy

Target-return ranges, "yield" marketing, push-to-every-holder distribution loops, "fully automated securitization" claims, and any "compliant" framing.
