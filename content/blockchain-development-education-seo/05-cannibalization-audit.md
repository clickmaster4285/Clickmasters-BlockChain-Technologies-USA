# 05 — Cannibalization Audit

**Checked:** 3 December 2026 against the live sitemap list (541 paths) and the live HTML of the pages below.

## 1. Related pages

| Page | Live title | Intent | Overlap with this page |
|---|---|---|---|
| `/services/blockchain-development-education` | Blockchain for Education \| Clickmasters | Service summary for education | **High: duplicate.** Same three uses (diplomas, continuing education credits, academic IP), same two FAQs word for word, including "the hash cannot be reverse-engineered", plus unsourced figures ("transcript verification 3 seconds vs 3–7 days", "MIT Blockcerts-style") |
| `/industries/blockchain-development-hr` | Blockchain Development for HR and Workforce \| Clickmasters | Employer-side credential checks, contractor payments | **Medium:** employer verification of degrees. Not yet upgraded (in the remaining industry list) |
| `/services/blockchain-development-hr` | Blockchain for HR: Credentials & Payroll \| Clickmasters | HR service summary | Medium: repeats "31% of applicants misrepresent credentials", the claim removed here (file 06) |
| `/comparison/blockchain-customer-identity-management` | Blockchain Customer Identity Management \| Clickmasters | Self-sovereign identity, W3C VC architecture | Medium: VC and DID mechanics. Owner of generic SSI intent |
| `/industries/blockchain-development-government` | Blockchain Development for Government \| Clickmasters | Public-sector records, credentials, benefits | Low–medium: government-issued credentials (licences, IDs), not academic ones |
| `/industries/blockchain-development-healthcare` | (industry page, upgraded) | Patient consent, clinical trials, provider credentialing | Low: provider credentialing and CME touch here; CME is covered on this page only as a credit record |
| `/services/nft-development-company` | (content page) | NFTs, including soulbound tokens | Low: soulbound tokens are discussed here as a design option to avoid for diplomas |
| `/process/crypto-wallet-key-management` | Crypto Wallet Key Management \| Clickmasters | Key custody | Low: issuer key management is linked, not repeated |

No case study on the site covers education. None is created or implied.

## 2. Keyword-to-page ownership

| Keyword / topic | Owner | This page's role |
|---|---|---|
| blockchain development for education | **This page** | Own |
| blockchain for education (service phrasing) | This page, after the service page is retitled or consolidated | Own; the service page should target "education blockchain development services" or be redirected |
| blockchain digital diplomas, verifiable academic credentials, Open Badges 3.0, CLR | **This page** | Own (issuer side: institutions, training providers, certifying bodies) |
| employer credential verification, hiring fraud | HR industry page | Short paragraph + link (verifier side) |
| self-sovereign identity, DIDs in general | Identity comparison page | Explain only what an education issuer needs; link |
| government-issued credentials (licences, IDs, mobile driver's licences) | Government industry page | Not covered |
| CME for clinicians, provider credentialing | Healthcare page | CME appears only as one continuing-education credit type |
| research data integrity / timestamping | **This page** (academic research) | Own, with the patent-priority correction |

## 3. The duplicate `/services/blockchain-development-education`

- Same intent and use cases; its two FAQs are copied from the old industry entry, including "the hash cannot be reverse-engineered to reveal personal data", which is not true for unsalted hashes of predictable data (file 06).
- Its overview carries unsourced figures ("employer verification in seconds", "3 seconds vs 3–7 days") and "MIT Blockcerts-style" positioning.
- **Recommendation (not actioned; outside this task):** (a) retitle it toward service intent ("Education Blockchain Development Services") and replace its FAQs with different ones, or (b) 301 it to this page after checking Search Console for which URL earns impressions for "blockchain for education". Either way, remove the "cannot be reverse-engineered" sentence. This page links to it once ("short summary of the same services") so the relationship is explicit.

## 4. Overlap with the HR industry page (not yet upgraded)

The HR page will be upgraded later in this series. To keep the split clean:

- this page owns the **issuer** side: what an institution signs, how it is revoked, which standards it uses, what student-record law allows;
- the HR page should own the **verifier** side: background-check workflows, FCRA, applicant consent, how an employer checks a credential it receives;
- this page has one short "How employers and other schools verify" section and links to the HR page; the HR package should link back here for issuance.

## 5. Other actions suggested

- Remove "31% of applicants misrepresent credentials" from `/services/blockchain-development-hr` (no source matches it; file 06).
- Add inbound links from the HR, government, identity comparison and service pages (file 09 §6).
- No new pages recommended.
