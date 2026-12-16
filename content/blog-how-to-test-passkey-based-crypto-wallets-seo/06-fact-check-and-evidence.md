# 06 — Fact check and evidence

Every technical statement was checked against a primary source on 16 December 2026. Source copies were read in full or in the relevant sections.

| Claim in article | Source (primary) | Status |
|---|---|---|
| Registration verifies `type` = `webauthn.create`; authentication `webauthn.get`; origin expected; rpIdHash = SHA-256 of RP ID; UP set; UV set when required | W3C WebAuthn Level 3 (Recommendation), §7.1 and §7.2 | Verified |
| UP = flags bit 0, UV = bit 2, BE = bit 3, BS = bit 4 | WebAuthn L3, authenticator data flags | Verified |
| BS set without BE is invalid | WebAuthn L3 §7.2 ("If the BE bit … is not set, verify that the BS bit is not set") | Verified |
| Counter: both zero → check not applicable; non-zero and ≤ stored is "a signal, but not proof" of cloning | WebAuthn L3 §7.2 | Verified (paraphrased, not quoted) |
| `topOrigin` must be validated when present; `crossOrigin` indicates cross-origin call | WebAuthn L3 §5.8.1, §13 | Verified |
| WebDriver extension for virtual authenticators | WebAuthn L3 §11 | Verified |
| Challenge ≥ 16 random bytes, single use, expire promptly; bind to ceremony type, session, account | OWASP Passkey Security Cheat Sheet | Verified |
| Android origin `android:apk-key-hash:…`; Apple native API reports HTTPS origin from RP ID | OWASP Passkey Security Cheat Sheet | Verified |
| Editing signed fields in an authentication response only tests the signature; use a virtual authenticator to test origin checks | OWASP WSTG-ATHN-12 | Verified (paraphrased) |
| Related origins via `/.well-known/webauthn`; Permissions Policy for iframes | OWASP WSTG-ATHN-12 | Verified |
| No silent fallback to weaker method; server must enforce credential-ID uniqueness beyond `excludeCredentials` | OWASP Passkey Security Cheat Sheet | Verified |
| OpenZeppelin WebAuthn (v5.6.0) omits origin, rpIdHash, counter, extensions, attestation; checks type, challenge, UP, optional UV, BE/BS, P-256 signature | OZ source `utils/cryptography/WebAuthn.sol` header and `verify()` | Verified in source |
| OZ `P256` rejects `s` > N/2; checks r, s in range and public key validity | OZ source `P256.sol` (`_isProperSignature`, `isValidPublicKey`) | Verified in source |
| EIP-7951: `P256VERIFY` at 0x100, 6,900 gas, 160-byte input, 32 bytes on success, empty on failure, never reverts; r, s in (0, n); point at infinity = 64 zero bytes; fixes RIP-7212 point-at-infinity and modular comparison; malleability left to applications (FIPS 186-5 does not require non-malleability) | EIP-7951 (Final) | Verified |
| RIP-7212 at 0x100, 3,450 gas | RIP-7212 (Final) | Verified |
| ERC-4337: `signature` usage defined by account; `userOpHash` covers userOp except signature, plus EntryPoint and chainId; account MUST check caller is trusted EntryPoint; SHOULD return SIG_VALIDATION_FAILED (1) on mismatch, revert on other errors; validAfter / validUntil; 192-bit nonce key | ERC-4337 | Verified |
| State written in validation can be overwritten; gas fields must be signed; account pays once validation passes even if execution reverts | Trail of Bits, "Six mistakes in ERC-4337 smart accounts" (11 Mar 2026) | Verified via page review |
| NIST 3 Dec 2026 statement: assessing quantum-vulnerable standards, revised more aggressive deprecation timeline | nist.gov statement page (read) | Verified. It does not name P-256 — article does not claim it does |
| Chrome plans to stop trusting P-256 CA keys in TLS chains from 15 Mar 2027 | Google blog post 3 Dec 2026; Chrome Root Program CCADB message 4 Dec 2026 ("Subscriber keys are not affected at this time") | Verified. Article states it concerns TLS CAs, not WebAuthn |
| OWASP treats P-256 as broken as project policy; recommends recording algorithm and preferring other algorithms | OWASP Passkey Security Cheat Sheet ("This series treats P-256 as broken… The dates below are project policy.") | Verified |
| No primary source reports a practical P-256 forgery | NIST, Google and OWASP pages read; none reports one | Stated as "we have not found", not as fact about the world |
| Wycheproof has ECDSA P-256 vectors | github.com/C2SP/wycheproof `testvectors_v1` (29 P-256/secp256r1 files listed) | Verified |

## Not used

- NSA advisory PP-26-4956 (2 Dec 2026): cited by OWASP, but every nsa.gov / media.defense.gov URL returned HTTP 403 to our fetcher. Not cited in the article.
- Secondary claims about an AI lab "finding a path" to break a public-key family (postquantum.com and others): unverified; not used.
- Cantina ERC-4337 post: 404; not used.
- No CVEs, incident figures, statistics or quotes are in the article.

## Code

The only code block is labelled "Illustrative pseudocode, not production code". No runnable code is presented as verified.
