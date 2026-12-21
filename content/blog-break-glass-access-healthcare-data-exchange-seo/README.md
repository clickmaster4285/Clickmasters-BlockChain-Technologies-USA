# Blog package: Break-Glass Access in Healthcare Data Exchange

- **URL:** /blogs/break-glass-access-healthcare-data-exchange
- **Supports:** /services/healthcare-data-exchange-blockchain (main), /services/smart-contract-development, /services/blockchain-qa-testing-strategy
- **Primary keyword:** break-glass access in healthcare (plus "break the glass" / "emergency access" variants). "Healthcare data exchange blockchain" stays with the service page; "healthcare audit trail blockchain" stays reserved for cluster article #3 in `content/healthcare-data-exchange-blockchain-seo/12-supporting-blog-cluster.md`.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site overlap, SERP and competitor findings, content gap, keyword strategy (no volumes available), internal links.
- `06-fact-check-and-evidence.md`: every factual claim with its source, what was left out, how the code samples were validated.
- `10-images.md`: generated image list (by scripts/content-images/generate.mjs).
- `11-page-content.md`: the article (source of the page).
- `code/`: the validation harness for the published samples. Rename `.txt` away to run.
  - `breakglass.ts.txt`: the published `decideBreakGlass` function, unchanged.
  - `breakglass.test.ts.txt`: 12 node:test cases (normal access, role, org, MFA age, reason, second approver, repeat use, scope, sensitive categories, alerts).
  - `policy.json.txt`: the published sample policy.
  - `auditevent.json.txt` + `auditevent-check.ts.txt`: the published AuditEvent and an io-ts check against the FHIR R4 AuditEvent type with an unknown-element check (uses `@ahryman40k/ts-fhir-types`).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-break-glass-access-healthcare-data-exchange` (meta title "Break-Glass Access in Healthcare Exchanges", 539px).
- `data/content-pages/blog-break-glass-access-healthcare-data-exchange.json` and `paths.json`.
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-21, 30 min, Guides).
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-break-glass-access-healthcare-data-exchange.mjs` → `public/images/blogs/break-glass-access-healthcare-data-exchange/` (hero, lifecycle, FHIR architecture, review workflow, OG).
- Inbound links: one line added to the "Related Services and Guides" list of each of
  - `content/healthcare-data-exchange-blockchain-seo/11-page-content.md`
  - `content/smart-contract-development-seo/05-new-smart-contract-development-content.md`
  - `content/blockchain-qa-testing-strategy-seo/11-page-content.md`
  
  plus their regenerated JSON.

## Owner decisions
1. Keyword volumes were not measured: authorize Ubersuggest in claude.ai connector settings to add them.
2. Regulatory statements are general and qualified. A healthcare privacy lawyer should review the HIPAA, ONC and 42 CFR Part 2 references before the article is promoted to covered entities or HIEs.
3. The HHS Security Rule NPRM (January 2025) status comes from secondary sources; the article tells readers to confirm the current rule. Recheck before promotion.
4. The worked example (Hospital B, Clinic A, Dr. A, grant bg-20261214-0042, policy ep-2026-12) is fictional, and the article says so.
