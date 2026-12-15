# Location pages: duplication fix (20 US city pages)

Date: 15 Dec 2026. Pages: `/locations/blockchain-development-<city>` for New York, San Francisco, Chicago, Miami, Austin, Los Angeles, Seattle, Boston, Denver, Phoenix, Dallas, Atlanta, Houston, Las Vegas, Charlotte, Nashville, Portland, Detroit, Indianapolis and San Diego.

## Why

GSC (Coverage drilldown, 15 Dec 2026) lists 17 of the 20 pages as "Crawled – currently not indexed". A crawl of the built site showed:
- On average, 72.8% of each page's 5-word sequences (5-grams) also appeared on another location page.
- The worst pair of pages shared 76.9% of their 5-grams.
- 25 text blocks appeared on 15 or more of the pages.

## Files in this package

| File | What it is |
|---|---|
| [02-competitor-research.md](02-competitor-research.md) | Review of ranking city pages for 8 cities: what ranks, what competitors get wrong, and gaps |
| [03-keyword-research.md](03-keyword-research.md) | Primary and secondary phrases per city, plus question patterns. No volumes are available |
| [06-fact-check-part-1.md](06-fact-check-part-1.md) | Every existing claim on 10 city pages checked, plus sourced state and city facts |
| [06-fact-check-part-2.md](06-fact-check-part-2.md) | The same for the other 10 cities |
| `cities-1.json`, `cities-2.json` | The rewritten city content as merged into `data/locations.js`. `data/locations.js` is now the source of truth, and these files are a record of the rewrite |

## Where the duplication came from

1. **Related-location cards.**
   - Every entry scored the same for "relatedness", so the stable sort gave 19 of the 20 pages the same three cards: New York, San Francisco and Chicago, each with its title and excerpt.
   - These are the repeated "Bay Area / New York / Chicago blocks".
2. **Template copy identical on all 20 pages** (19 blocks):
   - 4 "Why ClickMasters" expertise cards;
   - 6 generic service cards;
   - 4 process step descriptions;
   - the intro paragraphs for the services, market-guide, process and related-locations sections.
3. **A FAQ intro paragraph** repeated on 13 pages.
4. **Data defects:**
   - the Indianapolis and San Diego pages repeated their own paragraphs word for word;
   - Dallas had a corrupted string ("insufeaturedAnswrance").

## What changed

- **Template** (`components/locations/LocationDetailPage.tsx`):
  - Removed the generic expertise and service cards, the section intros and the FAQ intro.
  - Services are now city-specific: 4 per city, each with a link and the reason it fits that city.
  - Added a "Further reading" link list (industries and illustrative case studies).
  - Process steps now show titles only, with a link to /process.
  - Card titles are now h3, and `level` on content headings renders h3/h4.
  - The hero stat "Delivery coverage: Global" became "Delivery model: Remote".
  - The hero badge "Active delivery market" now shows the state name instead.
- **Related locations** (`lib/location.ts`): the three nearest cities by great-circle distance. Coordinates are stored per entry.
- **Content** (`data/locations.js`):
  - The content, FAQs, credibility lines, excerpts and CTA text for all 20 cities were rewritten from the fact-check files.
  - Every claim that implied local clients or experience was removed.
  - False and outdated statements were corrected or removed (full list in the fact-check files).
  - Nine titles and H1s were changed:
    - aligned with the content: Chicago, Dallas, Houston, Las Vegas, Nashville, Phoenix and Miami;
    - Denver, because it named a repealed law and a use case the page now corrects;
    - Charlotte, because it claimed "Banking Capital of the US", which is false.
  - The `<title>` tags and meta descriptions come from `config/title-overrides-2026.ts` and `config/description-overrides.ts`. They were already unique and accurate, so they were not changed.

## Results (production build, crawled locally)

| Measure | Before | After |
|---|---|---|
| Average share of a page's 5-grams also found on another location page | 72.8% | 32.5% |
| Average highest overlap with any single page | 69.5% | 25.1% |
| Highest overlap between any two pages | 76.9% | 28.9% |
| Text blocks (8+ words) repeated on 15+ pages | 25 | 0 |
| Pages that mention NY/SF/Chicago when they're not those cities | 20 | 10 (all nearby-city cards or legal comparisons) |
| Average words in the main content | 923 | 920 |
| FAQ questions (pages with none) | 14 (7 pages had none) | 60 (3 per page; 0 duplicate questions or answers) |

The remaining shared text is page structure inside `<main>`: breadcrumb, hero stats, process step titles, buttons, the site-wide related-links component and the nearby-city cards.

## Owner follow-ups

- The Tennessee (tn.gov) and California (dfpi.ca.gov) regulator pages did not load during fact-checking. Re-open them before relying on the Nashville, Los Angeles, San Francisco and San Diego regulatory notes.
- Texas Finance Code ch. 160: the two fact-checks disagreed about which providers it covers, and the statute site refused connections. The pages state only the parts both fact-checks agree on (the commingling ban and the reserve requirement).
- Regulatory notes are dated "as of December 2026" and need a yearly review.
