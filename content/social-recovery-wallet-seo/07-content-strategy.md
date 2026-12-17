# 07 — Content Strategy

## Positioning

The guardian-recovery satellite of the wallet cluster. Where competitors define social recovery and stop, this page answers the questions a wallet team has to settle before building it: what it does not protect against, which guardians and threshold, how long a delay, where the logic lives (custom, Safe, ERC-7579, EIP-7702), and what breaks across chains. It hands passkey depth to `/services/biometric-wallet-authentication` and the full wallet build to `/services/crypto-wallet-development`.

## Split from related pages

| Topic | Here | Elsewhere |
|---|---|---|
| Guardians, threshold, delay, cancel, guardian changes | Full | Biometric page: one list item |
| Passkeys as signers | How they change the recovery plan (one H2) | Biometric page (curves, chains, WebAuthn) |
| EIP-7702 | Recovery limit (H3) | Biometric page: passkey on an existing address |
| Custodial key management, HSM, MPC | Not covered | Process page, comparisons |
| Alerts | One paragraph + link | Push notifications page |
| Cost | Two quoted rows | Cost guides |

## Outline (as built)

1. H1 + answer paragraph + CTA (anchor to the threat table) + 3 proof bullets + key-points blockquote
2. How a Social Recovery Wallet Works (diagram)
3. What Social Recovery Protects Against, and What It Does Not (diagram)
4. Choosing Guardians and the Threshold
5. The Recovery Delay: How Long, and Who Can Cancel
6. Recovery Architectures: Custom Account, Safe, ERC-7579 or EIP-7702 (diagram) + H3 The EIP-7702 limit
7. A Guardian Recovery Account in Solidity (compiled sketch)
8. Passkeys, Recovery Keys and Other Signers
9. ERC-4337 Details That Affect Recovery
10. Mistakes We Correct
11. Who Does What
12. How We Build It (four ways + six steps)
13. Cost
14. Related
15. FAQ (10)
16. Plan Your Wallet Recovery (closing CTA)

## Tone and claims

Plain, dated, sourced. No client work implied; vendors named as examples with "no relationship". Not legal advice (inheritance, custody, consumer law go to counsel).
