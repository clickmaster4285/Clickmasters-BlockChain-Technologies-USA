# 01 — Page Audit

**URL:** https://clickmastersblockchaintechnologies.com/services/blockchain-medical-device-manufacturer
**Audited:** 9 December 2026, from the source that renders the page (`data/services.ts` entry `blockchain-medical-device-manufacturer`, lines ~2614–2660; mirror text in `md/services/03_healthcare_token_burn.md` and `md/services/03_medical_insurance_nonprofit_campaign_p2e.md`, and two entries in `data/md-services.js` (~5301, ~6622) that carry the same legacy URL). No content page was registered, so `app/service/[...slug]` rendered the legacy template.

## What the live page shows

| Element | Live value | Problem |
|---|---|---|
| Title / H1 | "Blockchain for Medical Device Manufacturers — FDA UDI, DSCSA, and Quality Systems" | 82 characters; truncated in results. **Names DSCSA, a prescription drug law that does not cover devices** (21 U.S.C. 360eee(13) defines "product" as a prescription drug in finished dosage form) |
| Intro | "layered FDA compliance requirements … that blockchain-based quality management systems can satisfy more efficiently than paper-based alternatives" | Unsupported comparison; implies a ledger satisfies FDA requirements. No date, no source. Does not mention the QMSR (in force 2 February 2026) |
| Section "UDI-Based Device Registration on Blockchain" | One sentence | Suggests UDI "registration" on blockchain; the legal registration is GUDID (21 CFR 830.310) |
| `MedicalDeviceRegistry` contract | Solidity struct keyed by UDI string | **Does not compile:** no SPDX/pragma, `onlyAuthorizedManufacturer` and `onlyFDAAuthorized` never defined. **Overwrites records:** `registerDevice` replaces any existing entry with the same key. **Regulator role on-chain:** an "FDA authorized" account marks recalls, which is not how recalls work (firm action, on its own initiative, at FDA request or by order). **UDI as one string** mixes DI and PI. **Plain-text names on a shared chain.** `bytes32 qualityCertHash // IPFS` cannot hold an IPFS CID |
| FAQ (1) | "Does FDA mandate blockchain for UDI records?" — "No — … GUDID … FDA-operated … business case is operational efficiency and liability management" | Core answer right. "adverse event investigation speed" and "liability management" are unsourced benefits |
| CTA | "Book a Free Strategy Call →" | Fine |
| Internal links (data) | `/blockchain-development-healthcare/`, `/enterprise-blockchain-pharmaceutical/`, `/enterprise-blockchain-solutions/` | All three are legacy paths (not live as written). Live equivalents: `/industries/blockchain-development-healthcare`, `/services/blockchain-development-pharmaceutical`, `/services/enterprise-blockchain-solutions` |
| Schema | Service, FAQPage, BreadcrumbList declared | FAQPage with one answer |

## Word count and depth

About 150 words of prose plus one code sample. No section on the QMSR, GUDID scope, recalls (Part 806), MDR (Part 803), tracking (Part 821), cyber devices (section 524B, SBOM), Part 11, HIPAA scope, EU MDR/EUDAMED, cost, process or roles.

## Errors to correct on the new page

1. Remove DSCSA from the title and requirements; explain it is a drug law.
2. Replace the contract with a write-once anchor (no overwrite, no regulator role, salted keys, no names on-chain), compiled.
3. Separate DI (GUDID) from PI (manufacturer records), with sources.
4. Add the QMSR (820.35 UDI in complaint/servicing/other records), Part 806, Part 803, Part 821, 524B, Part 11, HIPAA scope, EU EUDAMED, all dated.
5. Replace the "more efficient than paper" and "liability management" claims with what a shared record actually proves.
6. Fix internal links to live URLs.

## Score before

20/100 on the rubric in file 10 (thin, non-compiling contract, wrong law in the title, unsourced benefits, dead links).
