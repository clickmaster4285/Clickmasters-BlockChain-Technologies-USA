# 09 — On-page SEO and internal links

- Primary keyword in: meta title, first sentence, an H2 ("How to Build a Blockchain Governance Framework for Banks").
- Secondaries in body/H2s: blockchain consortium governance (H1, H2, FAQ), permissioned (validator and membership sections), shared ledger, DLT, financial institution context.
- One H1; H2/H3 hierarchy clean; 6 FAQ H3s → FAQPage JSON-LD.
- Canonical self; robots index, follow; BlogPosting + BreadcrumbList + FAQPage; OG image 1200×630.

## Internal links (all verified 200 on the local production server)
| Target | Anchor(s) |
|---|---|
| /services/blockchain-consulting-banks | "blockchain consulting for banks" (body, related list), "banking blockchain consulting" (CTA) — 5 links on the rendered page incl. services rail |
| /services/enterprise-blockchain-governance | "enterprise blockchain governance" (body, related list) |
| /services/blockchain-consulting | "enterprise blockchain consulting" |
| /services/enterprise-blockchain-banking | "enterprise blockchain for banking" |
| /industries/blockchain-development-finance | "blockchain development for finance" |
| /blogs/smart-contract-admin-keys-multisig-governance | "smart contract admin keys and multisig governance" |
| /services/blockchain-disaster-recovery-planning | "blockchain disaster recovery planning" |
| /blogs/does-my-business-need-blockchain | "Does your business need blockchain?" |
| /comparison/public-vs-private-vs-consortium-blockchain | "Public vs private vs consortium blockchain" |
| /contact | "Discuss Your Governance Model" (CTA) |

## Inbound links (added 15 Dec 2026, owner approved)
- /services/blockchain-consulting-banks: sentence at the end of "Network Choice for a Bank", anchor "blockchain consortium governance for banks" (content/blockchain-consulting-banks-seo/11-page-content.md → data/content-pages/blockchain-consulting-banks.json).
- /services/enterprise-blockchain-governance: new optional `relatedGuides` field in data/services.ts, rendered as a "Related guides" box after the sections in app/service/[...slug]/page.tsx (only on services that set it; currently this one).
