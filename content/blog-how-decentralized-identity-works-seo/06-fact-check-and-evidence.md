# Fact-check and evidence: How Decentralized Identity Works

## Corrections made during research
- EIP-4361: `expiration-time` is OPTIONAL. Required fields are domain, address, URI, version, chain ID, nonce and issued-at. The nonce is at least 8 alphanumeric characters.
- NIST SP 800-63-4 final is dated July 2025 (not "draft").
- W3C BBS cryptosuite: only a Candidate Recommendation Draft (December 2026). Described as a draft.
- did:ion is described as dormant, not deprecated. The source is Microsoft's FAQ: "supported the DID:ION method in preview until December 2023".
- eIDAS 2 wallet deadline: "by the end of 2026", attributed to the Commission. The same Commission page also mentions rollout through 2027.
- Bitstring Status List (W3C) uses GZIP with the left-most bit first. Token Status List (IETF) uses ZLIB with the least significant bit first. The two are not mixed; the code implements Token Status List only.
- The SD-JWT correlation sentence names the issuer signature, holder key and status index (SD-JWT has no mandatory credential ID).
- DID Resolution and DID 1.1 are Candidate Recommendation Drafts, not Recommendations.

## Claims deliberately not made
- That a blockchain establishes, verifies or proves anyone's real-world identity.
- That credentials "can't be forged", that decentralized identity "eliminates" breaches or passwords, or that it is universally better.
- That personal data may be stored on-chain encrypted or hashed (EDPB para 104 advises against it).
- Any adoption numbers, market sizes, client stories or ClickMasters project results.
- Any legal conclusion. A disclaimer is in the article.

## Fictional example
"Calder Engineering" and "Ridgeway Power" are fictional and use .example domains. The article labels the example as hypothetical.

## Source quotes (verified 22 December 2026)

# Identity standards verification (fetched 22 Dec 2026)

Raw copies are in C:/Users/pc/AppData/Local/Temp/claude/s/581012578431/scratchpad/specs/. All quotes are verbatim from the fetched text.

## A. SD-JWT (RFC 9901), VERIFIED
- URL: https://www.rfc-editor.org/rfc/rfc9901.txt (HTTP 200)
- Status: **RFC 9901, Standards Track, November 2025**. Title "Selective Disclosure for JSON Web Tokens" (Fett, Yasuda, Campbell).
- Disclosure (s.4.2.1): "Create a JSON array of three elements in the following order:" salt, claim name, claim value; then "base64url-encode the UTF-8 byte sequence of the JSON array. This string is the Disclosure." For array elements the array has two elements: [salt, value].
- Salt: "the Issuer can base64url-encode 128 bits of cryptographically secure random data". s.9.3: "The RECOMMENDED minimum length of the randomly generated portion of the salt is 128 bits." Salt "MUST be unique for each claim".
- Spec example: `["_26bc4LT-ac6q2KI6cBW5es", "family_name", "Möbius"]` gives Disclosure `WyJfMjZiYzRMVC1hYzZxMktJNmNCVzVlcyIsICJmYW1pbHlfbmFtZSIsICJNw7ZiaXVzIl0`, whose SHA-256 digest is `X9yH0Ajrdm1Oij4tWso9UzzKJvPoDxwmuEcO3XAdRC0`. Use these as test vectors.
- Digest (s.4.2.3): "The digest MUST be computed over the US-ASCII bytes of the base64url-encoded value that is the Disclosure... The bytes of the digest MUST then be base64url encoded." It also says: "The input to the hash function MUST be the base64url-encoded Disclosure, not the bytes encoded by the base64url string." No canonicalization is needed.
- _sd (s.4.2.4.1): "Digests of Disclosures for object properties are added to an array under the new key _sd in the object." It "MUST refer to an array of strings". The issuer "MUST hide the original order of the claims in the array". Decoy digests are allowed. Array elements use `{"...": "<digest>"}`.
- _sd_alg (s.4.1.1): "When used, this claim MUST appear at the top level of the SD-JWT payload... If the _sd_alg claim is not present at the top level, a default value of sha-256 MUST be used."
- Serialization: `<Issuer-signed JWT>~<D.1>~<D.2>~...~<D.N>~` (SD-JWT; the trailing ~ "MUST NOT be omitted"), and `<Issuer-signed JWT>~<D.1>~...~<D.N>~<KB-JWT>` (SD-JWT+KB).
- KB-JWT (s.4.3):
  - header `typ`: "REQUIRED. MUST be kb+jwt"
  - header `alg`: "MUST NOT be "none""
  - payload `iat`, `aud`, `nonce`, `sd_hash`: all REQUIRED
  - `aud` "MUST be a single string"
  - `nonce` "MUST be a string"
- sd_hash (s.4.3.1): "The sd_hash value MUST be computed over the US-ASCII bytes of the encoded SD-JWT, i.e., the Issuer-signed JWT, a tilde character, and zero or more Disclosures selected for presentation to the Verifier, each followed by a tilde character". So the input is `<Issuer-signed JWT>~<Disclosure 1>~...~<Disclosure N>~`. The trailing tilde is included and the KB-JWT is not. The result is base64url, using the same hash as _sd_alg.
- Correction: the RFC calls the format "compact serialized format". It also defines a JWS JSON serialization.

## B. Token Status List, VERIFIED
- URLs:
  - https://www.ietf.org/archive/id/draft-ietf-oauth-status-list-22.txt
  - https://datatracker.ietf.org/doc/draft-ietf-oauth-status-list/ (+ /doc.json)
- Status: **draft-ietf-oauth-status-list-22, 15 December 2026**, title "Token Status List (TSL)". Intended status Proposed Standard. The datatracker IESG state is "RFC Ed Queue" (approved, not yet an RFC). Expires 18 June 2027.
- Referenced token:
  ```json
  "status": {"status_list": {"idx": 0, "uri": "https://example.com/statuslists/1"}}
  ```
- StatusList object:
  - `bits` is "REQUIRED... The allowed values for bits are 1, 2, 4, and 8."
  - `lst` "MUST be the base64url-encoded compressed byte array"
  - `aggregation_uri` is OPTIONAL.
- Compression (s.4.1 step 4): "The Status Issuer compresses the byte array using DEFLATE [RFC1951] with the ZLIB [RFC1950] data format. Implementations are RECOMMENDED to use the highest compression level available." This is zlib-wrapped (header 0x78), not raw DEFLATE and not gzip. In Node use `zlib.deflateSync` / `inflateSync`, not `inflateRawSync`.
- Bit order (s.4.1 step 3): "Each index identifies a contiguous block of bits in the byte array, with the blocks being packed into bytes from the least significant bit ("0") to the most significant bit ("7")." s.11.1: "bits are indexed (bit order) from least significant bit to most significant bit (also called "right to left") while bytes are indexed (byte order) in their natural incrementing byte order".
  - So index 0 is the LSB of byte 0.
  - Formula: `byte = floor(idx*bits/8)`, `shift = (idx*bits) % 8`, `value = (arr[byte] >> shift) & ((1<<bits)-1)`.
- Test vectors (from the spec):
  - bits=1: statuses [1,0,0,1,1,1,0,1, 1,1,0,0,0,1,0,1] give bytes [0xB9, 0xA3], compressed hex `78dadbb918000217015d`, and `"lst": "eNrbuRgAAhcBXQ"`.
  - bits=2: bytes [0xC9,0x44,0xF9] give `"lst": "eNo76fITAAPfAgc"`.
- Status values:
  - "0x00 - "VALID""
  - "0x01 - "INVALID" - ... revoked, annulled"
  - "0x02 - "SUSPENDED" - ... temporarily invalid"
  - 0x03 and 0x0C–0x0F are application-specific.
- Status List Token (JWT):
  - header `typ` "MUST be statuslist+jwt"
  - `sub` is REQUIRED and must equal the referenced token's `uri`
  - `iat` is REQUIRED
  - `exp` and `ttl` (seconds) are RECOMMENDED
  - `status_list` is REQUIRED
  - Media type `application/statuslist+jwt`.
- Contrast with W3C Bitstring Status List: it uses GZIP [RFC1952], "the first index... is located at the left-most bit" (MSB-first), and a minimum length of 131,072. The two schemes use opposite bit orders.

## C. SD-JWT VC, VERIFIED
- URLs:
  - https://www.ietf.org/archive/id/draft-ietf-oauth-sd-jwt-vc-28.txt
  - https://datatracker.ietf.org/doc/draft-ietf-oauth-sd-jwt-vc/
- Status: **draft-28, 30 November 2026**, "SD-JWT-based Verifiable Digital Credentials (SD-JWT VC)". IESG state "RFC Ed Queue". Updates RFC 7800.
- typ: "The typ value MUST use dc+sd-jwt". Media type `application/dc+sd-jwt`. The old `vc+sd-jwt` was used from July 2023 until November 2024; the transition note has been removed from the draft.
- vct: "REQUIRED. The type of the Verifiable Digital Credential, e.g., https://credentials.example.com/identity_credential". `vct#integrity` is optional.
- cnf: "OPTIONAL unless cryptographic Key Binding is to be supported, in which case it is REQUIRED... RECOMMENDED that this contains a JWK". The KB-JWT "MUST be secured by the key identified in this claim".
- `status` is OPTIONAL (TSL).

## D. W3C (curl of https://www.w3.org/TR/<short>/), VERIFIED

| Spec | Status | This version |
|---|---|---|
| DID Core v1.0 | **Recommendation 19 July 2022** | https://www.w3.org/TR/2022/REC-did-core-20220719/ |
| DID v1.1 | **Candidate Recommendation Draft 16 Dec 2026** (CR Snapshot 26 Feb 2026 per history) | https://www.w3.org/TR/2026/CRD-did-1.1-20261216/ |
| DID Resolution v1.0 | **CR Draft 30 Nov 2026** | https://www.w3.org/TR/2026/CRD-did-resolution-1.0-20261130/ |
| VC Data Model v2.0 | **Recommendation 15 May 2025** | https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/ |
| Bitstring Status List v1.0 | **Recommendation 15 May 2025** | https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/ |
| Controlled Identifiers v1.0 | **Recommendation 15 May 2025** | https://www.w3.org/TR/2025/REC-cid-1.0-20250515/ |
| VC Data Integrity 1.0 | **Recommendation 15 May 2025** | https://www.w3.org/TR/2025/REC-vc-data-integrity-20250515/ |
| VC-JOSE-COSE | **Recommendation** (TR page dated 13 Oct 2026; history page lists REC 15 May 2025, so the current one is a later REC revision) | https://www.w3.org/TR/2026/REC-vc-jose-cose-20261013/ |
| Data Integrity BBS Cryptosuites v1.0 | **CR Draft 16 Dec 2026** (not a REC) | https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/ |
| WebAuthn Level 3 | **Recommendation 25 August 2026** | https://www.w3.org/TR/2026/REC-webauthn-3-20260825/ |
| DID Extensions | Group Note 10 Nov 2026 | https://www.w3.org/TR/2026/NOTE-did-extensions-20261110/ |

DID Core quotes:
- "Decentralized identifiers (DIDs) are a new type of identifier that enables verifiable, decentralized digital identity."
- authentication: "used to specify how the DID subject is expected to be authenticated, for purposes such as logging into a website or engaging in any sort of challenge-response protocol."
- assertionMethod: "used to specify how the DID subject is expected to express claims, such as for the purposes of issuing a Verifiable Credential"
- keyAgreement: "used to specify how an entity can generate encryption material in order to transmit confidential information intended for the DID subject"
- capabilityInvocation: "...to invoke a cryptographic capability, such as the authorization to update the DID Document."
- capabilityDelegation: "...to delegate a cryptographic capability to another party, such as delegating the authority to access a specific HTTP API to a subordinate."
- No blockchain is required: "Such a system... is called a verifiable data registry. Examples include distributed ledgers, decentralized file systems, databases of any kind, peer-to-peer networks, and other forms of trusted data storage."

DID Resolution quote: "DID resolution is the process of obtaining a DID document for a given DID."

VC Data Model 2.0:
- The first @context item MUST be `https://www.w3.org/ns/credentials/v2`.
- The changelog says "issuanceDate / expirationDate to validFrom / validUntil". validFrom is "the date and time the credential becomes valid".
- issuer: "A role an entity can perform by asserting claims about one or more subjects, creating a verifiable credential from these claims, and transmitting the verifiable credential to a holder."
- holder: "A role an entity might perform by possessing one or more verifiable credentials and generating verifiable presentations from them."
- verifier: "A role an entity performs by receiving one or more verifiable credentials, optionally inside a verifiable presentation for processing."
- verification: "The evaluation of whether a verifiable credential or verifiable presentation is an authentic and current statement of the issuer or presenter".
- validation: "Validation is the process by which verifiers apply business rules to evaluate the propriety of a particular use of a verifiable credential."

## E. DID methods, VERIFIED
- **did:web**
  - URL: https://w3c-ccg.github.io/did-method-web/ (ReSpec specStatus "unofficial", a CCG work item, not a standard)
  - Resolution: "did:web:w3c-ccg.github.io -> https://w3c-ccg.github.io/.well-known/did.json"; with a path, "did:web:w3c-ccg.github.io:user:alice -> https://w3c-ccg.github.io/user/alice/did.json".
  - "If no path has been specified in the URL, append /.well-known. Append /did.json". The identifier "MUST NOT include IP addresses"; HTTPS is required.
- **did:key**
  - URL: https://w3c-ccg.github.io/did-key-spec/ (CG-DRAFT)
  - "this DID Method is purely generative, requiring no look ups in a registry. Since `did:key` values are not stored in any registry, they cannot be updated or deactivated."
- **did:ethr**
  - URL: https://raw.githubusercontent.com/decentralized-identity/ethr-did-resolver/master/doc/did-method-spec.md
  - "a pattern known as ERC1056... utilizes a smart contract for a lightweight identifier management system intended explicitly for off-chain usage." It also says "Such an identifier needs no registration."
  - ERC-1056 ("Ethereum Lightweight Identity") status is **Stagnant** (ethereum/ERCs repo front-matter).
- **did:ion**
  - GitHub API for decentralized-identity/ion: archived false, last push 2023-08-25. So it is not formally archived, but development has been dormant since 2023.
  - Microsoft FAQ (https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq): "Verified ID supported the DID:ION method in preview until December 2023." Verified ID now uses did:web.
  - Do not call ION "deprecated by DIF". Say "dormant; Microsoft dropped it".

## F. OpenID, VERIFIED
- OpenID4VP 1.0
  - URL: https://openid.net/specs/openid-4-verifiable-presentations-1_0.html
  - "Published: 9 July 2025 Status: Final"
  - nonce: "REQUIRED. A case-sensitive String representing a value to securely bind Verifiable Presentation(s) provided by the Wallet to the particular transaction. The Verifier MUST create a fresh, cryptographically random number..."
  - s.14.1.2: "The cryptographic proof of possession in a Verifiable Presentation MUST be bound by the Wallet to the intended audience (the Client Identifier of the Verifier) and the respective transaction (identified by the nonce parameter...). The Verifier MUST verify this binding."
  - DCQL = "Digital Credentials Query Language" (s.6). "Either a dcql_query or a scope parameter representing a DCQL Query MUST be present... but not both."
- OpenID4VCI 1.0
  - URL: https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html
  - "Published: 16 September 2025 Status: Final"

## G. Ethereum, VERIFIED
- EIP-4361 (https://eips.ethereum.org/EIPS/eip-4361; ERCs repo says status **Final**, created 2021-10-11)
  - REQUIRED fields: domain, address, uri, version ("MUST be 1"), chain-id, nonce, issued-at.
  - OPTIONAL fields: scheme, statement, expiration-time, not-before, request-id, resources.
  - Correction: expiration-time is OPTIONAL, not required.
  - nonce: "REQUIRED. A random string typically chosen by the relying party and used to prevent replay attacks, at least 8 alphanumeric characters." ABNF: `nonce = 8*( ALPHA / DIGIT )`.
  - "For Contract Accounts, The verification method specified in ERC-1271 SHOULD be used".
- ERC-1271 status is Final (magic value 0x1626ba7e).
- ERC-6492 "Signature Validation for Predeploy Contracts" is Final (created 2023-02-10): "This standard way extends ERC-1271" for counterfactual (not-yet-deployed) contracts.

## H. NIST SP 800-63-4, VERIFIED
- URLs:
  - https://csrc.nist.gov/pubs/sp/800/63/4/final, whose history says "07/31/25: SP 800-63-4 (Final)". Correction: the date is **31 July 2025**, not August.
  - https://pages.nist.gov/800-63-4/sp800-63.html
- Quotes:
  - "IAL: The robustness of the identity proofing process to determine the identity of an individual."
  - "AAL: The robustness of the authentication process itself and the binding between an authenticator and a specific individual's identifier."
  - Wallets: "a federated digital identity model in which the subscriber controls a device with software (i.e., a digital wallet)... that acts as the IdP." Also: "allows the RP to accept assertions from the subscriber-controlled wallet without needing a direct trust relationship with the wallet".

## I. ISO, PARTIAL
- iso.org returns 403 to automated fetches (UNVERIFIED by direct fetch).
- ISO/IEC 18013-5:2021: IEC webstore listing (https://webstore.iec.ch/publication/71432, via search) gives publication on 30 Sep 2021, Edition 1.
- ISO/IEC TS 18013-7: a Technical Specification, first edition 2024, second edition 2025 (ANSI preview PDFs "ISO+IEC+TS+18013-7-2024/2025", via search only). It covers online/remote presentation and adds a Digital Credentials API annex. Treat this as search-level evidence only.

## J. eIDAS 2.0, VERIFIED (Commission pages)
- https://ec.europa.eu/digital-building-blocks/sites/display/EUDIGITALIDENTITYWALLET/EU+Digital+Identity+Wallet+Home: "Each Member State will have to provide at least one wallet to its citizens, businesses, and residents." The page says this is due "by 2026". Regulation (EU) 2024/1183 "entered into force on 20 May 2024".
- https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation: "The framework mandates Member States to provide EU Digital Identity (eID) Wallets to citizens by the end of 2026". The same page also says rollout is "throughout 2027".
- The regulation text uses 24 months from the implementing acts. Law-firm sources (Garrigues, Baker McKenzie) give dates in Nov/Dec 2026. EUR-Lex was not fetched (202 empty response).
- Safe wording: "by the end of 2026, per the Commission".

## K. Trust registries
- TRQP, VERIFIED: https://trustoverip.github.io/tswg-trust-registry-protocol/approved/ gives "ToIP Trust Registry Query Protocol (TRQP) v2.0", status **ToIP Approved Deliverable**. The latest change-history entry is Public Review 02 (Dec 2025). The archival PDF is dated 2026-04-23 (search). Quote: "a lightweight, read-only protocol for making fast, efficient queries for authoritative data from trust registries".
- EBSI, VERIFIED: https://hub.ebsi.eu/api/trusted-issuers-registry/ says "The Issuers Registry is a generic decentralised registry that maintains information about trusted issuers". Per search snippets it is an Ethereum smart contract on the EBSI ledger, with JSON-RPC writes and REST reads.

## L. EDPB, VERIFIED
- https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf: **Version 2.0, adopted 07 July 2026** (v1.1 was 8 Apr 2025).
- Para 104: "It is technically demanding and often difficult to grant the request for rectification or for erasure made by a data subject when clear text, encrypted or hashed data is recorded on a blockchain. It is therefore not advisable to register personal data in those forms on a blockchain. Instead, personal data in those forms should be stored off-chain."
- Para 109 (Recommendation 2): "The EDPB recommends controllers to store any additional personal data off-chain".
