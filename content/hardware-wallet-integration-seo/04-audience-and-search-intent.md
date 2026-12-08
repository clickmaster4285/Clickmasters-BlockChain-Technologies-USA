# 04 — Audience and Search Intent

| Segment | Situation | Question | Answered in |
|---|---|---|---|
| CTO / lead engineer of a wallet app | Adding or maintaining Ledger/Trezor support | Which SDK now, and what broke in 2026? | Change log, SDK table, FAQs on hw-app-eth and Trezor Connect 10 |
| Exchange or custody platform engineer | Withdrawal approvals, admin keys, treasury | Where do hardware wallets fit vs HSM/MPC? | Exchanges, custody and treasury table; FAQ hot wallet |
| dApp product lead | Users with hardware wallets can't read what they sign | Do we need device code? How do we avoid blind signing? | "When a dApp should not integrate devices directly", clear signing section |
| Security lead after Bybit | Signers use devices but approve unreadable payloads | What makes signing verifiable? | Clear vs blind signing, testing ("what-you-see checks") |
| Team with a failing integration | Ledger signing errors since September 2026, Trezor popup gone | Can someone fix it? | "Takeover or rescue", FAQ "fix our integration" |

**Intent:** mixed commercial and informational. Most searchers are technical and want current, specific facts (package names, versions, dates) before they consider hiring help, so the page leads with the definition and the 2025–2026 changes, then shows the engineering approach and the four ways to work.

**Answer first:** the opening paragraph defines hardware wallet integration, names the parts of the work and the devices "such as" we integrate.
