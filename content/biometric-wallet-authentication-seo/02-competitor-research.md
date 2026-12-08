# 02 — Competitor Research

**Researched:** 8 December 2026 with a web search tool (US results). No keyword or rank-tracking tool was available (the Ubersuggest connector needs authorization in claude.ai connector settings), so SERP make-up is from search results, not verified Google positions.

## Queries checked

| Query | What ranks | Intent |
|---|---|---|
| biometric wallet authentication passkey crypto wallet development | Chainlink explainer ("Understanding Passkey Wallets in Web3"), MetaMask support (passkey unlock via PRF extension; Secret Recovery Phrase remains the recovery), Coinbase CDP docs (passkeys as MFA for embedded wallets; host-bound), OKX Learn, Stellar developer blog, Cointelegraph (Infinex passkey login) | Informational / investigational |
| RIP-7212 / P256VERIFY supported networks | RIP-7212 spec, revm docs, Sei, Cosmos EVM and peaq docs, a HackMD compatibility note | Technical reference |
| Fusaka EIP-7951 secp256r1 precompile | Ethereum Foundation announcement, Alchemy and Consensys guides, ENS forum | Technical / news |
| Privy / Magic passkey docs | Provider docs | Vendor |

Development-shop "passkey wallet development" pages exist but rank below vendor docs and explainers for these queries.

## Pages scored (editorial rubric, file 10 §3)

| Page type | Typical strengths | Typical gaps | Score |
|---|---|---|---|
| Wallet-vendor support and docs (MetaMask, Coinbase CDP, Privy, Magic) | Accurate for their product; honest limits (PRF requirement; host binding) | Single-product; no chain table; no build or recovery design | 40–50 |
| Explainers (Chainlink, OKX Learn, Stellar) | Clear concept of passkey smart accounts | Pre-Fusaka or chain-agnostic; little on recovery, EIP-7702 limits or attestation | 35–45 |
| EIPs / RIPs / chain docs | Primary facts | Not buyer guides; scattered across many sites | 40–48 |
| Dev-shop service pages | Use-case lists, CTAs | "Biometrics secure your keys" without explaining what is signed; "most L2s"-type claims; no sources; no recovery plan | 20–30 |

**Typical competitor ≈ 38/100. Best competitor ≈ 50** (vendor docs, carried by publisher trust).

## Gaps no competitor covers on one page

1. Three patterns side by side (biometric-gated seed, passkey signer, passkey login to a provider) with chain fit and who can move funds.
2. Per-chain P-256 verification status, dated, including Ethereum's EIP-7951 (Fusaka, 3 Dec 2025) and its differences from RIP-7212.
3. The EIP-7702 limit: the original key keeps control.
4. What a WebAuthn signature actually covers, and why raw `(r, s)` samples fail.
5. Synced vs device-bound passkeys, BE/BS flags and attestation limits as wallet policy inputs.
6. Recovery designed against account takeover, not just device loss.
7. When biometric privacy law (BIPA etc.) applies and when it does not.

## Price quotes seen

None of the vendor or explainer pages publish build prices. This page uses only rows from the site's own cost guides, labelled as starting points.
