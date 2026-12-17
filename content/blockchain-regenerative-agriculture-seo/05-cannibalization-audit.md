# 05 — Cannibalization Audit

**Decision: distinct, keep the URL and write the full package. No redirect.** The page survives on a narrower angle than before: regenerative practice verification, soil carbon MRV evidence, and farm credit and inset records. Organic certification records and farm-to-shelf traceability are dropped from the head terms and left to the agriculture industry page.

Checked 9 December 2026: `data/industries.js`, `data/services.ts`, `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts`, registered content pages (`scripts/content-pages/pages.mjs`), `config/content-redirects.json`, and the agriculture and energy packages' keyword files.

## Is there a twin?

| Candidate | Overlap | Verdict |
|---|---|---|
| `/industries/blockchain-development-agriculture` (and `/services/blockchain-development-agriculture` → 301 to it, `config/content-redirects.json` line 51) | Head terms "blockchain development for agriculture", "blockchain in agriculture"; covers traceability, organic and EUDR records, grain trade, crop insurance. Mentions regenerative only in one H3 paragraph and **links here three times** ("Regenerative and soil-carbon evidence trails are covered on our regenerative agriculture blockchain service"); its `03-keyword-research.md` lists "blockchain soil carbon / regenerative" as *linked out, not targeted* | **Not a twin.** The industry page deliberately delegates this angle. The legacy page's "organic" H1 and "farm-to-shelf traceability" H2 did overlap; both removed |
| `/industries/blockchain-development-energy` | Owns "carbon credit tokenization (platform)", RECs, "Can you tokenize Verra carbon credits?"; links to the agriculture page for soil carbon | Different scope (energy attributes and carbon credit platforms). This page links there for registry-token contract work and does not use "tokenization" in title, H1 or H2s |
| `/services/commodity-tokenization` | Carbon credits as custody-backed tokens | Linked for custody; not targeted |
| `/case-studies/case-study-carbon-credit-tokenization` | Illustrative registry on Polygon | Labelled illustrative on its page. Not linked (not needed; avoids implying past work) |
| `/services/blockchain-development-food-safety`, `/industries/blockchain-development-supply-chain` | FSMA and multi-tier traceability | Linked as related only |
| `data/hire.js`, `data/comparisons.js`, `data/process.js`, `data/howtos.js`, `data/costs.ts` | No regenerative, soil or carbon entries (grep for "regenerat", "soil", "carbon", "agri": only a comment in costs.ts) | No overlap |
| Carbon-credit pages in data or registered | `/services/carbon-credit-tokenization` does **not** exist (no entry, no redirect); the legacy internal link `/carbon-credit-tokenization/` was dead | Not created; link removed |

## Keyword ownership

| Keyword | Owner |
|---|---|
| blockchain for regenerative agriculture, regenerative agriculture verification, soil carbon MRV blockchain, farm carbon credits and insets | **This page** |
| blockchain development for agriculture, farm traceability, organic certification blockchain | Agriculture industry page |
| carbon credit tokenization platform, RECs | Energy industry page |
| commodity tokenization | Commodity tokenization service |

## Inbound links

The agriculture industry page already links here three times with relevant anchors. The energy page links to the agriculture page for soil carbon (not here). Recommended (not applied): the energy page's "Related" could add this page for soil carbon evidence (owner to approve; see file 10 §6).

## Duplicate entries

`data/services.ts`: one `blockchain-regenerative-agriculture` entry. It is shadowed by the content page once registered; the file is not edited.
