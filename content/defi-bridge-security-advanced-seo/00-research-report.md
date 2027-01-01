# Research report: /services/defi-bridge-security-advanced

Date: 31 December 2026.

## 1. Page audit (before → after)

| Audit finding (score 54) | Before | After |
|---|---|---|
| Keyword not in title | "DeFi Bridge Security — Anatomy of $1.2B in Bridge Exploits…" (truncated) | "Cross-Chain Bridge Security Review" |
| Meta description 98 chars, no keyword | Auto-generated | 152 characters, keyword first |
| Keyword not in H1 | Legacy long title | "Cross-Chain Bridge Security: Reviews for DeFi Bridges and Integrations" |
| Keyword in no H2 | 2 H2s | 15 H2s, keyword in 2, "bridge security" in 4 more |
| Thin: 758 unique words | 2 sections | About 2,300 words, 7 tables |
| Keyword not in first 100 words | — | First sentence |
| No source links | 0 | 17 external sources |
| Service schema incomplete | Article only | Service, Article with dateModified, FAQPage, BreadcrumbList |
| No FAQ | 1 question | 7 questions, matching FAQPage schema |
| No images | 0 | Hero and 2 diagrams with alt text and sizes, plus an OG image |

Limitations found beyond the audit table:

- **Not a service page.** The legacy page was an article with no offer, scope, deliverables or process.
- **Wrong advice.** It recommended "minimum 5-of-9" as a defense. Ronin used exactly 5 of 9 when it lost $624 million.
- **Ronin facts wrong.** It said four Sky Mavis validators had temporary access that was never revoked. The unrevoked permission was the Axie DAO allowlist from November 2021.
- **Out of date.** Nothing after 2022. No Kelp DAO, Liquid, AFX, or 2024 Ronin incident.
- **Unsourced fixed thresholds** ("$5M TVL cap in months 1–3") presented as a specification.
- **Dead internal links** in the data entry (/blockchain-bridge-development/, /defi-protocol-security/, /blockchain-security/).
- **Copied timeline block** shared with 28 other thin pages.

## 2. Competitor review

Searches run: "cross-chain bridge security", "cross-chain bridge security audit services", "DeFi bridge security bridge hacks 2026", "bridge security best practices rate limits DVN configuration checklist 2026".

### Service pages (commercial intent)

| Page | Length | Strengths | Weaknesses |
|---|---|---|---|
| BlockSec, blockchain bridge audit | ~1,100 words | Candid FAQ on scope and guarantees; published reports | No prices, timelines or incidents; relayers only if added to scope |
| Three Sigma, bridge audit | ~1,300 words | Six-step process; off-chain parts in scope | Unsourced statistics; no incidents named; typos |
| Chainscore Labs, bridge security audit | ~2,300 words | Only page with tiers and prices ($15,000 start; $30,000–$150,000+) | Three price ranges that disagree; off-topic development pitch twice |
| HashEx, bridge audit | ~550 words | Short | Contract-only, no scope, lists Terra |
| Hacken, cross-chain bridge audit | not read (HTTP 403) | — | — |

### Guides (informational intent)

| Page | Date | Strengths | Weaknesses |
|---|---|---|---|
| Chainlink, 7 bridge vulnerabilities | updated May 2026 | Clear seven-part structure; rate-limit detail | Newest incident is May 2024; every section sells CCIP |
| LayerZero, cross-chain bridge security | Aug 2026 | Trust-model table; "what to check" list; 5 FAQs | Names no incident, including its own Kelp DAO case |
| CertiK, secure engineering of bridges | Mar 2023 | Code-level detail | Stops at 2022 |
| Chainlink, bridge hacks | Apr 2026 | Incident response section | No incidents named; generic |
| arXiv SoK (Zhang et al., Dec 2023) | 2023 | 31 attacks, 12 attack vectors | Academic; stops July 2023 |

### Gaps used on the page

1. **2025–2026 incidents.** None of the readable pages names one. The page covers five, with sources.
2. **What an integration review should check.** No competitor lists the owner-side settings per protocol. The page has a four-protocol table from current documentation.
3. **Layers below the contracts.** RPC sources, failover and deploy pipelines appear in no service page. The page makes them a named review layer.
4. **How to size limits.** Competitors say "use rate limits". The page gives a six-step sizing method.
5. **Honest scope.** A "who audits what" section and a "not the right fit" section.
6. **Sourced numbers.** Yearly totals computed from the DefiLlama dataset.

Phrases taken from ranking pages into headings and FAQs: "bridge security review", "bridge audit", "bridge hacks", "single verifier", "rate limits", "use an existing bridge".

## 3. Keywords

No volumes are given: Ubersuggest needs sign-in on claude.ai and was not available in this session. Choices are based on the SERP and on what ranks.

| Keyword | Type | Where used |
|---|---|---|
| cross-chain bridge security | Primary | Title, H1, description, first sentence, 2 H2s, FAQ |
| bridge security review | Secondary | 3 H2s, CTA |
| cross-chain bridge security audit / bridge audit | Secondary | "Who Audits What", FAQ |
| DeFi bridge security | Secondary | H1 ("DeFi Bridges"), intro |
| bridge hacks 2026 / 2022 bridge hacks | Secondary | 2 H2s |
| LayerZero DVN configuration, CCIP rate limits | Long tail | Integration table |
| bridge rate limits, circuit breaker, pause | Long tail | Sizing section, FAQ |

## 4. Search intent

Mixed. The head term is informational (guides rank), and "audit services" is commercial. The page answers the informational question first (what failed, with data) and then presents the service, so it can serve both.

## 5. Cannibalization

| Page | Keeps | This page avoids |
|---|---|---|
| /process/cross-chain-bridge-architecture | Bridge architecture, trust models, how bridges work | Explaining bridge types |
| /howto/how-to-implement-cross-chain-bridge | Implementing a token bridge, OFT | Build steps and code |
| /blogs/cross-chain-yield-aggregator-architecture | Bridge risk scoring for vaults | Scoring method (linked instead) |
| /process/smart-contract-audit-process | Audit process | Generic audit steps |
| /blogs/smart-contract-admin-keys-multisig-governance | Multisig and timelock design | Signer design detail |

No other page targets "cross-chain bridge security". The process page repeats the 2022 loss figures; they match this page.

## 6. Applied changes

- New page source, registered in scripts/content-pages/pages.mjs and data/content-pages/index.ts.
- Three diagrams and an OG image (scripts/content-images/pages/defi-bridge-security-advanced.mjs).
- data/services.ts entry replaced with a slim listing entry (new title, description and excerpt; legacy sections and dead links removed).
- URL unchanged. Existing inbound links (partners page, yield aggregator blog, DeFi and Cosmos service pages) still resolve.

## 7. Checks run

- check-titles: 0 failures. seo-validate --static: 1,215 passed, 0 failed.
- Rendered on a temporary local server: one H1, 15 H2s, Service + Article + FAQPage (7) + BreadcrumbList schema, 17 external links, 3 images with alt and sizes, no hidden content, all 11 internal links return 200.
