# 10 · Images

Script: `scripts/content-images/pages/blog-ethereum-validator-disaster-recovery.mjs` → `public/images/blogs/ethereum-validator-disaster-recovery/` (generated with `node scripts/content-images/generate.mjs blogs/ethereum-validator-disaster-recovery`).

| File | Placement | Notes |
|---|---|---|
| ethereum-validator-disaster-recovery-hero.webp (+1920 webp, 1280/1920 avif) | Hero | Typographic title, four pills, four-step chain: original signer (red dashed) → history → replacement (accent) → monitoring |
| validator-single-signer-recovery.webp (+variants) | H2 "How to Safely Recover an Ethereum Validator" | The brief's single-active-signer architecture: host A stopped (red dashed), 2-epoch silence gate, EIP-3076 validation checklist, host B with import order and doppelganger, redundant BN/EL holding no keys, monitoring, red "Never: A and B signing at the same time" path |
| og-ethereum-validator-disaster-recovery.webp | OG only (1200×630) | |

Alt text: short alt on the `<img>`, full description in a screen-reader-only figcaption (template behaviour). Full alts are in pages.mjs. No logos, client branding, keys or validator indices.
