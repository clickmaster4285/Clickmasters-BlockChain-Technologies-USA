# 01 — Page Audit

**Audited:** 8 December 2026, from source: the `data/services.ts` entry plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched (no dev server used; see README).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-vs-traditional-database"` in `data/services.ts` (lines 3173–3216 on 8 Dec 2026), rendered by the generic service template. Not a registered content page |
| Duplicate entries | One. `grep -c 'slug: "blockchain-vs-traditional-database"' data/services.ts` → 1. No diff needed |
| Title | Override in `config/title-overrides-2026.ts` 497–498: "When to Use Blockchain Over a Database \| Clickmasters". Entry title: "Blockchain vs Traditional Database — When Blockchain Is the Right Choice" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived from the first section |
| Canonical / robots | Self-canonical; indexable; in the services sitemap (not a key in `config/content-redirects.json`) |
| Body | Three short text sections (~450 words): "Where Traditional Databases Win Decisively", "Where Blockchain Wins Decisively", "The Decision Checklist" (three yes/no questions). Plus the template's generic service blocks |
| FAQs | One: "Can't we just use append-only logging with a traditional database?" (recommends PostgreSQL immutable audit tables and AWS QLDB) |
| Sources | None |
| `internalLinks` (not rendered) | `/how-to-evaluate-blockchain-use-case/`, `/enterprise-blockchain-solutions/`, `/blockchain-consulting/` (old URL format) |
| Page type | An informational comparison ("blockchain vs database") under `/services/`. No ClickMasters offer, scope or process. It is a `/comparison/*` article in the wrong folder, and the `/comparison/` twin uses the **same slug** |

## Claims in the legacy copy

| Legacy item | Problem | Position on `/comparison/blockchain-vs-traditional-database` |
|---|---|---|
| "PostgreSQL handles millions of transactions per second with sub-millisecond latency" | Unsourced and overstated for a single PostgreSQL node | Target says "hundreds of thousands of transactions per second" (also unsourced, but softer). Not moved |
| "Running a database costs $50-500/month. Running a significant blockchain application can cost $1,000-50,000+/month" | **Unmarked, unsourced price ranges** | Not moved. Target says hosting is "orders of magnitude cheaper" without figures |
| "Ethereum mainnet: ~15 transactions per second with 12-second block time" | 12-second slots are correct (ethereum.org); TPS figure is unsourced | Target: "Ethereum mainnet handles 15–30". The blog `/blogs/blockchain-vs-traditional-software-development` cites ethereum.org for the 12 s / ~15 min finality figures |
| GDPR right to be forgotten is hard on a ledger | Accurate | Covered: target "When to Use a Traditional Database" (GDPR right to erasure) and decision-table row on GDPR; blog cites EDPB Guidelines 02/2025 |
| Querying needs indexing (The Graph) | Accurate | Not on target (minor; see file 05 §5) |
| Multi-party trust, immutable audit trail, programmable settlement, permissionless access | Accurate | Covered: target "When Blockchain Adds Genuine Value Over a Database" |
| Three-question checklist | Accurate | Covered: target "The Decision Framework" table (more questions) |
| FAQ: **AWS QLDB** as a "cryptographically verifiable, immutable ledger without blockchain" | **Outdated.** AWS ended support for Amazon QLDB on 31 July 2025 and recommends migrating to Aurora PostgreSQL (AWS QLDB developer guide, end-of-support notice; verify wording before quoting). Recommending it in 2026 is wrong | Not on target. The append-only-table idea is a useful gap (file 05 §5), without QLDB |

No NDA, fixed-price, award, client-name or 24/7 claims on the legacy page.

## Topic coverage compared with existing pages

| Legacy topic | Where it is already covered |
|---|---|
| Head term "blockchain vs traditional database"; "when to use blockchain over a database" | `/comparison/blockchain-vs-traditional-database` (title override "Blockchain vs Database: When Each Fits \| Clickmasters", `config/title-overrides-2026.ts` 128; description override `config/description-overrides.ts` 393; `lib/comparison-topics.ts` 102 lists it as the answer to "Blockchain or a regular database?") |
| Same decision as a longer guide | `/comparison/blockchain-vs-traditional-database-comprehensive` (title override 130) |
| Software-lifecycle angle, GDPR, speed, fees | `/blogs/blockchain-vs-traditional-software-development` (registered; already links the comparison page at source line 129) |
| "Should we use blockchain at all?" as a service | `/services/blockchain-consulting` |

Every topic is covered elsewhere. Legacy-only content is unmarked prices, an overstated throughput figure and a recommendation of a discontinued AWS product.

## Decision

Not distinct (file 05). 301 to `/comparison/blockchain-vs-traditional-database`. Remove the `data/services.ts` entry and the title override. Owner applies; nothing outside this folder edited.
