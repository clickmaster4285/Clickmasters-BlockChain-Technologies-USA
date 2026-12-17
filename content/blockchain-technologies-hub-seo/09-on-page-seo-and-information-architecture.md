# 09 — On-Page SEO and Information Architecture

No search metrics are stated anywhere in this file; they were unavailable (file 03).

## 1. Title tag and meta description

| Element | Recommendation | Rationale |
|---|---|---|
| **Title** | `Blockchain Platforms Compared: How to Choose \| Clickmasters` (≈58 chars) | The primary keyword comes first and the title states the selection purpose. The current "Blockchain Technologies We Use" targets an informational SERP |
| **Meta description** | `Compare Ethereum, layer 2s, Solana, appchain frameworks and Hyperledger Fabric on security, finality, fees and tooling, and learn how to choose for your project.` (≈158 chars) | Names the main groups and the comparison criteria |
| OG title | `Blockchain Platforms: Compare and Choose` | |
| OG description | `How Ethereum, layer 2s, Solana, appchain frameworks and permissioned ledgers differ, with consistent criteria and links to detailed guides.` | |
| og:type | `website` (keep) | |

## 2. H1 and heading hierarchy

```
H1 Blockchain Platforms: Compare the Options and Choose the Right One
  H2 Start with four platform types                    #platform-types
  H2 Ethereum and Ethereum layer 2s                    #ethereum-l2
    H3 Ethereum · H3 Base · H3 Arbitrum
  H2 Other public networks                             #public-networks
    H3 Solana · H3 BNB Chain · H3 Polygon PoS · H3 Immutable zkEVM (conditional)
  H2 Application-specific chain frameworks             #appchains
    H3 Cosmos SDK · H3 Avalanche (C-Chain and Avalanche L1s) · H3 Polkadot (Polkadot SDK)
  H2 Permissioned enterprise ledgers                   #permissioned
    H3 Hyperledger Fabric
  H2 How to choose a blockchain platform               #how-to-choose
  H2 How to read throughput, fee and finality claims   #numbers
  H2 Compare platforms side by side                    #compare
  H2 New to blockchain?
  H2 Discuss your technology requirements
```

**Changes from the current page:**
- The 12 card H2s become H3s under 4 group H2s.
- The four value-proposition H2s (Security, Scalability, Maintainability, Interoperability) are removed. Their substance now sits in the criteria fields.
- "Blockchain" fundamentals leaves the card list.
- Card field labels ("Type", "Contracts", …) are bold text, not headings.

## 3. URL

**Retain `/technologies`.** It is canonical, indexed, the parent path of all 12 guides, and linked site-wide. A change to `/platforms` would add little and would require redirecting 13 URLs.

## 4. Category and card labels

| Label | Rule |
|---|---|
| Group names | Use the network model (file 05 §2): "Ethereum and Ethereum layer 2s", "Other public networks", "Application-specific chain frameworks", "Permissioned enterprise ledgers" |
| Card names | Use current official names: "Polygon PoS" (not "Polygon"), "Avalanche (C-Chain and Avalanche L1s)" (not "subnets"), "Polkadot (Polkadot SDK)", "Immutable zkEVM" (not "Immutable X"), "Hyperledger Fabric" (an LF Decentralized Trust project) |
| Card fields | The same six fields on every card: Type · Contracts · Security model · Finality · Often a fit for · Watch for |
| Link anchors | "[Platform] development guide" for guides; "Compare: X vs Y" for comparisons |
| Guide titles | Recommend renaming the guide `<title>`s so they don't all read "[Platform] Development Services". That would give the guides informational and commercial intent distinct from the service pages. Client decision |

## 5. Images and alt text

| Image | Placement | Alt text |
|---|---|---|
| Four-type diagram (L1 + L2 stack, other public L1s, appchains, permissioned) | Under "Start with four platform types" | "Four types of blockchain platform: Ethereum with layer 2 rollups, other public networks, application-specific chains and permissioned ledgers" |
| Finality layers diagram (soft confirmation → posted to L1 → L1 finality → withdrawal) | Reading-the-numbers section | "Stages of transaction finality on an Ethereum rollup, from sequencer confirmation to Ethereum finality and withdrawal" |
| Platform logos | Cards | "[Platform] logo". Confirm trademark and usage rights for logos |
| How-to-choose flow | How to choose | "Seven-step process for choosing a blockchain platform" |

Avoid images showing TPS or fee figures, since they go stale. Use SVG or WebP.

## 6. Keyword placement

| Location | Term |
|---|---|
| Title, H1, first paragraph, meta | blockchain platforms (compare / choose) |
| H2 | "How to choose a blockchain platform" |
| Body (once) | "blockchain technologies" (continuity with the URL) |
| Group headings | layer 2, appchain, permissioned |
| Anchors | each guide's platform name |

## 7. Content length rationale

- **Intent:** comparison and selection. Visitors need enough to shortlist, then move on to a guide or comparison page.
- **Competitors:** competitor hubs are logo walls with no decision support, or long guides with stale metrics (file 02). Technology organisations (ethereum.org, ETHBEAT) win on structured, consistent fields rather than length.
- **Draft:** about 2,200 words.
  - 11 cards of about 80–100 words each, using fixed fields.
  - A four-row type table.
  - A seven-step selection sequence.
  - A five-bullet measurement section.
  - Comparison links.
- If CONFIRM-2/3 remove cards, the length drops proportionally. Don't pad.

## 8. Crawlability and discoverability of guides

1. Keep every card and link as server-rendered `<a href>` (true today).
2. Add the **"Last reviewed"** date to the hub and each guide, and add `<lastmod>` to `sitemap-technology.xml`.
3. Add **ItemList** structured data mirroring the cards (file 11).
4. **Fix guide-level issues that weaken them as destinations** (file 01 §2):
   - truncated H1s;
   - empty sections;
   - filler text;
   - over-use of H2s;
   - impossible dates;
   - outdated facts;
   - missing comparison and hire links;
   - the Cosmos → Polkadot hire link.
5. Make links two-way: each guide should link back to `/technologies` ("Compare blockchain platforms") and to its relevant comparisons.
6. Consolidate duplicate comparison pages so each comparison has one canonical:
   - Ethereum vs Solana (2 pages);
   - Ethereum vs Fabric (3 pages + 1 tool).
7. Refresh comparison pages titled "2025" (L2 comparisons).

## 9. CTA recommendations

- Primary: "Discuss your requirements" → /contact.
- Secondary:
  - "Get help shortlisting platforms" → /services/blockchain-consulting;
  - "Explore our blockchain development services" → /services/blockchain-development-services.
- Remove "Book a free strategy call" unless the free offer is confirmed (CONFIRM-1).
