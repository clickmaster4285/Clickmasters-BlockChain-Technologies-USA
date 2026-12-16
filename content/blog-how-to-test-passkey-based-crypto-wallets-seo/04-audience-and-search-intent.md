# 04 — Audience and search intent

**Intent:** informational, procedural ("how to test"). Searchers want a checklist they can turn into test cases, not a definition of passkeys.

**Readers:**

- QA engineers and security testers asked to sign off a passkey wallet release.
- Wallet and smart-account developers writing negative tests.
- Product or engineering leads reviewing an outsourced passkey wallet before launch.

**What they already know:** what a passkey is, roughly how WebAuthn works, what a smart account is. The article does not re-explain these at length.

**What they need:**

- Which checks exist and which layer is responsible for each.
- Negative test cases that prove a check works, including how to test origin handling properly.
- How to test that the signature authorises the transaction, not only the login.
- Chain-specific P-256 verifier behaviour.
- A matrix and a checklist they can reuse.

**Commercial bridge:** readers who find gaps in their own design are the audience for the biometric wallet authentication service, the QA strategy service and contract audit work. The CTA is placed at the end only, after the practical content.
