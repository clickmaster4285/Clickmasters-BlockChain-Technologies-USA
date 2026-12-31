<!--
PAGE METADATA (for implementation — not visible copy)
Source: research in 00-research-report.md (overlap, keywords, SERP, competitors); fact-check in 06-fact-check-and-evidence.md
Page type: blog post (architecture guide for security architects, identity product teams, Web3 founders and enterprise IT), category Guides
SEO title: How Decentralized Identity Works: DIDs and VCs (override: "How Decentralized Identity Works | ClickMasters")
Meta description: How decentralized identity works: DIDs and resolution, verifiable credentials, selective disclosure, revocation, wallet sign-in and what goes on-chain.
URL: /blogs/how-decentralized-identity-works
Breadcrumb: Home › Blog › How Decentralized Identity Works
Primary keyword: decentralized identity; secondary: how decentralized identity works, decentralized identity verification, verifiable credentials, decentralized identifiers (DIDs), blockchain-based digital identity, decentralized identity architecture, wallet-based authentication, sign in with Ethereum, selective disclosure, decentralized identity vs traditional identity
Supports: /services/biometric-wallet-authentication (keeps "biometric wallet authentication", passkeys), /services/crypto-wallet-development (keeps "crypto wallet development"), /services/blockchain-engineering (keeps "blockchain engineering services")
Not targeted (owned elsewhere): blockchain customer identity management / SSI implementation (/comparison/blockchain-customer-identity-management), crypto exchange KYC (/services/crypto-exchange-kyc-aml), education credentials (/industries/blockchain-development-education), passkey wallet testing (blog)
Example: "Calder Engineering" and "Ridgeway Power" are fictional; claims, policy and dates are illustrative. Code: content/blog-how-decentralized-identity-works-seo/code/ (9 node:test tests passing on Node 24.21, incl. RFC 9901 and Token Status List test vectors).
No legal conclusions. Author: ClickMasters Blockchain Team · Published 22 December 2026
-->

# How Decentralized Identity Works: DIDs, Verifiable Credentials and Wallet Authentication

**Decentralized identity lets an organisation issue a signed digital credential to a person or company. The holder keeps it in a wallet they control and shows only the parts a relying service needs, and that service can check it without calling the issuer's database. Four building blocks make this work:**

- **decentralized identifiers (DIDs)**, which point to public keys;
- **verifiable credentials**, signed claims from an issuer;
- **presentations**, which the holder signs for one specific verifier and request;
- **status lists**, which let issuers revoke credentials.

**A blockchain is one optional place to publish keys, status or trusted-issuer lists. It is never the place for personal data, and it does not establish who anyone is in the real world. That still depends on how carefully the issuer checked the person before signing.**

This guide is for security architects, identity product teams and Web3 founders who need to understand how the pieces fit before choosing standards, wallets or vendors. It follows one credential through its whole life:

- resolving the issuer's DID;
- issuance;
- selective disclosure;
- verification;
- the status check;
- the login session;
- expiry and revocation.

It includes tested example code and a worked enterprise example. Wallet engineering, passkeys and biometric unlock have their own pages: [crypto wallet development](/services/crypto-wallet-development) and [biometric wallet authentication](/services/biometric-wallet-authentication).

> - **Verification is not identity proofing.** A valid signature shows who issued a claim and that it was not altered, not that the claim is true.
> - **Most DIDs need no blockchain.** DID Core allows ledgers, web domains and other registries, and `did:web` and `did:key` use none.
> - **Revocation only works if verifiers check status**, and only if the status list is reachable when they do.
> - **Personal data stays off-chain** in every design: on a public ledger it can be neither hidden nor erased.

*Educational content, not legal advice. Identity, privacy and sector rules differ by jurisdiction. Standards versions are as of December 2026.*

## What Decentralized Identity Means, and What It Does Not

In a conventional system, an identity provider holds the account and the attributes, and every login or attribute check is a call to it. In a decentralized identity system, the issuer signs attributes once and hands them to the holder. Verifiers check the signature against the issuer's published key, so they can verify without contacting the issuer each time.

| | Centralized identity (accounts, federation) | Decentralized identity (credentials in wallets) |
|---|---|---|
| Who holds attributes | The identity provider's database | The holder's wallet, signed by issuers |
| Verification | Online call to the provider at login | Signature check against a published key, plus a status check |
| What the provider learns | Every service the user signs in to | Only what status checks reveal, depending on design |
| Revocation | Immediate: disable the account | Status list update, effective when verifiers next check it |
| Recovery | Password reset or help desk | Wallet key recovery plus re-issuance; harder to get right |
| Maturity and tooling | Decades of products and operations | Standards finalised 2022–2025; wallets and verifier support still uneven |

Neither model is better in all cases. Decentralized identity helps when many unrelated verifiers need to check claims from many issuers, when users should not be tracked across services, or when checks must work without the issuer online. For employees signing in to one company's systems, federation through an existing identity provider is usually simpler.

## Decentralized Identifiers (DIDs) and DID Documents

A DID is a URI such as `did:web:id.calder.example`. According to [W3C DID Core 1.0](https://www.w3.org/TR/2022/REC-did-core-20220719/) (Recommendation, July 2022), DIDs "enable verifiable, decentralized digital identity". Resolving a DID returns a **DID document**: a JSON document listing public keys and what each key may be used for.

| Verification relationship | Used for |
|---|---|
| `authentication` | Logging in and "any sort of challenge-response protocol" |
| `assertionMethod` | Signing claims, "such as for the purposes of issuing a Verifiable Credential" |
| `keyAgreement` | Encryption keys for confidential messages |
| `capabilityInvocation` | Updating the DID document itself |
| `capabilityDelegation` | Delegating authority to another party |

A verifier checking a credential must confirm that the signing key is listed under the issuer's `assertionMethod`, not merely that it appears somewhere in the document.

Unlike a username or email address, a DID is chosen and controlled by its subject's key, can be resolved by anyone without an account at the provider, and can rotate keys without changing the identifier. Unlike an email address, it also carries no contact channel, and losing control of the keys can mean losing the identifier.

### DID methods and resolution

The part after `did:` names the **method**, which defines how the document is created, resolved, updated and deactivated. DID Core lists possible registries as "distributed ledgers, decentralized file systems, databases of any kind, peer-to-peer networks, and other forms of trusted data storage". A blockchain is one option among several:

| Method | How it resolves | Strengths | Limits |
|---|---|---|---|
| [`did:web`](https://w3c-ccg.github.io/did-method-web/) | HTTPS fetch of `https://<domain>/.well-known/did.json` | Simple; ties the DID to a domain organisations already own and secure | Trust rests on DNS and web hosting; no built-in history of key changes |
| [`did:key`](https://w3c-ccg.github.io/did-key-spec/) | The document is derived from the key itself | No registry, works offline | "Cannot be updated or deactivated", so no key rotation |
| [`did:ethr`](https://raw.githubusercontent.com/decentralized-identity/ethr-did-resolver/master/doc/did-method-spec.md) | Ethereum address plus changes recorded in the ERC-1056 registry contract | Public, timestamped history of key changes and delegates | Gas for updates; public record of every change; the ERC-1056 proposal is marked Stagnant |
| `did:ion` | Bitcoin-anchored Sidetree network | Designed for scale without a token | Dormant: Microsoft's Verified ID [supported it only in preview until December 2023](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq) |

Resolution is a separate standard: [DID Resolution](https://www.w3.org/TR/2026/CRD-did-resolution-1.0-20261130/) and [DID 1.1](https://www.w3.org/TR/2026/CRD-did-1.1-20261216/) are W3C Candidate Recommendation Drafts as of December 2026. In practice, verifiers support a short allow-list of methods rather than "any DID". An issuer that may need to rotate keys should not use `did:key`. An issuer that wants a tamper-evident history of key changes, independent of its web host, may choose a ledger method.

## Issuers, Holders and Verifiers

[Verifiable Credentials Data Model 2.0](https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/) (W3C Recommendation, May 2025) defines three roles:

- **Issuers** assert claims and sign them.
- **Holders** keep credentials and present them.
- **Verifiers** check what is presented.

Version 2.0 replaced `issuanceDate` and `expirationDate` with `validFrom` and `validUntil`, and its context URL is `https://www.w3.org/ns/credentials/v2`. Examples that still use the 2018 v1 context are out of date.

The specification also separates two steps that many explanations merge:

- **Verification:** "the evaluation of whether a verifiable credential or verifiable presentation is an authentic and current statement of the issuer".
- **Validation:** applying the verifier's own "business rules", such as whether it trusts this issuer for this claim and whether the claim satisfies its policy.

A verifier can therefore receive a perfectly valid credential and still refuse it.

| | Verifiable credential | Database record |
|---|---|---|
| Integrity | Signed by the issuer; tampering is detectable by anyone with the issuer's key | Protected by the database's access controls |
| Portability | Holder can present it anywhere | Only via the database owner's API |
| Freshness | As of issuance; needs a status check for revocation | Live |
| Privacy | Holder can disclose a subset of claims (with suitable formats) | Owner decides what is shared |
| Correction | Re-issue and revoke the old credential | Update in place |

### Proof formats and protocols

The data model is carried in a few interoperable formats, and choosing one is an early design decision:

| Format | Signature | Selective disclosure | Typical use |
|---|---|---|---|
| VC with [Data Integrity](https://www.w3.org/TR/2025/REC-vc-data-integrity-20250515/) proofs | Embedded proof (for example EdDSA, ECDSA) | Via specific cryptosuites; [BBS](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/) is still a Candidate Recommendation Draft | Linked-data ecosystems, education credentials |
| VC secured with [JOSE/COSE](https://www.w3.org/TR/2026/REC-vc-jose-cose-20261013/) | JWT or COSE signature | With SD-JWT | Systems already built on JWTs |
| [SD-JWT VC](https://datatracker.ietf.org/doc/draft-ietf-oauth-sd-jwt-vc/) | JWT plus salted, hashed claims ([RFC 9901](https://www.rfc-editor.org/rfc/rfc9901.txt)) | Yes, claim by claim | EU Digital Identity Wallet, OpenID-based wallets |
| ISO mdoc (mobile driving licence, ISO/IEC 18013-5) | COSE | Yes, data element by element | Mobile driving licences and government IDs |

Issuance and presentation increasingly run over [OpenID for Verifiable Credential Issuance 1.0](https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html) (final, September 2025) and [OpenID for Verifiable Presentations 1.0](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html) (final, July 2025). These protocols let existing OAuth and OpenID infrastructure talk to wallets.

## The Credential Lifecycle: Issue, Present, Expire, Revoke

1. **Identity proofing.** The issuer checks the person or organisation against evidence: HR records, documents, a regulated KYC check. This step decides how much any later verifier can rely on the credential, and no cryptography improves it.
2. **Issuance.** The issuer signs the claims with a key listed under `assertionMethod`, together with validity dates, the credential type, a reference to a status list entry, and (for key-bound credentials) the holder's public key.
3. **Storage.** The wallet stores the credential, protected by the device: a PIN, or biometric unlock of a key in secure hardware.
4. **Presentation.** For each request, the wallet discloses only the claims asked for and signs a proof bound to that verifier and a fresh nonce.
5. **Verification and validation.** The verifier resolves the issuer key, checks signatures, dates, status and its trust list, then applies its policy.
6. **End of life.** The credential expires at `validUntil`, is suspended (reversible) or revoked (permanent) through the status list, or is replaced by re-issuance.

### Expiry and revocation in practice

Expiry needs no network call. Revocation does: the verifier fetches a status list published by the issuer and reads one bit (or a few) at the credential's index. Two standards exist:

- **W3C [Bitstring Status List 1.0](https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/)** (Recommendation, May 2025) uses a GZIP-compressed bitstring, with the first index at the left-most bit.
- **IETF [Token Status List](https://datatracker.ietf.org/doc/draft-ietf-oauth-status-list/)** (draft 22, approved and in the RFC Editor queue) uses ZLIB compression. Indexes run from the least significant bit, and statuses include VALID, INVALID and SUSPENDED.

The two use opposite bit orders, so code written for one will misread the other.

Design points that matter more than the format:

- **Privacy:** fetching a whole list hides which credential is being checked. A per-credential status URL tells the issuer every time the credential is used.
- **Availability:** if the list cannot be fetched, the verifier must choose between failing closed (refuse) and failing open (accept a possibly revoked credential). Decide per use case and cache lists within their time-to-live.
- **Latency:** revocation takes effect when verifiers next fetch the list, not instantly.
- **Issuer key rotation:** credentials signed with an old key stay verifiable only while that key remains resolvable as a valid historical key. Ledger-based DID methods keep that history by design; for `did:web`, the issuer has to manage it. For long-lived records such as degrees, see [stolen keys and digital diplomas](/blogs/blockchain-academic-credential-verification).

## Selective Disclosure, Data Minimisation and Correlation

Selective disclosure lets a holder prove some claims without revealing the rest. With SD-JWT ([RFC 9901](https://www.rfc-editor.org/rfc/rfc9901.txt), November 2025), the issuer signs only salted hashes of each claim. The holder sends the "disclosures" for the claims it chooses, and the verifier checks each one against the signed hashes. RFC 9901 recommends at least 128 bits of random salt per claim, so undisclosed values cannot be guessed from their hashes.

Selective disclosure does not remove every privacy risk:

- **Correlation.** The issuer's signature, the holder's key and the status list index are the same in every presentation of the same SD-JWT. Two verifiers comparing notes can link them. Mitigations include issuing batches of single-use credentials or using unlinkable signature schemes such as BBS, which is still a draft as a W3C cryptosuite.
- **Over-asking.** A verifier can still request more than it needs. Ask for derived claims ("over 18", "certification valid") rather than raw ones (birth date, licence number), and have wallets show users exactly what is requested and by whom.
- **Status checks**, covered above, can reveal usage to the issuer.

## Wallet-Based Authentication: Proving Key Control

Authentication proves that the person in the session controls a key. Identity verification proves facts about that person. NIST's [SP 800-63-4](https://csrc.nist.gov/pubs/sp/800/63/4/final) (final, July 2025) keeps them separate. Identity Assurance Level (IAL) measures "the robustness of the identity proofing process". Authenticator Assurance Level (AAL) measures "the robustness of the authentication process itself". The guideline now also describes subscriber-controlled wallets. A wallet signature on its own gives you an authenticated key, not a verified person.

Every secure wallet login is a challenge-response exchange:

1. **The server issues a nonce.** It is random, single-use and short-lived, stored server-side with its expiry and the intended domain.
2. **The wallet signs a message.** The message contains the nonce, the domain or audience, the time and, for blockchain accounts, the address and chain ID.
3. **The server verifies and consumes the nonce.** It checks the signature, the domain, the nonce (and deletes it), and the time. Then it creates an ordinary session: a secure, HTTP-only cookie or a short-lived token with refresh.

For Ethereum accounts, [EIP-4361 Sign-In with Ethereum](https://eips.ethereum.org/EIPS/eip-4361) standardises the message:

- **Required fields:** domain, address, URI, version, chain ID, nonce and issued-at.
- **Optional fields:** expiration time and others.
- **Nonce:** at least 8 alphanumeric characters.
- **Smart contract wallets:** the signature must be checked through ERC-1271 rather than by recovering a signer address.

For credential presentations, OpenID4VP requires the wallet's proof to be bound to "the intended audience" and "the respective transaction (identified by the nonce)", and requires the verifier to check that binding.

| | Password login | Wallet-based authentication |
|---|---|---|
| What the server stores | Password hash | Public key or address; nothing secret |
| Phishing | Passwords can be typed into fake sites | Domain binding helps, but users can still be tricked into signing on a look-alike site, so wallets must show and check the domain |
| Replay | Not applicable | Prevented only by single-use nonces and audience binding |
| Recovery | Reset by email | Depends on the wallet: seed phrase, social recovery, multi-device passkeys |
| Identity | Whatever the account was verified as | None, unless a credential is also presented |

Keys, rotation and recovery decide whether this works for ordinary users:

- **Rotating holder keys.** For key-bound credentials, rotation means re-issuing the credential to the new key.
- **Recovery** is a wallet design problem: backups, guardians or multiple devices. See our [social recovery wallet](/services/social-recovery-wallet) service.
- **Device protection.** Biometric unlock is an optional access control on the wallet: Face ID or a fingerprint unlocks a key held in the device's secure hardware. The biometric never leaves the device and is not the credential. Passkey-based signers and their recovery trade-offs are covered on our [biometric wallet authentication](/services/biometric-wallet-authentication#recovery-when-a-device-is-lost) page.

## What Goes On-Chain and What Stays Off-Chain

| Information | Where | Why |
|---|---|---|
| Credentials and their claims | Holder's wallet | Personal data; disclosed selectively, never published |
| Identity proofing evidence | Issuer's systems | Personal data under retention and erasure rules |
| Issuer DID documents and key rotations | Ledger (`did:ethr` and similar) or web domain (`did:web`) | Public keys are meant to be public; a ledger adds a timestamped history |
| Holder DIDs | Usually off-chain (`did:key`, or pairwise identifiers) | A public, reused holder identifier creates a tracking handle |
| Status lists | Issuer's web server; a hash may be anchored on a ledger | Bits reveal nothing on their own, but lists change often |
| Trusted-issuer registry | Ledger, signed list or registry service | Governance needs a record that no single member can quietly edit |
| Presentation and verification logs | Verifier's systems | Personal data; minimise and expire |

Publishing personal identity data on a public blockchain is generally inappropriate. The European Data Protection Board's [blockchain guidelines](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf) (version 2.0, July 2026) say it is "not advisable" to register personal data on a blockchain in clear, encrypted or hashed form, and that it "should be stored off-chain". Anything written to a public ledger is replicated to every node and cannot be erased. Even hashes of personal data can be personal data.

## Trust: Issuers, Registries and Things That Go Wrong

A signature tells the verifier *which* key signed. It does not tell the verifier whether to believe that issuer. That is the job of a **trust registry**: a list, maintained under agreed governance, of which issuers may issue which credential types. Examples include:

- the European Blockchain Services Infrastructure's [Trusted Issuers Registry](https://hub.ebsi.eu/api/trusted-issuers-registry/), a "decentralised registry that maintains information about trusted issuers";
- the Trust over IP [Trust Registry Query Protocol](https://trustoverip.github.io/tswg-trust-registry-protocol/approved/), "a lightweight, read-only protocol" for querying registries.

The EU's eIDAS 2.0 framework adds national trusted lists for wallet providers and issuers. The [Commission](https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation) states that every member state must offer at least one EU Digital Identity Wallet by the end of 2026.

| Threat | What it looks like | Controls |
|---|---|---|
| Malicious or careless issuer | Valid signatures on false claims | Trust registry with onboarding, audits and removal; validation rules per credential type |
| Compromised issuer key | Attacker issues credentials that verify | Keys in HSMs, rotation, revoking credentials issued in the compromise window, a registry entry that can be updated quickly |
| Compromised holder key or stolen device | Someone presents another person's credentials | Device unlock, key binding, wallet-side revocation, re-issuance to a new key |
| Credential theft without the key | A copied credential is replayed | Key binding: the presentation must be signed by the holder key (see the code below) |
| Replay of a presentation | A captured presentation is reused | Single-use nonces, audience binding, short freshness windows |
| Phishing verifier | A fake site requests credentials | Verifier authentication and registration, wallets showing who is asking and why |
| Status list outage | Verifiers cannot check revocation | Cached lists with expiry, a fail-open or fail-closed policy per use case, redundant hosting |
| Correlation | Verifiers link users across services | Pairwise identifiers, batch or unlinkable credentials, minimal requests |

## Example Code: Verifying a Selective-Disclosure Presentation

The module below implements the core of an SD-JWT VC flow with Node.js built-ins.

- **The issuer** signs salted claim digests, the holder's public key (`cnf`) and a status list reference.
- **The wallet** keeps two of five claims and signs a key-binding JWT over them, the verifier's audience and its nonce.
- **The verifier** checks:
  - the issuer against its trust list, and the issuer's signature;
  - expiry;
  - every disclosure against the signed digests;
  - the holder's key binding, audience, nonce and freshness;
  - replay;
  - the Token Status List bit.

```js
// Illustrative only: not production code, not audited. Node.js 20+, no dependencies.
// SD-JWT (RFC 9901) with an SD-JWT VC payload and a Token Status List check.
import { createHash, createPublicKey, randomBytes, sign, verify } from "node:crypto";
import { inflateSync } from "node:zlib";

const b64u = (buf) => Buffer.from(buf).toString("base64url");
const enc = (obj) => b64u(JSON.stringify(obj));
const dec = (s) => JSON.parse(Buffer.from(s, "base64url").toString("utf8"));
export const digest = (s) => b64u(createHash("sha256").update(s, "ascii").digest());
export const newNonce = () => randomBytes(16).toString("hex"); // single use, per request

function signJwt(header, payload, key) {
  const input = `${enc(header)}.${enc(payload)}`;
  return `${input}.${b64u(sign(null, Buffer.from(input), key))}`; // EdDSA (Ed25519)
}
function verifyJwt(token, key) {
  const [h, p, s] = token.split(".");
  if (!s || !verify(null, Buffer.from(`${h}.${p}`), key, Buffer.from(s, "base64url"))) return null;
  return { header: dec(h), payload: dec(p) };
}

// Issuer: each claim becomes a salted Disclosure; only its digest is signed.
export function issue({ iss, vct, claims, holderJwk, status, iat, exp }, issuerKey) {
  const disclosures = Object.entries(claims).map(([k, v]) => enc([b64u(randomBytes(16)), k, v]));
  const payload = { iss, vct, iat, exp, cnf: { jwk: holderJwk }, status,
                    _sd: disclosures.map(digest).sort(), _sd_alg: "sha-256" };
  return `${signJwt({ alg: "EdDSA", typ: "dc+sd-jwt" }, payload, issuerKey)}~${disclosures.join("~")}~`;
}

// Holder wallet: keep only the requested claims, then sign a Key Binding JWT
// over them, bound to this verifier (aud) and this request (nonce).
export function present(sdJwt, wanted, { aud, nonce, iat }, holderKey) {
  const [jwt, ...ds] = sdJwt.split("~").filter(Boolean);
  const shown = `${[jwt, ...ds.filter((d) => wanted.includes(dec(d)[1]))].join("~")}~`;
  return shown + signJwt({ alg: "EdDSA", typ: "kb+jwt" }, { iat, aud, nonce, sd_hash: digest(shown) }, holderKey);
}

// Token Status List: zlib-compressed bytes; index 0 is the least significant bit of byte 0.
export function statusAt({ bits, lst }, idx) {
  const bytes = inflateSync(Buffer.from(lst, "base64url"));
  return (bytes[Math.floor((idx * bits) / 8)] >> ((idx * bits) % 8)) & ((1 << bits) - 1);
}

const fail = (reason) => ({ ok: false, reason });

// Verifier: issuer trust, signatures, validity, disclosures, key binding, replay, status.
export function verifyPresentation(presentation, ctx) {
  const { trustedIssuers, statusLists, aud, nonce, now, usedNonces, maxAge = 300 } = ctx;
  const parts = presentation.split("~");
  const kbJwt = parts.pop();
  const [jwt, ...disclosures] = parts;
  const issuerKey = trustedIssuers.get(dec(jwt.split(".")[1]).iss); // resolved DID key, on the trust list
  if (!issuerKey) return fail("untrusted_issuer");
  const vc = verifyJwt(jwt, issuerKey);
  if (!vc || vc.header.typ !== "dc+sd-jwt") return fail("bad_issuer_signature");
  const p = vc.payload;
  if (now >= p.exp) return fail("expired");
  const claims = {};
  for (const d of disclosures) {
    if (!p._sd.includes(digest(d))) return fail("unknown_disclosure");
    const [, name, value] = dec(d);
    claims[name] = value;
  }
  const kb = verifyJwt(kbJwt ?? "", createPublicKey({ key: p.cnf.jwk, format: "jwk" }));
  if (!kb || kb.header.typ !== "kb+jwt") return fail("bad_holder_signature");
  if (kb.payload.aud !== aud || kb.payload.nonce !== nonce) return fail("wrong_audience_or_nonce");
  if (Math.abs(now - kb.payload.iat) > maxAge) return fail("stale_presentation");
  if (kb.payload.sd_hash !== digest(`${parts.join("~")}~`)) return fail("sd_hash_mismatch");
  if (usedNonces.has(nonce)) return fail("replayed");
  usedNonces.add(nonce);
  const list = statusLists.get(p.status.status_list.uri); // fetched and verified status list token
  if (!list) return fail("status_unavailable");
  const s = statusAt(list, p.status.status_list.idx);
  if (s === 1) return fail("revoked");
  if (s === 2) return fail("suspended");
  return { ok: true, issuer: p.iss, type: p.vct, claims };
}
```

We ran it against nine `node:test` cases on Node.js 24, and all passed:

- the digest test vector from RFC 9901;
- the 1-bit and 2-bit test vectors from the Token Status List draft;
- a valid presentation that reveals two claims and hides the birth date;
- a tampered disclosure;
- wrong audience, wrong nonce and stale presentations;
- a replay;
- revoked, suspended, expired and unreachable-status credentials;
- an untrusted issuer;
- a stolen credential presented without the holder's key.

A production verifier also has to:

- resolve the issuer's DID and confirm the key is an `assertionMethod`;
- fetch and verify the signed status list token and cache it within its time-to-live;
- enforce SD-JWT's rules on duplicate digests and reserved claim names;
- accept only the algorithms it allows.

Use a maintained library for these rather than this sketch.

## A Hypothetical Enterprise Example, Step by Step

*Hypothetical example. "Calder Engineering" and "Ridgeway Power" are fictional companies; the credential, claims and policy are illustrative assumptions.*

Calder supplies certified contractors for high-voltage site work. Ridgeway's contractor portal must confirm, before granting site access, that a contractor holds a current Calder certification. Ridgeway does not want to receive birth dates or home addresses, and does not want to call Calder's HR system for every check.

1. **Calder issues a credential.** After its usual HR and training checks (the identity proofing), Calder's HR system issues an SD-JWT VC of type "site contractor". Five claims are individually disclosable: name, birth date, certification, certification expiry and employee number. It carries a one-year validity, the contractor's wallet key and index 5 in Calder's status list. Calder's issuer DID is `did:web:id.calder.example`, so its keys are published on its own domain.
2. **The contractor stores it.** The credential lands in the contractor's wallet app, protected by device unlock.
3. **Ridgeway requests proof.** The portal sends an OpenID4VP request asking only for the certification and its expiry, with a fresh nonce and Ridgeway's client identifier.
4. **The wallet presents.** It shows the contractor who is asking and for what. After consent, it discloses the two claims and signs the key-binding JWT for Ridgeway's audience and nonce.
5. **Ridgeway verifies.** It resolves Calder's DID document and checks the key is an `assertionMethod`. It confirms Calder is on its trusted-issuer list for this credential type. Then it checks both signatures, the dates, the disclosures, the nonce and the status bit.
6. **Ridgeway applies its policy.** The certification type matches and its expiry is after the work order's end date, so the portal grants site access for that work order. The session is an ordinary portal session; the credential is not stored.
7. **The credential ends.** When the certification lapses, or Calder revokes it after the contractor leaves, the next presentation fails the expiry check or reads "invalid" from the status list. Ridgeway requires re-verification for each new work order, so access stops at that point.

**Where a blockchain could help.** Suppose Ridgeway's suppliers formed a consortium. Calder could then use a ledger-based DID method, and the consortium could keep its trusted-issuer registry on a permissioned ledger. Every member would then see the same, tamper-evident record of which issuers are approved and when keys changed. The wallet, the presentation protocol, Ridgeway's access policy, Calder's HR system and the session all remain conventional application infrastructure.

## Integrating Decentralized Identity With Enterprise Applications

Most applications should not parse credentials themselves. Common patterns:

- **A verifier service behind your identity provider.** The IdP (Entra ID, Okta, Keycloak and others) delegates a step to a verifier that runs OpenID4VP. It receives verified claims and issues a normal OIDC token, so applications keep using OIDC.
- **An issuer service fed by the system of record**, such as HR, a learning management system or a KYC provider. Credential issuance and revocation follow its events, such as hire, certification and termination.
- **Policy as configuration.** For each use case, define the accepted credential types, the trusted issuers, the required claims, freshness, and the fail-open or fail-closed rule for status checks.
- **Assurance mapping.** Record which proofing process each issuer used, so relying applications can map credentials to the assurance levels their risk assessments need.

Our [blockchain engineering](/services/blockchain-engineering) teams build the issuer and verifier services, DID and trust-registry infrastructure, and the integrations around them. Where the product includes its own wallet, that work sits under [crypto wallet development](/services/crypto-wallet-development).

## Recommendations

- Start from the verifier's question: which claims, from which issuers, at what assurance, and how fresh. Choose formats and protocols that your target wallets and verifiers already support.
- Use `did:web` for organisations unless you need ledger-backed key history or a consortium registry. Use `did:key` or pairwise identifiers for holders.
- Make every credential key-bound and every presentation nonce- and audience-bound.
- Publish status lists, cache them by time-to-live, and decide the outage policy in advance.
- Ask for derived claims, not raw personal data. Keep all personal data off-chain.
- Plan holder key recovery and re-issuance before launch, not after the first lost phone.
- Govern issuers through a trust registry with a removal process. A valid signature from an untrusted issuer is worth nothing.

## Frequently Asked Questions

### How does decentralized identity work?

An issuer signs claims about a person or organisation as a verifiable credential and gives it to the holder's wallet. When a service needs proof, the wallet presents only the requested claims, signed for that service and request. The service checks the issuer's public key (found by resolving the issuer's DID), the signatures, the credential's status and its own list of trusted issuers.

### Is decentralized identity stored on the blockchain?

Not the personal data. Credentials stay in the holder's wallet. A blockchain may hold public items such as issuer DID documents, key changes, status list anchors or trusted-issuer registries. Many DID methods, such as `did:web` and `did:key`, use no blockchain at all.

### What is the difference between a DID and a verifiable credential?

A DID is an identifier that resolves to public keys. A verifiable credential is a set of signed claims, issued by one party about another, which usually refers to both parties' DIDs. A DID says "this key belongs to this identifier"; a credential says "this issuer states these facts".

### Does a blockchain verify someone's identity?

No. A blockchain can show that a key signed something and that records have not changed. Whether a person is who they claim to be depends on the issuer's identity proofing before it signed the credential.

### How is a verifiable credential revoked?

The issuer flips the credential's entry in a status list it publishes, using W3C Bitstring Status List or IETF Token Status List. Verifiers fetch the list and check the entry. Revocation takes effect when verifiers next check, and only if they do.

### What is selective disclosure?

It is the ability to present some claims from a credential without revealing the others. SD-JWT does this by signing salted hashes of each claim. ISO mdoc and BBS-based credentials have equivalent mechanisms.

### Is wallet login the same as identity verification?

No. Wallet login, such as Sign-In with Ethereum, proves control of a key. Identity verification needs a credential from an issuer that checked the person. Many applications need both: a wallet login for the session and a credential presentation when a verified attribute is required.

### Is decentralized identity better than traditional identity management?

It depends on the use case. It suits many independent issuers and verifiers, privacy-sensitive checks and offline verification. Centralised or federated identity is simpler for a single organisation's workforce and has more mature tooling.

## Sources

- W3C, [DID Core 1.0](https://www.w3.org/TR/2022/REC-did-core-20220719/) (2022), [DID 1.1](https://www.w3.org/TR/2026/CRD-did-1.1-20261216/) and [DID Resolution](https://www.w3.org/TR/2026/CRD-did-resolution-1.0-20261130/) (Candidate Recommendation Drafts, 2026); [VC Data Model 2.0](https://www.w3.org/TR/2025/REC-vc-data-model-2.0-20250515/), [Data Integrity 1.0](https://www.w3.org/TR/2025/REC-vc-data-integrity-20250515/), [Bitstring Status List 1.0](https://www.w3.org/TR/2025/REC-vc-bitstring-status-list-20250515/) and [Controlled Identifiers 1.0](https://www.w3.org/TR/2025/REC-cid-1.0-20250515/) (2025); [VC-JOSE-COSE](https://www.w3.org/TR/2026/REC-vc-jose-cose-20261013/); [Data Integrity BBS](https://www.w3.org/TR/2026/CRD-vc-di-bbs-20261216/) (draft); [WebAuthn Level 3](https://www.w3.org/TR/2026/REC-webauthn-3-20260825/) (2026).
- W3C Credentials Community Group, [did:web](https://w3c-ccg.github.io/did-method-web/) and [did:key](https://w3c-ccg.github.io/did-key-spec/); DIF, [did:ethr method spec](https://raw.githubusercontent.com/decentralized-identity/ethr-did-resolver/master/doc/did-method-spec.md); Microsoft, [Verified ID FAQ](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq).
- IETF, [RFC 9901: Selective Disclosure for JWTs](https://www.rfc-editor.org/rfc/rfc9901.txt) (2025), [SD-JWT VC](https://datatracker.ietf.org/doc/draft-ietf-oauth-sd-jwt-vc/) and [Token Status List](https://datatracker.ietf.org/doc/draft-ietf-oauth-status-list/) (Internet-Drafts).
- OpenID Foundation, [OpenID4VCI 1.0](https://openid.net/specs/openid-4-verifiable-credential-issuance-1_0.html) and [OpenID4VP 1.0](https://openid.net/specs/openid-4-verifiable-presentations-1_0.html).
- [EIP-4361: Sign-In with Ethereum](https://eips.ethereum.org/EIPS/eip-4361).
- NIST, [SP 800-63-4 Digital Identity Guidelines](https://csrc.nist.gov/pubs/sp/800/63/4/final) (2025).
- European Commission, [European Digital Identity Regulation](https://digital-strategy.ec.europa.eu/en/policies/eudi-regulation); EBSI, [Trusted Issuers Registry](https://hub.ebsi.eu/api/trusted-issuers-registry/); Trust over IP, [Trust Registry Query Protocol](https://trustoverip.github.io/tswg-trust-registry-protocol/approved/).
- EDPB, [Guidelines 02/2025 on blockchain, version 2.0](https://www.edpb.europa.eu/system/files/2026-07/edpb_guidelines_202502_blockchain_v2_en.pdf).

## Related Guides and Services

- [Biometric wallet authentication](/services/biometric-wallet-authentication): passkeys, Face ID unlock and device-bound wallet keys
- [Crypto wallet development](/services/crypto-wallet-development): custodial and non-custodial wallets, key management and smart accounts
- [Blockchain engineering services](/services/blockchain-engineering): issuer, verifier, DID and registry infrastructure from design to production
- [Social recovery wallets](/services/social-recovery-wallet): guardian-based key recovery
- [Crypto exchange KYC integration](/services/crypto-exchange-kyc-aml): identity proofing at onboarding
- [How to test passkey-based crypto wallets](/blogs/how-to-test-passkey-based-crypto-wallets): test plans for wallet authentication

## Plan Your Identity Architecture

If you are deciding between federation, verifiable credentials and wallet sign-in, or need an issuer, verifier or trust registry designed and built, we can work through the architecture with you. We build the software; identity proofing policy, assurance levels and legal conclusions stay with you and your advisers.

**[Book a Free Strategy Call](/contact)**
