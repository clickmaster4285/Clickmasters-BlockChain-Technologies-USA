# /services/blockchain-development-legal: Consolidation Package

**Page:** https://clickmastersblockchaintechnologies.com/services/blockchain-development-legal (legacy `slug: "blockchain-development-legal"`, `data/services.ts` id 22, ~line 2379; one entry)
**Prepared:** 8 December 2026
**Status:** decision documented. Lightweight package (no content page, no draft). Owner approved 301-redirecting service/industry twins; the redirect, entry retirement and link repointing are applied separately. No file outside this folder was edited.

## Files

| File | What's in it |
|---|---|
| `01-page-audit.md` | What the legacy entry renders, every claim with its problem, topic coverage on the industry page |
| `05-cannibalization-audit.md` | Evidence and decision, keyword ownership, inbound links (repo grep), gaps, industry-page issues |

## Decision

**Not distinct. 301 to `/industries/blockchain-development-legal`.**

- Same slug, topic and commercial intent. Every legacy topic (escrow, timestamps, evidence, IP) and both FAQs are covered on the industry page with sources; the industry intro already retracts the legacy "21-day closing → 48 hours" claim.
- The legacy page's unique content is wrong or unsupported: "legally admissible under UETA and ESIGN", "court-admissible audit trail", "copyright registration with on-chain timestamp", "patent priority evidence", "several courts have admitted".

## Redirect spec

| From | To | Type |
|---|---|---|
| `/services/blockchain-development-legal` | `/industries/blockchain-development-legal` | 301 |

```json
"/services/blockchain-development-legal": "/industries/blockchain-development-legal"
```

Add to `config/content-redirects.json` → `redirects`. Sitemap drops it automatically. Retire the `data/services.ts` entry (id 22) so the `/services` listing and related cards stop linking to it.

## Inbound links to repoint

| # | File:line | Current | Action |
|---|---|---|---|
| 1 | `content/blockchain-development-legal-seo/11-page-content.md:35` | Intro sentence "Contract engineering is covered on our [smart contract development](/services/smart-contract-development) page and our [legal blockchain development services](/services/blockchain-development-legal) page." (industry page itself) | Self-link after redirect. Rewrite to: `Contract engineering is covered on our [smart contract development](/services/smart-contract-development) page.` Rebuild |
| 2 | `data/industries.js:9628` | Same sentence in the legacy entry's `text:` | Same rewrite |
| 3 | `data/content-pages/blockchain-development-legal.json` | Generated | Rebuild |
| 4 | `/services` listing, related cards (`lib/related-links.ts`) | Generated from `data/services.ts` | Disappear when entry retired |
| 5 | Planning docs (file 05 §3) | Markdown | Note only |

## What to merge into the industry page

Optional, verify first: add Nevada ([NRS Chapter 719](https://www.leg.state.nv.us/nrs/nrs-719.html), 2017 SB 398) to the state list in the "E-signatures, electronic records and smart contracts" H3 (~168). Exact text in file 05 §4. Nothing else.

## Issues found on the industry page (not actioned)

NDA bullet (~21), NDA clause in CTA (~311), "fixed-scope proposal" (~315) in `content/blockchain-development-legal-seo/11-page-content.md`.

## Research limitations

Repo grep only; live page and the Nevada statute not fetched; no keyword tool or Search Console data.
