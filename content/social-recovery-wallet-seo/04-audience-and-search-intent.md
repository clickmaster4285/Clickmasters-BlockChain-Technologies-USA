# 04 — Audience and Search Intent

## Segments

| Segment | What they need | What the page gives them |
|---|---|---|
| Wallet product and engineering leads (consumer self-custody wallets) | A recovery model that replaces seed phrases without creating a back door | Model, threat table, guardian and delay guidance, architectures, sketch |
| Fintech and consumer apps adding a self-custody wallet | Recovery their support team can explain; low user effort | Guardian kinds incl. email guardians and services, alerts, support playbook row in Who Does What |
| Teams with existing EOA users | Whether EIP-7702 lets them add recovery without migration | EIP-7702 limit, FAQ 7 |
| Smart account teams on Safe or ERC-7579 | Which module, which delay, what is audited | Delay table, architectures table, audit notes |
| Security reviewers / CTOs | What recovery does not cover; delays on guardian changes; multi-chain | Protects-against table, Mistakes, ERC-4337 details |
| Teams with a stuck or unsafe recovery design | A review and fix | Takeover or rescue, Mistakes We Correct |

## Search intent

- **Primary query "social recovery wallet":** mixed informational/commercial. The SERP is dominated by definitions and product docs; a page that defines it in the first sentence and then moves to design decisions and a buyer path matches both halves.
- **"social recovery wallet development":** commercial; few strong pages, so the service angle has room.
- **Technical long tail** (ERC-4337 / ERC-7579 / Safe module / EIP-7702 recovery): served by tables and the H3, linked to primary specs.

## Not the audience

End users trying to recover a specific wallet (Coinbase, Ready/Argent, Safe). The page does not offer recovery help for third-party wallets; vendor help centres are cited only as examples.
