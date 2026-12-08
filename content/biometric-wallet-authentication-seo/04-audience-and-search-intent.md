# 04 — Audience and Search Intent

**Dominant intent:** investigational with a commercial tail. Searchers know passkeys and Face ID exist; they want to know whether a passkey can really be the wallet key on their chains, what happens when a phone is lost, which provider or stack to use, and what a build costs. The page answers "a biometric only releases a key; a passkey is a P-256 key; recovery is the real work" in the first screen, then sells the three patterns.

## Segments

| Segment | What they need from this page | Where answered |
|---|---|---|
| Product lead at a consumer wallet or fintech app | Seedless onboarding that survives lost phones | Pattern table; Recovery H2; FAQ 4 |
| Smart contract / wallet engineer | WebAuthn message format, libraries, precompile per chain, EIP-7702 limits | Passkeys H2; chain table; EIP-7702 H2; FAQ 2–3, 5 |
| Mobile engineer | Secure Enclave / StrongBox limits, biometric binding, re-enrollment | H3s under "What a Biometric Actually Does" |
| Security lead | Phishing resistance limits, attestation, account takeover, step-up | Synced vs device-bound H2; Phishing H2; Recovery H2 |
| Game, loyalty or consumer app adding a wallet | Embedded provider with passkey login; prompts that don't annoy | Embedded H2 (Magic, Privy); session keys bullet; FAQ 7 |
| Exchange / custodian | Passkeys for staff and customer login; not as sole treasury signer | Pattern table row 5; Not-the-right-fit list |
| Legal / compliance | BIPA applicability | Biometric privacy H2; FAQ 8 |

## Buyer concerns and the evidence used

| Concern | Evidence on the page |
|---|---|
| "Does the biometric leave the device?" | FIDO Alliance; Apple Platform Security |
| "Can the phone chip hold our key?" | Apple Secure Enclave doc (P-256 only); Android Keystore doc (StrongBox ECDSA P-256) |
| "Which chains verify passkeys?" | EIP-7951, RIP-7212, Ethereum Foundation, Optimism, Base, Arbitrum, Polygon sources |
| "Can we keep existing addresses?" | EIP-7702; ethereum.org Pectra page |
| "What if the phone or Apple ID is lost or stolen?" | Apple and Google passkey security pages; WebAuthn BE/BS flags |
| "Which libraries?" | OpenZeppelin Contracts 5.x cryptography API; Safe passkey docs |
| "Which providers?" | Privy and Magic docs; partner page |
| "Legal exposure?" | BIPA, RCW 19.375 |
| "Cost?" | Three published cost-guide rows, labelled |

## Content requirements

Definition in the first paragraph; "the biometric never leaves the device" and "recovery is the work" above the fold; every chain fact dated and sourced; no claim that biometrics make a wallet "unhackable"; no unsourced adoption figures; prices only from published cost guides; "not a biometric vendor or identity verification company"; wallet hub linked as parent.
