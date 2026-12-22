# Research report: How Decentralized Identity Works (22 December 2026)

## 1. Overlap check (existing site content)
- /services/biometric-wallet-authentication owns "biometric wallet authentication" (passkeys, P-256, recovery, phishing resistance). The new post links to it for device unlock and recovery and does not re-explain passkeys.
- /services/crypto-wallet-development owns "crypto wallet development". The post does not cover wallet engineering.
- /services/blockchain-engineering owns "blockchain engineering services".
- /comparison/blockchain-customer-identity-management (data/comparisons.js id 49) is a thin 2025 SSI page. It uses the VC 1.1 v1 context and describes DIDs as "recorded on a blockchain". Its keywords (blockchain customer identity management, SSI implementation) are not targeted. It was **not modified**; updating it is an owner decision.
- /services/crypto-exchange-kyc-aml (onboarding identity proofing), /services/social-recovery-wallet and /blogs/how-to-test-passkey-based-crypto-wallets are linked, not duplicated.
- No existing page targets "decentralized identity", "verifiable credentials" or "decentralized identifiers".

## 2. Keyword decision
- **Primary:** decentralized identity (unowned on the site; highest relative interest of the identity-architecture phrasings except "verifiable credentials").
- **Secondary:**
  - how decentralized identity works
  - decentralized identity verification
  - verifiable credentials
  - decentralized identifiers (DIDs)
  - blockchain-based digital identity
  - decentralized identity architecture
  - wallet-based authentication
  - sign in with Ethereum
  - selective disclosure
  - decentralized identity vs traditional identity
- **Avoided (owned elsewhere):**
  - biometric wallet authentication
  - passkey wallet
  - crypto wallet development
  - blockchain customer identity management
  - self-sovereign identity implementation

## 3. Keyword evidence (no volumes, CPC or difficulty are claimed)
Ubersuggest was unavailable. Sources: Google, DuckDuckGo and YouTube autocomplete; Google Trends (relative interest only, US, last 52 weeks); Ethereum Stack Exchange result counts.

| Trends set | Values (relative, 0–100 within set) |
|---|---|
| 1 | verifiable credentials 29.0 · blockchain identity 26.3 · decentralized identity 15.9 · decentralized identifiers 2.3 · self sovereign identity 0.0 |
| 2 | decentralized identity 42.6 · blockchain digital identity 6.7 · blockchain identity management 1.8 · decentralized identity verification 0.0 · decentralized identity solutions 0.0 |
| 3 | passkeys 58.9 · decentralized identity 3.2 · wallet authentication 3.0 · digital identity wallet 2.8 · sign in with ethereum 0.0 |

Autocomplete (verified suggestions):
- "decentralized identity" → foundation, (did), management, blockchain, verification, solutions, wallet solutions. Ethereum SE: 18 results.
- "decentralized identity verification" → system, using blockchain, authentication, scheme, network, service, platform
- "blockchain digital identity" → blockchain based digital identity (verification) system
- "blockchain identity management" → solutions / company / services / system
- "verifiable credentials" → data model v2.0, w3c, example
- "decentralized identifiers" → (dids) v1.0 / v1.1, w3c, and verifiable credentials
- "sign in with ethereum" → siwe, eip 4361. Ethereum SE: 231 results.
- "decentralized identity development" and "wallet based authentication" returned no relevant suggestions.

Qualitative reading: the term has steady but modest interest. "Verifiable credentials" draws standards-oriented searchers, and "sign in with ethereum" is a developer query. Volumes need Search Console or a paid tool.

## 4. Content gap the article fills
- An end-to-end flow: DID resolution → issuance → selective disclosure → verification → status → session → expiry and revocation.
- DID methods compared, including the fact that most use no blockchain, and DID document verification relationships.
- VC 2.0 terms (validFrom/validUntil, verification vs validation) where competitors still cite 1.x.
- Proof formats (Data Integrity, JOSE/COSE, SD-JWT VC, mdoc) and OpenID4VCI/VP finals.
- Status lists: Bitstring vs Token Status List, plus the privacy, availability and latency of revocation.
- Authentication vs identity proofing (NIST 800-63-4 IAL/AAL) and SIWE nonce and replay handling.
- A trust-registry threat table, the EDPB position on personal data on-chain, and an enterprise IdP bridge.
- Tested code with standard test vectors, and a labelled hypothetical with a sequence diagram.

## 5. Code verification
`code/sd-jwt-verifier.mjs.txt` matches the article code block exactly (checked with diff after the build). `code/sd-jwt-verifier.test.mjs.txt` has 9 node:test cases, all passing on Node 24.21.0:
- the RFC 9901 digest vector;
- the Token Status List 1-bit and 2-bit vectors;
- selective disclosure;
- tampering;
- wrong aud and nonce, and stale presentations;
- replay;
- revoked, suspended, expired and status-unavailable credentials;
- an untrusted issuer and a stolen credential;
- nonce format.

---

# SERP + competitor research: how decentralized identity works (22 Dec 2026)

Method: WebSearch (US English, standard mode) + WebFetch. Results are titles and URLs as the search tool returned them. Order is not a verified Google rank, and the tool shows no volume or difficulty data. The coverage verdicts come from WebFetch's summary model, and I spot-checked the Microsoft page in full.

## 1. SERP results recorded

### "decentralized identity"
- Okta, what is decentralized identity: https://www.okta.com/blog/identity-security/what-is-decentralized-identity/ (many locale copies)
- IEEE TechNav: https://technav.ieee.org/topic/decentralized-identity/
- ethereum.org: https://ethereum.org/decentralized-identity
- TechTarget news: https://www.techtarget.com/news/decentralized-identity/872477/
- TechTarget definition: https://techtarget.com/whatis/definition/decentralized-identity
- Citi Ventures: https://www.citi.com/ventures/perspectives/opinion/digital-identity.html
- arXiv 2503.15964, DI applications study: https://arxiv.org/pdf/2503.15964
- NordVPN glossary: https://nordvpn.com/?p=643375
- Wikipedia, Decentralized identifier: https://en.wikipedia.org/wiki/Decentralized_identifier
- Ping Identity: https://pingidentity.com/en/resources/identity-fundamentals/decentralized-identity-management/what-is-decentralized-identity-management.html
- Microsoft Learn training: https://learn.microsoft.com/en-us/training/modules/explore-identity-azure-active-directory/7-contrast-decentralized-identity-central-identity-systems

### "how does decentralized identity work"
- All 10 results were Okta locale copies of the same post (/blog/identity-security/what-is-decentralized-identity/, in en-sg, en-se, ko-kr, es-es, en-nl, en-in, en-ca, en-gb, en-au and US). One vendor dominates the how-it-works query.

### "decentralized identity verification"
- SAP: https://www.sap.com/japan/products/technology-platform/decentralized-identity-verification.html
- USPTO patents 12373533 and 11128465
- arXiv 2605.29868 (Ciphera biometric DI) and 2609.14195 (MPC and credential status)
- IBM Verify docs: https://docs.verify.ibm.com/verify/docs/use-cases-decentralized-identity
- EIP-7734: https://eips.ethereum.org/EIPS/eip-7734
- Okta, Ping solution page https://www.pingidentity.com/en/solution/decentralized-identity.html, PingOne Neo docs https://docs.pingidentity.com/r/en-us/pingone/pingone_neo
- Chainlink: https://chain.link/article/digital-identity-verification-in-blockchain
- Entrust: https://www.entrust.com/blog/2023/06/decentralized-identity

### "blockchain digital identity"
- CA GovOps PDF: https://www.govops.ca.gov/wp-content/uploads/sites/11/2020/04/Digital-Identity-Item-12.pdf
- arXiv 1806.01926 and 2004.13107
- IBM: https://www.ibm.com/blockchain-identity (now redirects to a generic IAM page)
- Okta whitepaper: https://www.okta.com/resources/whitepaper/practical-thoughts-on-blockchain-and-identity/
- Frontiers in Blockchain 2020: https://doi.org/10.3389/fbloc.2020.00026
- Consensys: https://consensys.io/blockchain-use-cases/digital-identity
- UK GDS blog: https://identityassurance.blog.gov.uk/2016/08/15/does-digital-identity-need-blockchain-technology
- Chainlink platforms: https://chain.link/article/digital-identity-platforms-blockchain
- Internet Society: https://www.internetsociety.org/blog/2018/03/blockchain-digital-identity-good-fit/
- chain.com: https://chain.com/blog/is-blockchain-the-solution-for-digital-id

### "verifiable credentials"
- Wikipedia: https://en.wikipedia.org/wiki/Verifiable_credentials
- W3C VC Overview 1.1 (Group Note drafts, 2026): https://www.w3.org/TR/2026/DNOTE-vc-overview-1.1-20260805/
- arXiv survey 2402.02455: https://arxiv.org/pdf/2402.02455
- PMC8488925: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC8488925/
- Only 6 results came back. The results are dominated by standards and reference pages, with no agency pages.

### "decentralized identity architecture"
- UCL/Frontiers 2019, Goodell & Aste: https://discovery-pp.ucl.ac.uk/10074541/7/fbloc-02-00017.pdf
- MS Tech Community: https://techcommunity.microsoft.com/blog/microsoft-security-blog/decentralized-identity-the-basics-of-decentralized-identity/3071980
- MS Entra Verified ID architecture: https://learn.microsoft.com/en-ie/entra/verified-id/introduction-to-verifiable-credentials-architecture
- arXiv 2508.10185 and 2302.09988
- Oxford politics: https://www.politics.ox.ac.uk/node/4739
- Okta 2021: https://okta.com/blog/2021/01/what-is-decentralized-identity
- ethereum.org
- SC World explainer: https://www.scworld.com/tech-explainer/decentralized-identity-verifiable-credentials-identity-wallets-and-dids
- Forrester report (paywalled): https://www.forrester.com/report/the-architects-guide-to-decentralized-digital-identities/RES180662
- Chainlink standards: https://chain.link/article/decentralized-identity-standards

Other URLs that came up in follow-up searches: builtin.com/articles/decentralized-identity, learn.g2.com/what-is-decentralized-identity, ledger.com academy, blockworks.com/news/what-is-decentralized-identity, wipro.com/blockchain/wipros-decentralized-identity-platform, Okta technical VDC overview.

Searches for Dock, Trinsic, cheqd and SpruceID explainers returned no explainer pages from those vendors. I fetched Dock's page directly. LeewayHertz did not appear in any result.

## 2. Pages fetched

Legend: S = covered in substance, M = mentioned only, A = absent.

| # | Page | H1 | Length | Date | a DID methods | b VC 2.0 | c proofs | d protocols | e status | f SD/ZK | g authN vs proofing | h wallet challenge/SIWE | i keys | j trust | k on/off-chain | l IdP/OIDC | m EUDI/mDL | n example/diagram |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | https://www.okta.com/blog/identity-security/what-is-decentralized-identity/ | Decentralized Identity: The future of digital Identity management | ~2,000 | pub 29 Sep 2024, mod 18 Nov 2025 | M | A | A | A | A | M | A | A | A | M | M (ambiguous) | M | A | example, no diagram |
| 2 | https://ethereum.org/decentralized-identity | Decentralized identity | ~2,000 | updated 16 Oct 2026 | M | A | M (JWT) | A | A | M | M (blended) | M (SIWE link, no nonce/EIP no.) | A | M | **S** (hash on-chain, data off-chain) | A | A | S (Bhutan NDI, no diagram) |
| 3 | https://learn.microsoft.com/en-ie/entra/verified-id/introduction-to-verifiable-credentials-architecture | Microsoft Entra Verified ID architecture overview | ~3,000 | updated 7 Dec 2026 | **S** ("trust system" can be a ledger or did:web, linked domains) | **cites VC DM 1.0** | A | M (DIF Presentation Exchange, id_token in issuance) | M (verifier "checks with issuer") | A | S (proofing partner Adatum, then VC, then Entra account; no NIST) | A | M (VC used for account recovery) | M (trusted issuer, domain linkage) | A | **S** (centralized plus decentralized combo, Entra accounts) | A | **S** (issuance and presentation sequence diagrams) |
| 4 | Ping (URL above) | What is Decentralized Identity Management? | ~185 | none | A | M | A | A | A | M | A | A | A | A | M | A | A | M |
| 5 | https://chain.link/article/digital-identity-verification-in-blockchain | (no body H1) Digital Identity Verification in Blockchain | ~1,500 | updated 11 Feb 2026 | M | A | A | A | M | S (ZK/SD) | A | A | A | M | S (VCs off-chain) | A | A | examples, no diagram |
| 6 | https://chain.link/article/digital-identity-platforms-blockchain | (no body H1) | ~1,000 | updated 11 Feb 2026 | M | A | A | A | A | M | A | A | M | A | M | M | A | partial |
| 7 | https://www.dock.io/post/decentralized-identity | Decentralized Identity: The Ultimate Guide 2026 | ~7,000 | pub 31 Jul 2026 | M | A | M (JSON-LD/JWT) | M (DIDComm only) | M ("revocation registry on-chain") | S | A | A | M | M | **S** | M | M (eIDAS/EUDI and mDL in passing) | **S** (KYC walkthrough, 3 diagrams) |
| 8 | https://www.techtarget.com/whatis/definition/decentralized-identity | decentralized identity | ~1,100 | 16 May 2023 | M | M | A | A | A | A | M | A | M | A | M (contradictory) | M | A | M (DID string) |
| 9 | https://www.ibm.com/blockchain-identity | Identity and access management (IAM) solutions | ~800 | none | A (redirects to generic IAM page; old blockchain-identity content gone) | | | | | | | | | | | | | |
| 10 | https://appinventiv.com/blog/blockchain-for-digital-identity-verification | Unleashing the Potential of Blockchain in Digital Identity Verification and Management | ~2,000 | updated 30 Nov 2026 | M | A | A | A | M | M | A | A | M | M | M ("encrypted directly on the blockchain") | A | A | M |
| 11 | https://www.okta.com/blog/identity-security/technical-overview-of-verifiable-digital-credentials-ecosystem/ | A technical overview of the verifiable digital credentials ecosystem | ~1,800 | pub 22 Sep 2025, mod 23 Oct 2026 | A (no DIDs at all) | A | **S** (SD-JWT VC, mdoc) | **S** (OpenID4VP/OID4VCI, DC API) | A | S (SD); M (correlation) | S (VDC vs passkeys vs federation) | A | A | **S** (trust lists) | A | M | M (ISO 18013-5) | examples, diagrams gated |
| 12 | https://hedera.com/learning/decentralized-identity/ | How Decentralized Identity Systems Help Us Protect Our Data | ~1,050 | none | M | M | A | A | M | M | M | M ("sign a message", no nonce) | A | A | M (ambiguous) | M | A | M |
| 13 | https://www.csoonline.com/article/3665692/what-is-decentralized-identity.html | What is decentralized identity? | ~1,500 | 6 Jul 2022 | A | A | A | A | M | S (conceptual) | M | M (SIWE named, no mechanics) | M | M | M ("persisted to the public blockchain") | M | A | S (2 conceptual figures) |
| 14 | https://www.crowdstrike.com/en-us/cybersecurity-101/identity-protection/decentralized-identity/ | Decentralized Identity Explained | ~1,300 | 19 Mar 2025 | M | M | A | A | A | M | M | A | M | A | S (brief), contradicted elsewhere | M | A | A |

### Fetch failures
- SC World explainer: HTTP 403.
- https://www.leewayhertz.com/decentralized-identity/: HTTP 404. LeewayHertz also did not appear in search.
- https://appinventiv.com/blog/decentralized-identity-management/: HTTP 404. I used the Appinventiv URL that search returned instead (row 10).
- No explainer pages from Trinsic, cheqd or Spruce came up. Spruce appeared only as its GitHub org (ssi and openid4vp repos).

### Misleading claims observed (item o)
- **Blockchain or ledger verifies identity.**
  - Okta: "Verification occurs through blockchain-based ledgers."
  - Chainlink: "validating entities onchain" and "once an issuer's DID is anchored onchain, it can't be spoofed."
  - TechTarget: identity is verified "by finding the public key on the blockchain."
- **Personal data on-chain.**
  - Appinventiv: "data is encrypted directly on the blockchain."
  - CSO: "identity information is persisted to the public blockchain."
  - TechTarget: "identity is stored across a distributed ledger."
  - Okta: "Identity-related data" on an immutable ledger.
  - CrowdStrike and Hedera contradict themselves on this.
- **DIDs always on a blockchain.**
  - ethereum.org: "Because DIDs are stored on the blockchain."
  - Dock: "typically stored on a blockchain."
  - Chainlink: ledger anchoring presented as the defining feature.
  - None of these name did:web or did:key. Microsoft is the exception.
- **DID and VC conflated.** Okta: "issues her a DID credential (… diploma)." Hedera uses the two terms interchangeably.
- **Outdated standards.** Microsoft's architecture page (updated Dec 2026) quotes VC Data Model 1.0 terminology. Wikipedia also cites the 1.0 version. None of the pages describe VC DM 2.0 as the current Recommendation.
- **Absolute claims.**
  - Dock: "can't be forged."
  - Appinventiv: "risk of data breaches gets eliminated."
  - IBM: "no breaches."
  - Okta: "eliminates the need for passwords."
  - Okta and Dock: "No single point of failure."
- **Factual error.** TechTarget calls Mastodon "built on a blockchain."
- **Wallet as proof of humanity.** ethereum.org says accounts and ENS names reduce bots and Sybil attacks.
- **Persistent public key as privacy.** CSO says the service gets nothing "but your public key" and ignores correlation.

## 3. Gaps and common weaknesses

1. **No page covers the full flow end to end.** Microsoft comes closest, but it is product-specific, uses no blockchain DID method, and cites VC 1.0. No page joins DID resolution, issuance, presentation, status check and the authentication session in one flow.
2. **DID methods and resolution.** Only Microsoft separates ledger methods from did:web. Nobody explains the DID document's verificationMethod, authentication and assertionMethod relationships, or resolver behaviour.
3. **VC Data Model 2.0 is missing everywhere.**
   - No page covers validFrom/validUntil versus issuanceDate.
   - No page covers the enveloping versus embedded proofs split (Data Integrity versus VC-JOSE-COSE).
4. **Revocation and status.** Usually "check if revoked" with no mechanism. Nobody covers Bitstring Status List, Token Status List, the herd-privacy argument for status lists, or why issuer callbacks can leak where a credential was used.
5. **Wallet authentication.**
   - SIWE is named twice (ethereum.org, CSO), but nobody covers EIP-4361 fields (domain, nonce, issued-at, expiration, chain-id).
   - Nobody covers replay protection or the session that follows sign-in.
   - Nobody covers smart-contract wallets (EIP-1271) or the difference between proving control of a key and proving identity.
6. **Authentication versus identity proofing (NIST 800-63-4 IAL/AAL/FAL).**
   - No page uses the NIST vocabulary.
   - Only Okta's technical post (VDC versus passkey) and Microsoft (proofing partner, then VC) touch the distinction.
7. **Protocols.**
   - Only Okta's technical post covers OpenID4VP/OID4VCI, and it has no DIDs.
   - Only Dock mentions DIDComm.
   - Nobody puts the DID/VC view and the OpenID4VC view side by side.
8. **Formats and privacy.**
   - SD-JWT VC and mdoc appear only in Okta's technical post.
   - BBS is absent everywhere.
   - Correlation risk is barely treated.
9. **Key rotation, recovery and holder binding.** Treated only as a "challenge". Nobody shows DID document key rotation or wallet recovery that does not break holder binding.
10. **Trust registries.** Only Okta's trust lists and Microsoft's linked domains cover this. Nobody covers EBSI or TRAIN-style registries, or how a verifier decides whether to trust an issuer.
11. **EU Digital Identity Wallet, eIDAS 2 and mDL (ISO 18013-5).** Almost absent. Dock mentions it in passing and Okta's technical post covers mDL briefly.
12. **On-chain versus off-chain.** Handled correctly only by ethereum.org, Dock, Chainlink and CrowdStrike, which call personal data off-chain. Several others imply PII goes on-chain. Nobody covers GDPR erasure versus immutability in substance.
13. **Agency pages are thin and outdated.** LeewayHertz returns 404. Appinventiv is generic marketing that puts encrypted data on-chain, with no standards or flows.
14. **Few correct diagrams.** Only Microsoft and Dock have flow diagrams. No page has a sequence diagram covering challenge, sign, verify, resolve, status and session.

Opportunity: an implementation-level "how decentralized identity works" guide that covers:
- VC DM 2.0
- DID methods (did:web, did:key and a ledger method), with resolution
- SIWE/EIP-4361 with nonce and replay handling, as an authentication layer
- the separate identity proofing step
- status lists
- SD-JWT and BBS selective disclosure
- OpenID4VP bridging into an enterprise OIDC IdP
- what does and does not go on-chain

Each claim should be sourced to the W3C, IETF, OpenID, NIST or EIP specifications.
