# Blog package: WalletConnect Deep Link Testing

- **URL:** /blogs/walletconnect-deep-link-testing
- **Supports:** /services/web3-mobile-app-development
- **Primary keyword:** WalletConnect deep linking
- **Status:** implemented and validated locally on 16 December 2026. Not committed, pushed or deployed.

Files 01–11 as in other blog packages (audit, competitors, keywords, intent, cannibalization, fact check, strategy, draft copy, on-page SEO, images, quality review, published source) plus registration.json.

## Registration
- `scripts/content-pages/pages.mjs`: entry `blog-walletconnect-deep-link-testing`
- `data/content-pages/blog-walletconnect-deep-link-testing.json`, `paths.json`
- `data/content-pages/index.ts`: require line
- `data/blogs.ts`: listing entry
- `md/BlogUrls.md`: URL appended
- Images: `scripts/content-images/pages/blog-walletconnect-deep-link-testing.mjs` → `public/images/blogs/walletconnect-deep-link-testing/`

## Owner decisions
1. FAQPage is emitted by the blog template (brief asked for an FAQ); no rich result expected.
2. Inbound links added at the owner's request: service page (paragraph + Related Guides) and the security checklist blog.
3. /blogs/how-to-test-passkey-based-crypto-wallets returns 404 on the live site although it is in the repo: check that deploy.
