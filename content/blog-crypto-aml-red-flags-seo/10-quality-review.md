# 10 — Quality review

## Verification (11 December 2026, local production build on :3110)

| Check | Result |
|---|---|
| `build.mjs` | 13 sections, 9 FAQs, all 4 image headings matched |
| `seo-validate.cjs --static` | 808 passed, 0 failed |
| `check-titles.cjs` | Title has the brand, under 60 characters and 561px (5 pre-existing wide city titles unchanged) |
| `tsc --noEmit` | Clean |
| `npm run build` | Exit 0; /blogs/crypto-aml-red-flags prerendered |
| HTTP | Post, /blogs and the three linking service pages return 200 |
| HTML | 1 H1; canonical self; BlogPosting + FAQPage (9 Q/A) + BreadcrumbList; no duplicate IDs; 6 images |
| Links | Every internal link 200; 3 service anchors exist; each of the 3 service pages links to the post once |
| Playwright 1440 and 390 | No horizontal page overflow; tables scroll inside their containers; only console error is the GTM CSP block seen on every page locally |

## SEO score: 90 / 100

| Area | Score | Note |
|---|---|---|
| Intent match and depth | 19/20 | Covers definition, sources, mapping, rule design, data, SAR, tuning |
| Originality vs SERP | 19/20 | Mapping tables and rule anatomy are not on any page read |
| Accuracy and sourcing | 18/20 | Two FATF/FinCEN primaries refused automated access; confirmed via secondary sources (file 06) |
| On-page and schema | 18/20 | Title, meta, headings, FAQPage, images with descriptive alt |
| Internal linking | 16/20 | Three inbound contextual links; glossary and FAQ hub not yet linked |

## Open issues

- Search volumes and rankings unknown until GSC or a keyword tool is connected.
- Re-read the FATF report and FinCEN 2019 advisory PDFs by hand if exact wording is ever quoted.
