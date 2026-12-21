# Fact check and evidence: Seedless Crypto Wallet Architecture

Checked 21 December 2026. Quotes matched against fetched source text.

## Claims and sources

| Claim in article | Source | Status |
|---|---|---|
| "The UV flag SHALL be set if and only if the authenticator performed user verification" | W3C WebAuthn Level 3 (Recommendation, 25 Aug 2026), §6.1 | Quoted verbatim |
| WebAuthn backup eligibility and backup state flags tell the wallet whether a credential is multi-device and backed up | Same, §6.1 (BE: "multi-device credential"; BS: "currently backed up") | Paraphrased |
| A key can be configured so that it "is only authorized to be used if the user has been authenticated" | Android Keystore docs | Quoted verbatim |
| Key material "never exposed outside of secure hardware" when bound to TEE or secure element | Same | Quoted verbatim |
| Passkeys "can be securely synced across a user's devices, or bound to a particular device" | FIDO Alliance passkeys page | Quoted verbatim |
| EIP-7951 is final and adds a precompile to "efficiently perform ECDSA signature verification over the secp256r1 elliptic curve" | eips.ethereum.org/EIPS/eip-7951 (status Final) | Quoted (abstract, lower-cased first word) |
| Keys "are going to change over time, and old keys would need to no longer be valid"; storage "does not magically propagate to other L2s"; light version "each wallet stores the verification key locally"; heavy version needs "a cross-chain proof showing the key currently in the keystore", "expensive per-tx, so requires much more engineering" | Vitalik Buterin, "Deeper dive on cross-L2 reading for wallets" (notes.ethereum.org) | Quoted verbatim |
| Keystore designs are proposals, not a deployed standard | Buterin notes; Safe and other write-ups describe them as proposals | Qualified statement |
| Undeployed accounts are created with the original signer setup | Consistent with the social recovery service page (ERC-4337 details section) | Cross-page consistency |
| Social recovery does not stop a thief with a working signer | Consistent with the social recovery page's protection matrix | Cross-page consistency |

## Deliberately not claimed

- No statistics on lost crypto, wallet adoption or passkey numbers (competitor figures were unsourced or vendor-sourced).
- No named wallet products, clients or results.
- No specific delay lengths or limit amounts; these are product decisions (the social recovery page lists published defaults with sources).
- No claim that any design is "unhackable" or that passkeys are absolutely phishing-proof.
- Apple: the Secure Enclave web docs did not render for fetch, so the Apple Platform Security guide PDF (help.apple.com, HTTP 200, checked 21 Dec 2026) was read instead. Verbatim, used in "What a biometric actually does": "Face ID data, including mathematical representations of a user's face, is encrypted and available only to the Secure Enclave. This data never leaves the device." No other Apple claim is made. The guide does not state a P-256-only or non-exportable-key rule in extractable text, so the article doesn't claim one.
- Base/Coinbase: the recovery-key docs URL now shows a migration page, and help.coinbase.com returns 403 to both fetcher and curl. No Coinbase-specific claim is made and nothing is cited.

## Consistency with other pages

- Biometric described as a local unlock, matching "What a Biometric Actually Does in a Wallet" on the biometric page.
- Guardians cannot move funds directly; delay and cancel; alerts from on-chain events: matches the social recovery page.
- Audits by independent firms: matches the wallet pages' wording.
