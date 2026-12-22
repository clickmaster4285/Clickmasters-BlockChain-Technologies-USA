# Blog package: How Decentralized Identity Works

- **URL:** /blogs/how-decentralized-identity-works
- **Supports:**
  - /services/biometric-wallet-authentication
  - /services/crypto-wallet-development
  - /services/blockchain-engineering
- **Primary keyword:** decentralized identity. Secondary keywords and evidence are in `00-research-report.md` §2–3 (relative evidence only).
- **Status:** implemented and validated locally on 22 December 2026. Not deployed and not committed.

## Files
- `00-research-report.md`: overlap, keyword evidence, content gap, code verification, SERP and competitor review.
- `06-fact-check-and-evidence.md`: corrections, claims not made, source quotes.
- `10-images.md`: generated image list (hero, trust triangle, credential lifecycle, sequence diagram, OG).
- `11-page-content.md`: the article.
- `code/sd-jwt-verifier.mjs.txt` and `code/sd-jwt-verifier.test.mjs.txt`: the tested example. To reproduce, rename both to `.mjs` and run `node --test sd-jwt-verifier.test.mjs` on Node 20 or later. There are no dependencies; 9 tests pass, including the RFC 9901 and Token Status List test vectors.

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-how-decentralized-identity-works`, after `blog-blockchain-data-sharing-marketplace`.
- `data/content-pages/blog-how-decentralized-identity-works.json` and `paths.json` (generated).
- `data/content-pages/index.ts`: require line.
- `data/blogs.ts`: listing entry (2026-12-22, 24 min, the three services).
- `config/title-overrides-2026.ts`: "How Decentralized Identity Works | ClickMasters".
- `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-how-decentralized-identity-works.mjs` → `public/images/blogs/how-decentralized-identity-works/`.
- Inbound link: one bullet added to the "Related" list in `content/biometric-wallet-authentication-seo/11-page-content.md`, which regenerated `biometric-wallet-authentication.json`.

## Owner decisions
1. Exact search volumes need Search Console or a paid tool.
2. /comparison/blockchain-customer-identity-management is outdated (VC v1 context, "DIDs recorded on a blockchain"). It was left untouched under the brief's "do not modify unrelated pages" rule. Updating it or redirecting it to this post is your call.
3. Calder and Ridgeway are fictional and labelled as such. The code is illustrative and tested, not audited.
