# Fact check and evidence: /services/resources/blockchain-content-library

Checked 31 December 2026 against the local build.

## Page counts

Method: fetch /sitemap.xml, fetch each child sitemap, strip the domain, drop pagination (/page/N), category pages (/category/...) and /tools/contact, then count paths under each section.

| Section | Count | Section | Count |
|---|---:|---|---:|
| services | 114 | resources | 17 |
| blogs | 100 | faqs | 13 |
| comparison | 57 | glossary | 12 |
| news | 33 | technologies | 12 |
| howto | 30 | process | 12 |
| templates | 28 | calculators | 11 |
| listicles | 23 | cost | 10 |
| case-studies | 20 | tools | 9 |
| locations | 20 | partners | 9 |
| industries | 18 | hire | 18 |

Total URLs in the sitemaps: 611, including hubs, pagination and legal pages. The page says "about 600 pages in 20 sections". The services count includes this page.

## Citation counts

Method: count data/content-pages/*.json files (242, excluding paths.json) that contain each domain.

| Domain | Files |
|---|---:|
| eips.ethereum.org | 57 |
| sec.gov | 38 |
| ethereum.org (excluding eips) | 35 |
| docs.openzeppelin.com | 30 |
| hyperledger.org, hyperledger-fabric.readthedocs.io, lfdecentralizedtrust | 25 |
| nist.gov | 19 |
| owasp.org | 17 |
| eur-lex.europa.eu | 9 |

## Other claims

| Claim | Evidence | Status |
|---|---|---|
| Smart contract security checklist has sixty numbered checks | Package content/smart-contract-security-checklist-seo | Verified earlier in the project |
| Case studies marked illustrative are scenarios | Case study titles and descriptions say "Illustrative" | Verified |
| Cost figures are indicative ranges | Stated on the cost guides and on the old version of this page | Verified |
| "Recently rebuilt pages carry a published date" | Pages registered with `dates` show "Published ..." | Verified; older rebuilt pages do not all carry one, hence "recently" |
| 242 pages rebuilt | Count of content page files | Verified |
| All 87 internal links on the page load | Each requested on the local build: all 200 | Verified |
| Outside links | All load except sec.gov, which returns 403 to scripts and opens in a browser | Verified |
| Google's guidance on sourcing and how content is produced | developers.google.com/search/docs/fundamentals/creating-helpful-content, read in full | Verified |

## Not claimed

No statement is made about named authors, reviewers, review boards or how many people check a page. None is verified.

## Re-check

Recount the sections and citations whenever a batch of pages is added, and at least once a quarter. Update the table, the two diagrams (scripts/content-images/pages/blockchain-content-library.mjs) and the date together.
