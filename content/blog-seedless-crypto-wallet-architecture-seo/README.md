# Blog package: Seedless Crypto Wallet Architecture

- **URL:** /blogs/seedless-crypto-wallet-architecture
- **Supports:** /services/crypto-wallet-development, /services/social-recovery-wallet, /services/biometric-wallet-authentication
- **Primary keyword:** seedless crypto wallet (architecture/design intent). "Crypto wallet development", "social recovery wallet" and "biometric wallet authentication"/"passkey wallet" stay with the service pages; the article uses them only as link anchors.
- **Status:** implemented and validated locally on 21 December 2026. Not deployed. Not committed.

## Files
- `00-research-report.md`: site audit, SERP and competitor findings, content gaps, keyword strategy (no metrics available), internal links.
- `06-fact-check-and-evidence.md`: claims and sources, what was deliberately not claimed.
- `10-images.md`: generated image list.
- `11-page-content.md`: the article (about 2,450 prose words, plus 3 tables).

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-seedless-crypto-wallet-architecture` (meta title "Seedless Crypto Wallet Architecture", 451px with brand; description 143 chars).
- `data/content-pages/blog-seedless-crypto-wallet-architecture.json` and `paths.json`.
- `data/content-pages/index.ts`: require line. `data/blogs.ts`: listing entry (2026-12-21, 14 min, Guides). `md/BlogUrls.md`: URL appended.
- Images: `scripts/content-images/pages/blog-seedless-crypto-wallet-architecture.mjs` → `public/images/blogs/seedless-crypto-wallet-architecture/` (hero, three jobs, signer set and policies, guardian recovery timeline, OG).
- Inbound links (one line each, plus regenerated JSON):
  - after FAQ 18 "How does wallet recovery work?" in `content/crypto-wallet-development-seo/06-new-crypto-wallet-development-content.md`
  - Related list of `content/social-recovery-wallet-seo/11-page-content.md`
  - Related list of `content/biometric-wallet-authentication-seo/11-page-content.md`

## Owner decisions
1. Keyword volumes, difficulty and CPC were not measured: Ubersuggest is not connected. Authorize it in claude.ai connector settings to add them (re-checked 21 Dec: still requires sign-in).
2. Sources: Apple Platform Security guide (PDF) added for the Face ID / Secure Enclave sentence. Coinbase/Base recovery docs stay uncited (403 / migration page); no Coinbase claims are made.
3. Back-links were added as single related-reading lines, not service-page rewrites (following the owner's "add" instruction on the previous blog). Remove them if the brief's "do not rewrite service pages" was meant to include these.
