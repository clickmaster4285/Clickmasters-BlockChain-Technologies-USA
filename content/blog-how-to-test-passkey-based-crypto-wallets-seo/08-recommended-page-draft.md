# How to Test Passkey-Based Crypto Wallets: A Security Testing Checklist

A passkey wallet can pass every login test and still sign the wrong transaction. Most passkey testing guides stop at the WebAuthn ceremony: was the challenge fresh, did the origin match, was user verification performed. A crypto wallet needs one more question answered: did the signature the user approved commit to the exact operation that was executed?

This guide is a testing checklist for teams building or reviewing passkey-based wallets. It covers the WebAuthn ceremonies, transaction authorization, P-256 signature verification, smart-account validation (including ERC-4337 where that is the architecture in use), and the credential lifecycle. It is written for QA engineers, security reviewers and wallet developers. It assumes you know what a passkey is, and it does not replace a formal security review or a smart contract audit.

## What Makes Passkey Wallet Testing Different?

In a website login, a verified passkey assertion ends the job: the server creates a session. In a passkey wallet, the assertion is often the authorization for moving funds, and in a smart-account design it is checked by on-chain code rather than, or as well as, a server.

That changes the test plan in four ways.

- **The biometric is not the signature.** Face ID, a fingerprint or a device PIN is how the authenticator verifies the user locally. If verification succeeds, the authenticator uses a private key it controls to sign data. The cryptographic assertion, not the biometric, is what a server or contract can check. Your tests target the assertion and what it covers.
- **Two verifiers may be involved.** A wallet backend may verify the WebAuthn response, a smart account may verify it again on-chain, or only one of them may. Each verifier checks a different subset of fields, and a gap between them is a finding.
- **A valid assertion is not the same as a valid transaction authorization.** An assertion proves that the credential signed some challenge. It proves nothing about the transfer unless the challenge was derived from the transaction's contents.
- **The signature algorithm is usually P-256, not secp256k1.** Platform authenticators commonly create ES256 (P-256) credentials. Ethereum externally owned accounts use secp256k1. A passkey signer therefore needs a smart account or a chain that can verify P-256, and support differs by network.

Passkeys do not remove phishing, device compromise, malicious applications or weak recovery as risks. They make one class of attack, credential phishing on a look-alike domain, much harder when the ceremony is verified correctly. The rest still needs testing.

## Map the Passkey Wallet Authentication Flow

Before writing test cases, draw the flow for your specific wallet. Architectures differ, and a test plan written for one will miss steps in another. Record at least the following.

1. **Where the credential is created.** Web origin, native iOS app, native Android app, or an embedded wallet provider's domain. Each produces a different origin value.
2. **Which party issues challenges.** Your backend, a wallet provider's API, or the client itself deriving the challenge from a transaction hash.
3. **What the challenge is.** A random server nonce (for login), or a hash of the operation to be authorized (for transactions).
4. **Who verifies the WebAuthn response.** Backend only, smart contract only, or both.
5. **Which checks each verifier performs.** Write them down per verifier. This is where gaps hide.
6. **How the signature reaches the chain.** Directly in a transaction, inside an ERC-4337 UserOperation, through a relayer, or through an MPC or custodial service that uses the passkey only as a login factor.
7. **Which chains and verifier paths are in scope.** Native P-256 precompile, a Solidity verifier contract, or a non-EVM chain's own signature scheme.

A useful exercise is a table with one row per WebAuthn field (type, challenge, origin, topOrigin, crossOrigin, rpIdHash, flags, signCount, signature) and one column per verifier. Any empty cell needs a written reason.

On-chain verifiers often skip checks on purpose. OpenZeppelin's WebAuthn library (v5.6.0), for example, documents that it omits origin validation, RP ID hash validation, signature counter checks, extension output checks and attestation. It treats domain binding as the authenticator and platform's job. It does check the ceremony type, the challenge, the UP flag, optionally the UV flag, the backup flag consistency and the P-256 signature. That is a reasonable design, but it means your tests must confirm that the domain binding really happens where the design says it does.

## WebAuthn Registration and Authentication Test Cases

The W3C WebAuthn specification defines separate verification procedures for registration (creating a credential) and authentication (using one). They overlap but are not the same, so test each one separately. OWASP's testing guide entry for passkeys (WSTG-ATHN-12) and its Passkey Security Cheat Sheet are the best public references for the relying-party side.

The checks below are distinct. A test that proves one does not prove another.

### Challenge freshness, expiry and one-time use

- Issue two challenges and complete the ceremony with the first after the second is issued. Decide in advance whether that should succeed, and test that the result matches.
- Replay a captured, previously accepted response. It must be rejected because the challenge has been consumed.
- Complete a ceremony after the challenge's expiry time. It must fail.
- Confirm challenges come from a cryptographically secure random source, at least 16 bytes for random server challenges, as the WebAuthn security considerations require.

### Session and account binding

- Start a ceremony in session A and submit the response in session B. It must fail.
- Start registration for account A and try to attach the result to account B by changing a client-supplied account identifier. The server must take the account from its own ceremony state.
- Use a challenge issued for authentication in a registration ceremony, and the reverse. Each must fail.

### Ceremony type

- Registration responses must carry `type` `webauthn.create`. Authentication responses must carry `webauthn.get`. Submit each to the other endpoint and confirm rejection.

### Origin validation

- The origin must be an exact member of an allowlist that includes the scheme, host and port. A subdomain, a different port or an `http` origin must fail unless explicitly allowed.
- Native apps report different origins. An Android app reports an `android:apk-key-hash:` value derived from its signing certificate. Apple's native API reports an HTTPS origin based on the RP ID. Test every origin your wallet actually uses, and confirm that nothing else is accepted.
- Do not test origin handling only by editing the origin in a signed authentication response. The edit breaks the signature, so a rejection proves only that signature verification works. To test the origin check itself, use a virtual authenticator that holds the private key and signs a response with an unexpected origin, as the OWASP testing guide describes.

### RP ID hash

- The `rpIdHash` in the authenticator data must equal the SHA-256 hash of the RP ID the server expects. Use the same RP ID for registration and authentication.
- If the wallet deliberately shares credentials across related domains through the `/.well-known/webauthn` related origins mechanism, test that only the listed origins are accepted.

### Credential ownership

- Submit a valid assertion from a credential that belongs to a different account. It must fail.
- For username-less sign-in, the returned user handle and credential ID must resolve to the same account.
- Attempt to register a credential ID that already exists. The server must reject it, not reassign it to a new account. `excludeCredentials` helps the client avoid duplicates, but enforcement has to be on the server.

### User presence and user verification

User presence (UP, bit 0 of the authenticator data flags) means a person interacted with the authenticator, for example by touching it. User verification (UV, bit 2) means the authenticator verified who that person is, for example with a biometric or a PIN. They are different properties.

- If your policy requires UV for wallet access or transaction approval, request it in the options and check the returned UV flag on every verifier. Requesting UV without checking the flag is a common gap.
- Use a virtual authenticator configured to return UP without UV. A UV-required ceremony must fail.
- Responses with UP not set must fail for normal authentication and registration.

### Cross-origin and embedded frames

- If the wallet runs inside an iframe, the ceremony needs the `publickey-credentials-get` or `publickey-credentials-create` Permissions Policy. When the client data reports `crossOrigin` as true, the `topOrigin` value must be one you expect.
- If the wallet is not designed to be embedded, test that a cross-origin embedded ceremony is rejected.

### Signature counter

- If the stored counter and the returned counter are both zero, the counter check does not apply. Synced passkeys commonly report zero.
- If either value is non-zero and the new value is less than or equal to the stored one, the WebAuthn specification calls this a signal, not proof, that the credential may be cloned. Test that your system records the event and applies your documented risk policy rather than treating it as definitive.

## Test Transaction Authorization, Not Just Wallet Login

This is the section most passkey test plans miss. A passkey assertion signs the authenticator data and a hash of the client data, which contains the challenge. If the challenge is a random login nonce, the signature authorizes a login. If the challenge is derived from the transaction, the signature can authorize that transaction. The tests below check which one your wallet actually does.

### What the challenge must commit to

For a transaction approval, the challenge should be derived from a hash of everything that determines the operation's effect. Where your architecture uses them, that includes:

- the account (sender or smart account address)
- the chain ID
- the verifying contract (for example the ERC-4337 EntryPoint, or the account itself for EIP-712 messages)
- the nonce
- the call data, including recipient, amount, token and function
- gas and fee fields where a change would alter cost or who pays
- validity windows, if the account supports them

ERC-4337 is one example of this design. Its `userOpHash` covers every UserOperation field except the signature, plus the EntryPoint address and the chain ID. Other designs use EIP-712 typed data, or a custom hash. Whatever the format, the test question is the same: if any field that matters changes, does verification fail?

The following pseudocode is illustrative only. It shows the shape of the binding, not a production implementation.

```text
// Illustrative pseudocode, not production code
intent      = { account, chainId, verifyingContract, nonce, callData, fees, validUntil }
digest      = hash(encode(intent))            // e.g. EIP-712 or ERC-4337 userOpHash
challenge   = digest                          // passed to navigator.credentials.get()
assertion   = authenticator.sign(authData || sha256(clientDataJSON{challenge, ...}))

verifier:   recompute digest from the operation being executed
            require clientDataJSON.challenge == base64url(digest)
            require P-256 signature valid over authData || sha256(clientDataJSON)
```

### Tamper tests

Take a valid, signed operation, change one field, keep the original signature, and submit it. Each of these must fail.

- Change the recipient address.
- Change the amount, or the token contract.
- Change the chain ID, then submit on the other chain.
- Change the account address, or submit for a second account controlled by the same passkey.
- Change the nonce, or reuse a nonce that has already been consumed.
- Change the call data to a different function on the same contract.
- Change fee or paymaster fields, if your design treats them as part of the authorization.
- Submit after the validity window has closed.

### Cross-purpose and reuse tests

- **Login assertion as transaction approval.** Take an assertion produced for wallet sign-in and submit it as a transaction signature. It must fail. If the backend treats a fresh login as permission to sign, test what that permission is limited to.
- **One approval, two operations.** Submit the same assertion with two different operations, or twice with the same operation. Only one may succeed.
- **Off-chain message as transaction.** If the account supports ERC-1271 message signatures with the same passkey, confirm that a signature over a message cannot be replayed as a UserOperation or transaction signature, and that a message signature for one account does not validate on another account owned by the same credential.

### What the user is shown

A standard passkey prompt identifies the website or app and the account. It does not display the recipient, the amount or the network. The wallet's own interface has to show those, and that display must match what is hashed.

- Change the call data after the confirmation screen renders and before the hash is computed. The signed digest must match what was displayed, or the flow must abort.
- Test with decoded and undecodable call data. Undecodable contract calls should be clearly labelled as such, not shown as a simple transfer.
- Test that the network name and token symbol come from trusted configuration, not from data supplied by the dapp.

For wallet-wide signing tests beyond passkeys, such as seed handling, RPC trust and backend controls, see our [crypto wallet security testing checklist](/blogs/crypto-wallet-security-testing-checklist).

## P-256 Signature Verification and Smart-Account Tests

Passkey credentials typically use ES256: ECDSA over the P-256 curve (also called secp256r1) with SHA-256. Ethereum externally owned accounts use secp256k1. A passkey cannot sign directly as an Ethereum EOA, so passkey wallets on EVM chains usually use a smart account that verifies P-256 signatures in contract code.

### Verifier paths differ by chain

Verification support is not uniform.

- On Ethereum mainnet, EIP-7951 added a `P256VERIFY` precompile at address `0x100`, priced at 6,900 gas.
- Several Layer 2 networks implemented the earlier RIP-7212 precompile at the same address, priced at 3,450 gas. EIP-7951 states that it fixes two issues in RIP-7212: a missing point-at-infinity check and an incorrect, non-modular comparison of `r`.
- Some networks have no precompile, and contracts fall back to a Solidity P-256 verifier, which costs far more gas.
- Non-EVM chains handle P-256 in their own ways, or not at all.

Check each target chain's documentation and test on each one. A test suite that passes on one network does not prove behaviour on another.

### Signature and key tests

- **Public-key binding.** A valid signature from a different P-256 key must fail. The account must verify against the key registered for that signer, not a key supplied in the same transaction.
- **Malformed signatures.** Wrong-length input, `r` or `s` equal to zero, and `r` or `s` greater than or equal to the curve order must fail.
- **Invalid public keys.** A point not on the curve, and the encoding used for the point at infinity (64 zero bytes), must fail at registration and at verification.
- **Malleability.** NIST's P-256 signature standard does not require non-malleable signatures, and EIP-7951 leaves this to the application. If your account relies on signature uniqueness, for example by recording used signatures, it must normalise or reject high-`s` values. OpenZeppelin's `P256` library rejects `s` above half the curve order. Test both `s` and `n - s` and confirm only the intended one is accepted.
- **Failure handling.** EIP-7951 returns 32 bytes on success and empty output on failure, and it never reverts. An empty result can therefore mean either an invalid signature or a missing precompile. Test that your verifier treats empty output as failure, and test the fallback path with the precompile absent.
- **Flags on-chain.** If the contract parses authenticator data, test that it rejects responses with UP unset, and with UV unset when UV is required.
- **Ceremony type on-chain.** A response with `type` set to `webauthn.create` must not validate as a transaction signature.

Run these as negative tests in your contract test suite against both the precompile and the fallback verifier. Published test vectors, such as Wycheproof's ECDSA P-256 vectors, are a good source of edge cases. Never weaken or stub out signature verification to make a test pass. If a test needs a valid signature, generate one with a real P-256 key or a virtual authenticator.

### P-256 status in December 2026

In early December 2026, several bodies moved to accelerate migration away from classical public-key algorithms.

- NIST stated on 3 December 2026 that it is assessing current quantum-vulnerable standards and will release a revised, more aggressive deprecation timeline.
- Google announced that from 15 March 2027 Chrome plans to stop trusting certificate authority keys that use ECDSA P-256 in TLS certificate chains. That change concerns TLS certificate authorities, not WebAuthn credentials.
- The OWASP Passkey Security Cheat Sheet now treats P-256 as broken as its own project policy. It recommends recording each credential's algorithm and preferring other algorithms for new registrations where users have a tested alternative.

As of this writing, we have not found a primary source that reports a practical forgery of P-256 signatures. secp256k1 is also an elliptic-curve scheme, so it is not an alternative here. For a passkey wallet, the practical test is signer agility. Can the account add a signer that uses a different algorithm, rotate to it and remove the P-256 signer without moving funds? Record the algorithm of every registered credential. Test the rotation path on a testnet before you need it.

## ERC-4337 and UserOperation Security Tests

This section applies only if your wallet uses ERC-4337 account abstraction. Other designs exist, including EIP-7702 delegated accounts, account systems native to a chain, and embedded wallets where the passkey unlocks an MPC or custodial key. Adapt the principles rather than the specific calls.

ERC-4337 does not define the format of the `signature` field. The account implementation does. Your passkey signer's encoding, and the code that decodes it, are therefore part of what you test.

Test that `validateUserOp`:

- **Accepts only the trusted EntryPoint as caller.** Calls from any other address must fail.
- **Verifies the passkey signature against `userOpHash`.** The challenge inside `clientDataJSON` must equal the `userOpHash` passed in by the EntryPoint (or a hash the account derives from it), not a value taken from the signature payload.
- **Returns the failure code on signature mismatch.** The standard says the account SHOULD return `SIG_VALIDATION_FAILED` (1) rather than revert on signature mismatch, and must revert on other errors. Test both paths, because bundlers and gas estimation depend on this behaviour.
- **Packs validity windows correctly.** If the account uses `validAfter` or `validUntil`, test operations before, inside and after the window.
- **Does not store state it later trusts.** A validation step that writes the recovered signer to storage can be overwritten by another operation in the same bundle. Trail of Bits describes this pattern in its review of common ERC-4337 account mistakes.
- **Handles nonces with keys.** ERC-4337 nonces have a 192-bit key and a 64-bit sequence. Test reuse, out-of-order sequences and parallel keys.
- **Covers gas fields.** If an attacker can change gas limits or fees without invalidating the signature, they may be able to drain the account's deposit. Since `userOpHash` covers these fields, a custom hash that omits them is a finding.

Also remember that once validation succeeds, the account pays for the operation's gas even if execution then reverts. A failure in execution is not a substitute for a failure in validation.

If a paymaster sponsors operations, test that its own signature cannot be replayed in a different UserOperation, and that its data is covered by what the user signed where your design intends it to be.

For contract-level review, these tests feed into a [smart contract audit process](/process/smart-contract-audit-process). They do not replace one.

## Multi-Device and Credential Lifecycle Testing

Passkeys come in two broad kinds, and they behave differently.

- **Synced passkeys** are copied between a user's devices by a credential provider. They improve availability, but their security also depends on the provider account and its own recovery process. They usually set the backup eligibility (BE) flag, and the backup state (BS) flag once backed up.
- **Device-bound passkeys** stay on one authenticator, such as a hardware security key. Losing the device loses the credential.

BE and BS are inputs to risk policy. They do not prove which provider or device holds the key, and they are not user-verification results.

Test the lifecycle events:

- **Adding a signer.** Adding a passkey, on the server or on-chain, is a sensitive change. It must require recent verification by an existing signer, notify the user and be logged. Test that a stolen session alone cannot add an attacker's passkey.
- **Removing a signer.** Test that the last usable signer cannot be removed without a working alternative, and that a removed credential stops working immediately on every verifier.
- **Second device.** Register a passkey on a second device or security key, then sign with each. Confirm both map to the intended account and signer slot.
- **Backup flag consistency.** BS set while BE is not set is invalid. Confirm the response is rejected or flagged.
- **Fallback paths.** A failed passkey ceremony must not quietly fall back to a weaker method, such as an emailed link, that grants the same transaction authority. Attackers target whichever fallback remains.
- **Algorithm recorded per credential.** Confirm the wallet stores each credential's algorithm so you can find and rotate P-256 credentials later.

Recovery design is a subject of its own. If your wallet uses guardians, time locks or recovery keys, test them as a separate workstream. Our [social recovery wallet](/services/social-recovery-wallet) page covers that design, and wallets that add hardware keys as a second signer can draw on [hardware wallet integration](/services/hardware-wallet-integration) work.

## Passkey Wallet Security Test Matrix

| Area | Test scenario | Expected secure behaviour | Risk if it fails |
|---|---|---|---|
| Challenge | Replay a previously accepted response | Rejected; challenge already consumed | Captured response reused for access or approval |
| Challenge | Submit after expiry | Rejected | Stale responses remain usable |
| Session binding | Response from session A submitted in session B | Rejected | Ceremony hijacked across sessions |
| Ceremony type | Registration response sent to login endpoint, and the reverse | Rejected | Cross-ceremony confusion |
| Origin | Virtual authenticator signs with an unlisted origin | Rejected by the verifier that owns origin checks | Phishing-resistant binding lost |
| RP ID | Authenticator data for a different RP ID | Rejected | Credential used outside its scope |
| Credential ownership | Valid assertion from another account's credential | Rejected | Account takeover |
| UV policy | UP set, UV not set, UV required | Rejected | Approval without verifying the user |
| Transaction binding | Change recipient, amount, chain, account, nonce or call data after signing | Rejected | Signature authorises a different transfer |
| Cross-purpose | Login assertion submitted as a transaction signature | Rejected | Sign-in turns into spending authority |
| P-256 verifier | `r` or `s` zero, out of range, or off-curve public key | Rejected on precompile and fallback paths | Invalid signatures accepted |
| Malleability | Submit `s` and `n - s` versions of the same signature | Only the intended form accepted | Replay protection bypassed |
| Precompile | Verify on a chain without the precompile | Fallback verifier used, or clear failure | Silent failure or wrong result |
| ERC-4337 | `validateUserOp` called by a non-EntryPoint address | Rejected | Account logic invoked outside the protocol |
| ERC-4337 | Gas or fee fields changed after signing | Signature invalid | Deposit drained through fees |
| Lifecycle | Add a passkey using only a stolen session | Blocked without recent signer verification | Attacker adds a persistent signer |
| Lifecycle | Removed credential used to sign | Rejected everywhere | Revocation is ineffective |
| Counter | Non-zero counter does not increase | Logged and handled by policy | Missed clone signal, or false lockout |

## Common Testing Mistakes

- **Testing only the happy path.** Passkey flows are easy to demo. Most of the findings are in the negative cases.
- **Treating an edited signed field as an origin test.** For authentication, the signature covers the origin and RP ID hash, so editing them only tests the signature check.
- **Checking that UV was requested but not that it was returned.** The flag in the response is what matters.
- **Assuming the contract checks what the server checks.** On-chain WebAuthn libraries often skip origin and RP ID checks by design. Test that something else does them.
- **Signing a random challenge and sending the transaction separately.** If the challenge is not derived from the operation, the signature does not authorise the operation.
- **Testing on one chain.** Precompile support, gas cost and fallback behaviour differ by network.
- **Treating a counter anomaly as proof of cloning.** Synced passkeys often report zero, and out-of-order processing can produce false signals.
- **Bypassing verification in test builds.** Disabling signature checks or stubbing the verifier to return true hides exactly the bugs this checklist targets. Use virtual authenticators and real test keys instead.
- **Ignoring the fallback.** A strong passkey ceremony beside a weak recovery link is only as strong as the link.

## Pre-Launch Checklist

- Flow diagram shows who issues challenges and which verifier checks each WebAuthn field
- Registration and authentication verification tested separately against the WebAuthn procedures
- Challenges are random, at least 16 bytes for server-issued challenges, single-use and time-limited
- Ceremonies are bound to the session and account held server-side
- Exact origin allowlist tested for every web and native origin in use
- RP ID hash checked, and RP ID consistent across registration and authentication
- UV requested and the returned UV flag checked wherever policy requires it
- Transaction challenge derived from account, chain, verifying contract, nonce, call data and fee fields as applicable
- Tamper and cross-purpose tests pass on every verifier
- P-256 negative tests pass on the precompile and fallback paths, on every target chain
- Malleability policy decided and tested
- ERC-4337 tests (if applicable) cover EntryPoint caller, failure codes, validity windows, nonces and gas fields
- Adding and removing signers requires recent verification and notifies the user
- No fallback path grants transaction authority with a weaker factor
- Credential algorithm recorded, and a signer rotation path tested
- Automated tests use virtual authenticators, with manual tests on real devices for sync and cross-device flows
- Independent review of the contracts and the authentication backend scheduled before mainnet

Teams that need help planning the test strategy can start from our [blockchain QA and testing strategy](/services/blockchain-qa-testing-strategy) service.

## FAQ

### Is the biometric the signature in a passkey wallet?

No. The biometric, or a PIN, is how the authenticator verifies the user locally. When verification succeeds, the authenticator signs with a private key it controls. Servers and contracts verify that signature. The biometric data itself is not sent to them.

### What is the difference between UP and UV?

User presence (UP) means someone interacted with the authenticator. User verification (UV) means the authenticator confirmed who that person is, for example with a fingerprint, face scan or PIN. A wallet that needs UV has to request it and check the returned flag.

### Does a valid WebAuthn assertion mean a transaction is authorised?

Not on its own. It shows that the credential signed a particular challenge. It authorises a transaction only if that challenge was derived from the transaction's contents, such as account, chain, nonce and call data, and the verifier recomputes and checks that value.

### Do all Ethereum networks verify P-256 signatures the same way?

No. Ethereum mainnet uses the EIP-7951 precompile. Several Layer 2 networks use the earlier RIP-7212 precompile at the same address with a different gas cost. Others have no precompile and need a contract-based verifier. Test on each chain you support.

### Is a signature counter that does not increase proof of a cloned passkey?

No. A counter of zero on both sides is normal, especially for synced passkeys. A non-zero counter that does not increase is a signal to log and assess, not proof of cloning.

### Can we test passkey wallets in CI?

Yes, for most ceremony and transaction tests. Browser automation tools can drive virtual authenticators through the WebDriver extension defined in the WebAuthn specification, or through Chromium's DevTools protocol. Sync between devices, native OS prompts and cross-device sign-in still need manual testing on real devices.

### Is P-256 still safe for passkey wallets?

As of December 2026, OWASP treats P-256 as broken as a matter of its own policy, NIST is revising its deprecation timeline for quantum-vulnerable algorithms, and Chrome is removing trust in P-256 certificate authority keys from March 2027. We have not seen a published practical forgery. Record each credential's algorithm and make sure your account can rotate to another signer type.

## Build a Passkey Wallet You Can Test

Passkey wallets are easier to use than seed phrases, but only when each layer checks its part of the signature and the user approves the operation that actually runs. If you are planning a passkey wallet, or reviewing one before launch, we design and build [biometric wallet authentication](/services/biometric-wallet-authentication) with these tests in mind: WebAuthn ceremonies, P-256 smart account signers, chain-by-chain verifier choices and signer rotation. For a broader wallet build, see our [crypto wallet development](/services/crypto-wallet-development) services, and for key storage choices see [crypto wallet key management](/process/crypto-wallet-key-management).

Talk to us about [passkey-based crypto wallet integration](/services/biometric-wallet-authentication) and the test plan that goes with it.

## Sources

- W3C, [Web Authentication: An API for accessing Public Key Credentials, Level 3](https://www.w3.org/TR/webauthn-3/)
- OWASP Web Security Testing Guide, [Testing Passkeys and WebAuthn (WSTG-ATHN-12)](https://wstg.owasp.org/latest/08-Authentication/12-Passkeys_and_WebAuthn/)
- OWASP Cheat Sheet Series, [Passkey Security Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Passkey_Security_Cheat_Sheet.html)
- Ethereum Improvement Proposals, [ERC-4337: Account Abstraction Using Alt Mempool](https://eips.ethereum.org/EIPS/eip-4337)
- Ethereum Improvement Proposals, [EIP-7951: Precompile for secp256r1 Curve Support](https://eips.ethereum.org/EIPS/eip-7951)
- Rollup Improvement Proposals, [RIP-7212: Precompile for secp256r1 Curve Support](https://github.com/ethereum/RIPs/blob/master/RIPS/rip-7212.md)
- OpenZeppelin Contracts, [WebAuthn.sol](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/utils/cryptography/WebAuthn.sol) and [P256.sol](https://github.com/OpenZeppelin/openzeppelin-contracts/blob/master/contracts/utils/cryptography/P256.sol)
- Trail of Bits, [Six mistakes in ERC-4337 smart accounts](https://blog.trailofbits.com/2026/03/11/six-mistakes-in-erc-4337-smart-accounts/)
- NIST, [Statement on Implications of Recent Research on Cryptographic Security](https://www.nist.gov/pqc/nist-statement-implications-recent-research-cryptographic-security)
- Google, [Keeping HTTPS connections safe in Chrome](https://blog.google/security/keeping-https-connections-safe-in-chrome/)
- C2SP, [Project Wycheproof test vectors](https://github.com/C2SP/wycheproof)
