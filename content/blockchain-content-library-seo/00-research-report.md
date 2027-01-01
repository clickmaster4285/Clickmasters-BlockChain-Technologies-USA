# Research report: /services/resources/blockchain-content-library

Date: 31 December 2026. Audit row: score 62 (only 1 page links to it; keyword not in description; 4 H2s; keyword in no H2; 440 unique words; no links to cost, case study, comparison or blog pages; no source links; no Service schema; no FAQ; no images).

## 1. What the page was

A hard-coded component inside app/services/[...slug]/page.tsx, not a content page. Five topic cards with 17 links to section hubs, a three-step "how to use" block, three questions shown as a definition list (no FAQ schema), and a contact button. 455 words. Its only inbound link was the footer.

## 2. Limitations found (beyond the audit row)

| # | Limitation | Fix |
|---|---|---|
| 1 | It is not a service, but sat in the services data with a legacy entry whose three internal links were dead | Rebuilt as a library index; entry slimmed; dead links removed |
| 2 | It linked only to section hubs, never to an actual guide | 87 internal links, including picked pages in every section |
| 3 | No counts, no dates: a reader could not tell how big or how current the library is | A table of 20 sections with page counts, dated 31 December 2026 |
| 4 | Organised by content type only | Organised by the reader's question, with four three-page "start here" paths |
| 5 | It duplicated the purpose of /resources and its five collections without saying how it differs | A section that explains the difference and links to each collection |
| 6 | Nothing on how far to trust the content | A section on the rules pages follow, each one checkable by the reader |
| 7 | No outside sources | A table of the primary sources the site cites most, with real citation counts |
| 8 | "Who is the library written for", "how current", "can I reuse templates" were not marked up as FAQs | 7 FAQs with FAQPage schema |
| 9 | The meta description was hard-coded in the route file | Moved to the page registration |
| 10 | Missed sections: blog, hire, technologies, partners, example engagements | All 20 sections listed |

## 3. Keyword demand

Ubersuggest was not available (the connector needs sign-in). Google autocomplete, 31 December 2026:

- "blockchain content library", "blockchain resource library", "blockchain development resources", "blockchain resource hub": no suggestions at all.
- "blockchain resources": blockchain learning resources, blockchain free resources, best blockchain resources, blockchain resources github, reddit.
- "blockchain knowledge base": only crypto and bitcoin variants.
- "blockchain library": programming libraries (python, javascript), a different intent.

Conclusion: the page's own keyword has no measurable search demand. It is a navigational page. Its value is internal: it gives readers and crawlers a route to every section and to picked deep pages. It was not re-targeted at "blockchain resources", because /resources already owns "blockchain implementation resources" and /listicles/best-blockchain-developer-resources and /resources/blockchain-developer-learning-path own the learning-resource queries.

## 4. Overlap check

| Page | Title | Role |
|---|---|---|
| /resources | Blockchain Implementation Resources | Curated hub |
| /resources/blockchain-guides | Blockchain Guides and Playbooks | Curated collection |
| /resources/blockchain-insights | Blockchain Insights: Articles and Updates | Curated collection |
| /resources/blockchain-decision-toolkit | Blockchain Decision Toolkit | Curated collection |
| /resources/blockchain-reference-library | Blockchain Reference Library | Curated collection |
| /resources/blockchain-research-reports | Blockchain Research and Market Reports | Curated collection |
| This page | Blockchain Content Library: Guides and Tools | Complete index with counts |

None of those titles or keywords is used in this page's title, H1 or H2s. Each collection is linked once.

## 5. How strong hubs are built (pages read in full)

- **ethereum.org/learn:** grouped by the reader's question ("How do I use Ethereum?"), each card has a one-line description, a "Start here" label, and a "Page last update" date. This is the model followed.
- **ethereum.org/developers/tools:** 471 items grouped by function, each with a description and a visible count per group, with filters. Counts per group were adopted.
- **Avalanche Elevate:** grouped by format, short, no dates. Shows what a thin hub looks like.
- **NN/g, "Traditional and Hybrid Category Pages" (Kate Moran, 2022):** category pages help when the tree is large, and annoy users when they add a step. Users should be able to skip them. Hence the direct links to deep pages in every section, not only to section hubs.
- **Google, "Creating helpful, reliable, people-first content":** asks whether sourcing is clear, whether it is evident how content was produced, and warns against changing dates to look fresh. The "how it is written and checked" section answers these.

Failed to load: Search Engine Land's resource-center article (403).

## 6. Decisions for the owner

1. **No Service schema.** The audit rubric deducts for this. The page is not a service, so the markup was left as Article. Say if you want it added anyway.
2. **Authorship and AI disclosure.** Google's guidance asks that authorship and any use of automation be evident. The page makes no claim about who writes or reviews the content, because nothing is verified. A named editor or a short disclosure would strengthen it.
3. **The URL.** A library index would sit more naturally at /resources/library than under /services/resources/. The URL was not changed.
