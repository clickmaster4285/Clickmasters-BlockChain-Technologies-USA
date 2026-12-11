# 05 · Cannibalization Audit

Checked 11 December 2026: `data/*.js|ts`, registered content pages, `config/content-redirects.json`.

| Page | Overlap | Handling |
|---|---|---|
| /resources/top-blockchain-conferences-2025 | Old URL | Already 301 → this page; keep |
| GSC supplement for this path (institutional and TradFi teams) | Same page, second body | Merged into the institutional H2 and FAQs; content pages do not render supplements |
| /resources/enterprise-blockchain-vendor-evaluation | Vendor questions at events | Short question list here, link out for the full method |
| /howto/how-to-choose-blockchain-development-company | Choosing partners | Linked from the follow-up step |
| /listicles/best-blockchain-platforms-enterprise | Enterprise platforms | Linked from the enterprise section; no platform comparison here |
| /news (news.js) | No conference articles | None |

No other page targets "blockchain conferences", "crypto conferences" or "blockchain events". Decision: rebuild in place, no redirect.
