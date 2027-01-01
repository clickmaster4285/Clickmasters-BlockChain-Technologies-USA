# Package: Blockchain Content Library (library index)

- **URL:** /services/resources/blockchain-content-library (unchanged)
- **Primary keyword:** blockchain content library
- **Page type:** site library index, not a service. Article, BreadcrumbList and FAQPage schema. No Service schema on purpose: the page does not sell a service, and markup should match the page.
- **Angle:** the full index of about 600 pages in 20 sections, organised by the reader's question, with real page counts, four "start here" paths, the rules the pages follow, and the primary sources cited most.
- **Status:** implemented locally on 31 December 2026. Not committed or deployed when written.
- **Audit score:** 62 before, SCORE_AFTER after, scored with scripts/seo-service-audit.cjs on the local build. The live page stays at 62 until deployed.

Files: 00-research-report.md (limitations, keyword demand, overlap with the Resources hubs, how good hubs are built), 06-fact-check-and-evidence.md (every count and how to recount it), 10-images.md, 11-page-content.md.

Code changes outside the package: the hard-coded ContentLibraryPage component and its special cases were removed from app/services/[...slug]/page.tsx (the page now renders through the shared content page); the data/services.ts entry was slimmed; three hub pages (case studies, process, industries) gained one link each to this page.

Before changing a number on the page, recount (see 06). Counts go stale whenever pages are added: recount at least quarterly.
