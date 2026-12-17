# 01 — Page Audit

**Prepared:** 5 December 2026

## Before

"Who We Serve › By Business Type" was a plain-text heading in `components/landing/nav-config.ts` with six child links. No page existed for the group, and no URL targeted "blockchain development for businesses".

| Child (nav label) | URL | Primary keyword | Has prices |
|---|---|---|---|
| Startups & Entrepreneurs | /services/blockchain-development-startups | blockchain development for startups | Yes |
| Enterprise Businesses | /services/enterprise-blockchain-solutions | enterprise blockchain solutions | No (links to /cost/enterprise-blockchain-cost) |
| Financial Institutions | /industries/blockchain-development-finance | blockchain development for financial services | Yes |
| FinTech Companies | /industries/blockchain-development-fintech | blockchain development for fintech | Yes |
| DeFi & Web3 Startups | /services/defi-development-company | defi development company | Yes |
| Small Businesses | /industries/blockchain-for-small-business | blockchain for small business | Yes |

## Gaps

1. No page explains how blockchain work differs by business type, or helps a visitor choose a path.
2. The nav heading led nowhere; the "What We Do" headings already link to pillars.
3. No site page cites the 2025–26 business-relevant changes (GENIUS Act, end of the MiCA transition, EY 2026 adoption data).
4. `/solution` covers use cases and industries, not business types.

## Route

A content-only `/industries/<slug>` would 404: `app/industries/[slug]` sets `dynamicParams = false` and only pre-renders `data/industries.js` slugs. `/services/[...slug]` already serves content-only pillars, so the page lives at **/service/blockchain-development-for-businesses**, next to the three "What We Do" pillars.
