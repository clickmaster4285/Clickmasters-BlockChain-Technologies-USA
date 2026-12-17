# 09 — On-page SEO and internal links

## Metadata (verified live on `next start`)

- `<title>`: How to Test Passkey-Based Crypto Wallets | Clickmasters
- Meta description: as in 07 (154 characters)
- Canonical: https://clickmastersblockchaintechnologies.com/blogs/how-to-test-passkey-based-crypto-wallets
- Robots: index, follow
- Open Graph: og:type article, og:title, og:url, og:image `/images/blogs/how-to-test-passkey-based-crypto-wallets/og-how-to-test-passkey-based-crypto-wallets.webp` (1200×630)
- Twitter: summary_large_image

## Schema

Emitted by the existing blog route and layout (no code changed): Organization, WebSite, BreadcrumbList (Home › Blog › page), BlogPosting (headline = H1, datePublished 2026-12-16, image, mainEntityOfPage), FAQPage (7 questions).

Note for the owner: Google stopped showing FAQ rich results on 7 May 2026. The site still emits FAQPage on all blog posts; this post follows the existing template.

## Internal links (all return 200 on the local production build)

| Target | Anchor text | Section |
|---|---|---|
| /services/biometric-wallet-authentication | biometric wallet authentication | CTA |
| /services/biometric-wallet-authentication | passkey-based crypto wallet integration | CTA |
| /blogs/crypto-wallet-security-testing-checklist | crypto wallet security testing checklist | §4 |
| /process/smart-contract-audit-process | smart contract audit process | §6 |
| /services/social-recovery-wallet | social recovery wallet | §7 |
| /services/hardware-wallet-integration | hardware wallet integration | §7 |
| /services/blockchain-qa-testing-strategy | blockchain QA and testing strategy | Checklist |
| /services/crypto-wallet-development | crypto wallet development | CTA |
| /process/crypto-wallet-key-management | crypto wallet key management | CTA |

Listing sidebar ("Services in this guide", from data/blogs.ts): Biometric Wallet Authentication; Blockchain QA & Testing Strategy.

No internal URL was invented; every target was confirmed in `paths.json` / `data/process.js` and fetched live.

## Inbound links (not added)

The brief forbids changing the service page. Recommended owner follow-up: one contextual link from /services/biometric-wallet-authentication (e.g. near "Phishing Resistance and What the User Approves") and one from /blogs/crypto-wallet-security-testing-checklist (smart account section), anchor "how to test passkey-based crypto wallets".

## Sitemap

Included automatically through the existing mechanism: `/sitemap-blogs.xml` lists the URL; it also appears on /blogs. No sitemap configuration changed.
