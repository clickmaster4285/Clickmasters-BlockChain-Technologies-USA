# Batch 19 findings (templates, terms, tools)

20 pages audited, 0 not audited. Average score 61.6. No web searches were used. Everything below is from reviewer knowledge plus the page text.

## Section observations

### /templates (6 pages: smart-contract-specification, smart-contract-templates, technical-scope-document, token-economics-whitepaper, tokenomics-audit, web3-pitch-deck)
- **Truncated templates:** the pages promise full templates but show an excerpt, and the sections that make a template useful are missing.
  - Specification template: only sections 1-3 are shown. The intro promises events and access control, and the bullet list adds invariants and an access-control matrix, but none of these appear.
  - Whitepaper template: jumps from Section 3 to Section 6.
  - Tokenomics audit: titled "30-Point" but about 14 items are shown.
  - Pitch deck: "12 Slides" but slides 6-11 are missing.
- **Broken download CTAs:** every "Download the Full Template", "Download as Word Document" and "Download the Full Checklist" button links to `/templates` (the hub), not a file. The promise is not delivered.
- **Repeated text:** the intro sentence is repeated 2-3 times per page, and the whole body is rendered twice.
- **Template chrome:** the "Production-Tested", "Audit-ready structure" and "Best practices included" tags are unsupported.
- **Inconsistent defaults across the site:**
  - Team vesting is 12-month cliff / 48-month linear on the whitepaper template.
  - It is 12-month cliff / 36-month linear on the tokenomics audit.
  - It is 6-month cliff / 3-year vest on `/tools/token-launch-checklist`.
  - Stress-test assumptions also differ: -70% price / -40% users versus "50% of projected activity".
- **What works:** the scope document template is the strongest. It has a good out-of-scope section and measurable acceptance criteria. The pitch-deck advice "Audited by [Firm] if true" is honest.

### /terms
- Clear, short and consistent with owner facts: case studies are "illustrative scenarios with modeled figures" and costs are "indicative ranges, not quotes".
- It names no legal entity, address or governing law, and it only links to the privacy policy.

### /tools (hub, category, page 2, plus 11 tool pages)
- **Hub structure:** `/tools` and `/tools/category/checklist` share about 80-94% of their text (same hero, same "by project stage" block, same FAQ). `/tools/page/2` holds a single card with 24 unique words. The 10 tools are split 9/1 purely by the page size.
- **Hub copy overstates what exists:** the meta and hero promise "calculators... architecture planners". Every item is a static checklist, template or comparison. Calculators live under `/calculators`.
- **Unsupported boilerplate on every tool page** ("Interactive planning, estimation, calculations", "AI Assisted", "24/7 Available", "Launch Tool"). It describes nothing real on these static pages.
- **More broken downloads:** the CTAs "Download the Comparison PDF", "Industry Guide", "Call Preparation Guide", "Due Diligence Checklist" and "Vendor Evaluation Checklist" all link to `/tools`.
- **Count mismatches in titles:**
  - NFT checklist: titled 45-point, but the list has 47 (8+8+12+8+6+5).
  - Token timeline: URL says `-40-steps`, title says 47; the 47 verifies.
  - Token launch checklist: 49 verifies.
- **Quality:** `/tools/smart-contract-security-checklist` (85) is a different standard from the rest. It is current (EIP-7702, OWASP 2026 mapping, attributed cost and loss figures), unique (3.9% overlap) and has a scoring rule. The other tool pages are mostly 28-43% overlapping template text with a thin, unsourced list.

## Critical and high-impact issues

| URL | Category | Quote | Why it matters | Suggested fix |
|---|---|---|---|---|
| /templates/smart-contract-templates | factual error (code) | `function nonces(address owner) public view override(ERC20Permit, Nonces)` with no Nonces import | Page tells devs this is a "production-tested" baseline. The sample will not compile as shown. | Add `import "@openzeppelin/contracts/utils/Nonces.sol";` and compile-test the samples against current OpenZeppelin (v5.7). |
| /templates/smart-contract-templates | factual error (code) | `string private hiddenURI;` but `_baseURI()` returns it pre-reveal | There is no setter, so the pre-reveal URI is empty. Excess `msg.value` is never refunded. | Add `setHiddenURI` and an exact-payment or refund check. Drop "production-tested" or show the test suite. |
| /templates/smart-contract-specification-template | outdated | `Solidity Version: 0.8.24` | Solidity 0.9.0 shipped 8 Dec 2026. | Make the version a placeholder or state the current recommended version. |
| /tools/nft-launch-checklist | factual error | "45-Point Verification" | The list has 47 items. | Retitle (or trim) and align `/tools` card text. |
| /tools/nft-launch-checklist (also on 5 other pages via the card) | unverifiable statistic | "documented across 1,000+ NFT project post-mortems" | No source. It echoes the company's "1,000+ projects" figure and could confuse the two. | Remove, or cite the post-mortem dataset. |
| /tools/nft-launch-checklist | outdated | "IPFS pinning service confirmed active (NFT.Storage, Pinata)" | NFT.Storage changed its service model in 2024. Not verified this session. | Verify and update, or name services generically. |
| /tools/contact | unsupported company claim | "All initial calls are with a senior architect or project director - not a sales representative." | Staff seniority and "free" consultations are not corroborated. | Reword to what is supplied (a scoping call) and remove the "no sales pitch" and seniority claims. |
| /tools/contact | unsupported company claim / intent mismatch | "We do not take engagements that are not the right fit." | Unverifiable. The page has no booking mechanism, only links to `/contact`. | Fold into `/contact` or add a real booking widget. |
| /tools/blockchain-vendor-comparison | weak trust | "Unwilling to provide direct client references... = Reject" | Page tells buyers to reject vendors that do not name clients, while ClickMasters has not supplied client names. | Add how ClickMasters satisfies each criterion, or soften the red-flag wording. |
| /tools/enterprise-blockchain-business-case | unverifiable statistic | "cross-border payment process costing $2.1M annually reduced to $194,000 with 1.8-month payback" | The Key Result states the example as an outcome. The math is consistent, but a 92% cost cut and sub-2-month payback despite a 40-week build is implausible. | Label it explicitly "hypothetical example" in the summary. Use a less extreme example. |
| /tools/ethereum-vs-hyperledger-fabric | unverifiable statistic | "Largest (50,000+ Solidity devs)"; Fabric "1,000-5,000 per channel"; L2 "1,000-4,000" | Unsourced. No mention of Fabric 3.x (BFT) or LF Decentralized Trust. | Cite sources or give ranges with caveats. Add a Fabric 3.x note. |
| /tools/token-launch-checklist | weak trust / missing info | "Securities counsel has analyzed the token under the Howey Test" (US-only) and "This checklist addresses every documented failure mode" | There is no MiCA or non-US coverage (MiCA transitional period ended 1 Jul 2026), and the overclaim is not supportable. | Add a jurisdiction-neutral legal block. Soften the overclaim. |
| /templates/token-economics-whitepaper-template, /templates/tokenomics-audit-template, /tools/token-launch-checklist | inconsistent facts | 12/48, 12/36 and 6/36 vesting minimums | Contradicting "rules" across pages weakens trust. | Pick one stated default or explain the differences by round and context. |
| /templates/tokenomics-audit-template | thin / intent mismatch | "30-Point Checklist" with scoring "28-30: Launch-ready" | About 14 items are shown, so the score cannot be computed. | Publish all 30 items or retitle. |
| /templates/web3-pitch-deck-template | thin | "12 Slides" | Slides 6-11 are absent, including traction, tokenomics and competition, which the meta promises. | Publish the full 12. |
| /tools/blockchain-development-by-industry | intent mismatch / thin | "Blockchain development for 12 industries" | Only 8 industries have sections, and no links go to `/industries/*`. The page competes with the `/industries` pillar. | Link each sector to its industry page and add the missing four. Consider merging into the pillar (needs evidence). |
| /tools (and /tools/category/checklist) | unverifiable claim | "calculators, security frameworks, architecture planners" | No calculators or planners exist in the listing. | Rewrite hero and meta to describe checklists and templates. |

## Cannibalization and merge candidates

- **`/tools/token-launch-checklist` and `/tools/token-launch-checklist-40-steps`:** shared 5-grams are 32.9%, and both overlap `/howto/how-to-launch-token-checklist` (title Jaccard 0.5-0.67). All three target "token launch checklist". Differentiate (checks vs schedule) or consolidate under one URL with the timeline as a section. The `-40-steps` slug is wrong either way.
- **`/tools/ethereum-vs-hyperledger-fabric`** versus `/comparison/hyperledger-fabric-vs-ethereum`, `/comparison/ethereum-vs-hyperledger-fabric-enterprise` and `/comparison/ethereum-vs-hyperledger`: same head term on four URLs. Choose one canonical page and differentiate or consolidate the others.
- **`/templates/technical-scope-document-template`** versus `/templates/blockchain-scope-document-template` (the "commercial" sibling, near-identical H1): same intent. Keep one as the template and the other as the commercial service page.
- **`/tools/contact`** versus `/contact`: same conversion intent, with the tools page only linking to `/contact`. Fold into `/contact` or distinguish clearly.
- **`/tools/blockchain-development-by-industry`** versus the `/industries` pillar: overlapping topic with no links to the industry pages.
- **`/tools`, `/tools/category/checklist` and `/tools/page/2`:** the listing pages are near-duplicates. Raise the page size to 10+ so `/tools/page/2` stops existing. Differentiate or canonicalize the category page.
- **`/templates/token-economics-whitepaper-template` versus `/templates/tokenomics-audit-template`:** 34.7% shared text. These are different tasks (document versus review) but should reference each other for the shared defaults.

## Pages to improve (not remove)

All pages in this batch should be improved rather than removed. In rough priority:
1. Fix factual and code errors: `/templates/smart-contract-templates`, `/tools/nft-launch-checklist`, `/templates/smart-contract-specification-template`.
2. Complete the truncated templates: `/templates/tokenomics-audit-template`, `/templates/web3-pitch-deck-template`, `/templates/token-economics-whitepaper-template`.
3. Remove or mark illustrative the unsupported claims on `/tools/contact`, `/tools/enterprise-blockchain-business-case`, and the shared tool-page chrome.
4. Fix hub and pagination structure: `/tools`, `/tools/category/checklist`, `/tools/page/2`.
5. Consider the merge or differentiation decisions above.
6. Keep `/tools/smart-contract-security-checklist` as the model page. `/tools/blockchain-technical-due-diligence` and `/tools/token-launch-checklist-40-steps` are good with minor fixes.
