# 03 — Keyword Research (v2, 12 December 2026)

## Data sources and limits

- **Search volume, keyword difficulty and CPC: unavailable.** No keyword tool was connected in this session (the Ubersuggest connector needs re-authorization in claude.ai settings), and no Search Console export for this URL exists in the repo (`content/gsc-keywords/` has none). No numbers are estimated or invented below; every metric column says "unavailable".
- **What was used:** live US SERPs for 10 queries on 12 Dec 2026 (file 02 §1), the page types and headings that rank, recurring FAQ themes on competitor pages, existing internal anchors pointing to this URL, and the site's keyword ownership map (file 05).
- **Priority** is therefore set by commercial relevance, SERP gap (how weak the ranking pages are) and fit with this URL's narrow angle, not by volume.

## Primary keyword

**healthcare data exchange blockchain** (with "development" as the commercial modifier). It matches the slug, the existing exact-match inbound anchor from the healthcare industry page, and a SERP with no service page in the top results.

The brief's other "primary" candidates (healthcare blockchain development, healthcare blockchain solutions, healthcare blockchain development services / company) are the broad head terms. They belong to `/industries/blockchain-development-healthcare` (primary "blockchain development for healthcare"), which covers every healthcare use case, platform choice and cost. Targeting them here as primary would split one intent across two URLs. This page uses them only inside longer, exchange-specific phrases ("Healthcare Data Exchange Blockchain Solutions" in the title, "Healthcare Blockchain Solutions We Develop" as an H2 scoped to exchange components).

## Keyword map

| Keyword | Intent | Volume / KD / CPC | SERP (12 Dec) | Priority | Target URL | Section | Reason |
|---|---|---|---|---|---|---|---|
| healthcare data exchange blockchain | Commercial + informational | Unavailable | Papers, no service page | **P1 primary** | this page | Title, H1, intro, FAQ 1, alts | Slug, inbound anchor, open SERP |
| healthcare data exchange blockchain development / solutions | Commercial | Unavailable | Not tested separately | P1 | this page | H1 (development), title (solutions), meta | Commercial modifier of the primary |
| blockchain healthcare data exchange | Commercial / info | Unavailable | Same as primary | P1 variant | this page | Problems section, body | Word-order variant; no separate page |
| healthcare blockchain development | Commercial | Unavailable | Agencies + Clutch | P3 here (owned by pillar) | /industries/blockchain-development-healthcare | Only within "Healthcare Blockchain Development Process" H2 | Avoid cannibalizing the pillar |
| healthcare blockchain solutions | Commercial | Unavailable | Agencies | P3 here | pillar | H2 "Healthcare Blockchain Solutions We Develop" (exchange-scoped) | Same |
| healthcare blockchain development company / services / software development / consulting | Commercial | Unavailable | Clutch, agencies | Pillar | pillar (consulting: /services/blockchain-consulting) | Not targeted | Broad vendor intent |
| blockchain healthcare interoperability (solutions) | Commercial / info | Unavailable | Reviews, papers | P2 | this page | "How Blockchain Works Alongside FHIR, HIEs and TEFCA", comparison table | Core differentiator; nobody explains it |
| blockchain EHR interoperability / integration services | Commercial / info | Unavailable | Reviews | P2 | this page | FHIR gateways H3 ("blockchain EHR integration") | Integration is a buyer concern |
| FHIR blockchain integration / blockchain and FHIR interoperability | Developer / commercial | Unavailable | FHIRChain, WiraChain papers | P2 | this page | FHIR H3, gateways H3, FAQ | Only papers rank; practical gap |
| healthcare API interoperability / healthcare data exchange integration | Commercial | Unavailable | Not tested | P3 | interoperability vendors own it | Mentioned via layer table | Not a blockchain intent |
| blockchain healthcare consent management / patient consent management blockchain / healthcare consent registry / patient data sharing consent management | Commercial / developer | Unavailable | arXiv prototypes | P1 secondary | this page | "Shared consent registries" H3, code sketch, FAQ | Strongest gap; defined model |
| healthcare data access management / blockchain patient data access | Commercial | Unavailable | Not tested | P2 | this page | Steps 4–5, record locator H3 | Access authorization step |
| blockchain record locator / record discovery | Informational | Unavailable | Not tested | P2 | this page | Record locator H3, FAQ "Does a record locator give access…" | CMS framework criterion |
| blockchain healthcare audit trail / tamper-evident healthcare audit logs / healthcare data integrity blockchain | Commercial | Unavailable | Prototypes | P1 secondary | this page | Audit anchoring H3, FAQ "What does … anchoring prove?", meta ("tamper-evident audit logs") | Clear commercial use |
| blockchain medical record verification / healthcare data provenance blockchain | Informational | Unavailable | Not tested | P3 | this page (light) / clinical trial case study | Audit H3 ("does not prove a clinical record is correct") | Provenance resource named in FHIR H3 |
| how blockchain works in healthcare data exchange | Informational | Unavailable | Papers | P2 | this page | H2 "How a Healthcare Data Exchange Blockchain Works" | Satisfied by the 9-step flow + diagram |
| blockchain vs traditional healthcare data exchange | Informational | Unavailable | Papers | P2 here, P1 for blog #2 | this page (layer table) → future blog | Layer table, FAQ on interface engines/QHINs | Blog candidate |
| can blockchain store medical records | Informational | Unavailable | Papers, patents | P3 here | future blog #7; pillar FAQ "Can PHI be stored…" | On-chain/off-chain H2 only | Pillar already answers in FAQ |
| blockchain healthcare data sharing examples | Informational | Unavailable | Not tested | P2 | this page | "What Healthcare Blockchain Deployments Show" | Status-labelled table |
| benefits of blockchain in healthcare interoperability | Informational | Unavailable | Reviews | P3 | future blog #9 | — | Generic benefits content is not service intent |
| blockchain healthcare data privacy risks | Informational | Unavailable | Not tested | P2 | this page | On-chain/off-chain tables, failure mode 1 | |
| TEFCA blockchain / does TEFCA use blockchain | Informational | Unavailable | — (8 Dec) | P2 | this page | TEFCA H3, FAQ | Kept from v1 |
| information blocking blockchain network | Informational | Unavailable | — | P3 | this page | Information blocking H3, FAQ | Kept from v1 |

## Questions used for headings and FAQs

From competitor FAQs and SERP themes: what is a healthcare data exchange blockchain; does TEFCA require blockchain; how does a consent registry work with FHIR; does a record locator give access; what does audit anchoring prove; how is this different from an interface engine or QHIN; information blocking; deletion requests; which platform; production examples; what drives cost.
Left to the pillar (already answered there): is blockchain HIPAA compliant; can PHI be stored on a blockchain; do node operators need BAAs; how much does healthcare blockchain cost.

## Must NOT target (owned elsewhere)

Unchanged from v1 except that "healthcare blockchain solutions" and "healthcare blockchain development company/services" are now listed explicitly for the pillar. See the page metadata comment in file 11 and file 05 §3.

## Action for the owner

Connect Ubersuggest (claude.ai connector settings) or export Search Console queries for `/services/healthcare-data-exchange-blockchain` and `/industries/blockchain-development-healthcare` after 4–6 weeks. If GSC shows impressions for broad terms landing here, we can rebalance with a keyword supplement; do not change the primary without data.
