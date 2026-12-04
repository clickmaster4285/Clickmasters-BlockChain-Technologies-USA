# 01 — Page Audit: /case-studies/case-study-tokenized-real-estate-fund

**Audited:** 4 December 2026

## 1. Current page (before)

| Item | Finding |
|---|---|
| Title | "Tokenized Real Estate Fund Case Study \| Clickmasters" (title override) |
| H1 | "Tokenized Real Estate Fund — $2M Raised, 180 Investors Onboarded" (results table says 182) |
| Meta description | Default excerpt, 148 chars: "…tokenized a $2.4M multifamily property under Regulation D. Minimum investment reduced from $250,000 to $1,000." |
| Length | About 330 words of study copy: label/value pairs (client, asset, structure, token, timeline, investment), 2 implementation paragraphs, an 8-row results table, 1 comparison paragraph |
| Structure | Headings used as field labels ("Client:", "Asset:"); no client goal, no explanation of Rule 506(c), no lessons, no FAQs |
| Image | Generated cover exists (`case-study-tokenized-real-estate-fund.webp`); no diagrams |
| Schema | No FAQPage (no FAQs) |
| Sidebar fields | Timeline/investment not read reliably from the label format |
| Notice | "Illustrative case study … not verified client results" (company says studies are real; notice kept pending written confirmation) |
| Date | Study dated 2025-06-23 in data |

## 2. Problems

1. Data conflicts: 180 investors (title) vs 182 (table); $2M raised vs $2.4M property not explained; minimum "from $250,000" (summary) vs "$25,000" traditional syndication (comparison, 25× claim).
2. The "$1,000 minimum" could read as open to everyone; the page never says Rule 506(c) is accredited-only.
3. Names the SPV ("Parallel Syndication LLC"), which could identify the client.
4. No internal links, no FAQs, no cost/timeline phrases the sidebar can parse.

## 3. Decision

Rebuild as a content page in the case-file layout: client and goal, why the raise needed a new structure, the structure (table + diagram), technical implementation (4 H3s, distribution diagram), first-year results, comparison, lessons, 6 FAQs, cross-links to the two other real estate studies.
