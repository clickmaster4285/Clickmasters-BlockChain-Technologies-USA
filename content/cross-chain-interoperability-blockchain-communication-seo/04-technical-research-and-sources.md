# 04 — Technical Research and Sources

**Date:** 17 December 2026. Pages were fetched with curl and stripped to text, and the claims were matched against that text. All URLs returned 200 on this date.

## Verified findings

| # | Finding (as used in 06) | Source (publisher) | URL | Status |
|---|---|---|---|---|
| 1 | Ethereum: 12-second slots, 32-slot epochs; finalization via a supermajority link between checkpoints (≈2 epochs ≈ 12.8 min, derived) | ethereum.org | https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/ | Matched; minutes derived |
| 2 | Optimistic rollup challenge period about 7 days on major rollups; each rollup sets its own | ethereum.org | https://ethereum.org/en/developers/docs/scaling/optimistic-rollups/ | Matched |
| 3 | Bridge types (lock-and-mint, burn-and-mint, atomic swaps); trusted bridges use external verifiers; smart contract risk | ethereum.org | https://ethereum.org/en/developers/docs/bridges/ | Matched |
| 4 | IBC: LF Decentralized Trust project; peer-to-peer; no in-protocol fees; attestation light client; Besu QBFT/IBFT light client; IBC-Solidity for EVM | IBC docs | https://ibc.cosmos.network/ibc/01-introduction/01-what-is-ibc | Matched (nav and intro text) |
| 5 | IBC joined LF Decentralized Trust in November 2026; light-client specs ICS-6/7/8/10 | cosmos/ibc README (GitHub) | https://github.com/cosmos/ibc | Matched |
| 6 | Relayers: "assume Byzantine relayers"; "Relaying should be permissionless, all requisite verification should be performed on-chain" | ICS-018 spec | https://github.com/cosmos/ibc/blob/main/spec/relayer/ics-018-relayer-algorithms/README.md | Matched verbatim |
| 7 | XCM "is not a protocol but a standardized messaging format"; HRMP channels | Polkadot docs | https://docs.polkadot.com/develop/interoperability/intro-to-xcm/ | Matched |
| 8 | Parachains: shared security through NPoS | Polkadot docs | https://docs.polkadot.com/polkadot-protocol/architecture/polkadot-chain/overview/ | Matched |
| 9 | CCIP 2.0: Router/OnRamp/OffRamp; CCVs attest; default Committee Verifier with 16 independent node operators; additional CCVs; executor pays gas, execution permissionless; waits for full source finality by default; FTF opt-in; token pools lock/burn → release/mint; RMN "curse" halts lanes | Chainlink | https://docs.chain.link/ccip/concepts/architecture/overview | Matched |
| 10 | CCIP manual execution; token pool rate limits; programmable token transfers (nav) | Chainlink | https://docs.chain.link/ccip/concepts/manual-execution ; /ccip/concepts/cross-chain-token/overview | Matched (page structure) |
| 11 | LayerZero: immutable, permissionless Endpoint per chain; channel = sender OApp + endpoint IDs + receiver | LayerZero | https://docs.layerzero.network/v2/concepts/protocol/protocol-overview | Matched |
| 12 | LayerZero DVNs: per-app X-of-Y-of-N; all required DVNs + optional threshold must verify the payloadHash | LayerZero | https://docs.layerzero.network/v2/concepts/modular-security/security-stack-dvns | Matched |
| 13 | OFT: debit on source, credit on destination via LayerZero messaging | LayerZero | https://docs.layerzero.network/v2/concepts/applications/oft-standard | Matched |
| 14 | Axelar: its own PoS chain (Cosmos SDK); validators verify "consensus chains"; Amplifier verifiers for Amplifier chains; GMP and ITS | Axelar | https://docs.axelar.dev/learn/ | Matched |
| 15 | Wormhole: 19 guardians; 13-of-19 quorum; some chains use delegated subsets | Wormhole | https://wormhole.com/docs/protocol/infrastructure/guardians/ | Matched |
| 16 | NTT: hub-and-spoke (lock on hub) and burn-and-mint modes; rate limits; global accountant | Wormhole | https://wormhole.com/docs/products/token-transfers/native-token-transfers/overview/ | Matched |
| 17 | CCTP: native USDC burn-and-mint; Fast vs Standard transfer; programmable hooks; extends to EURC/registered assets | Circle | https://developers.circle.com/cctp | Matched |
| 18 | 2022: $3.1B stolen from DeFi; 64% from cross-chain bridges; bridge contracts as centralized repositories of funds | Chainalysis | https://www.chainalysis.com/blog/2022-biggest-year-ever-for-crypto-hacking/ | Matched |
| 19 | Ronin: attackers gained five of nine validator private keys and approved two withdrawals | Chainalysis | https://www.chainalysis.com/blog/axie-infinity-ronin-bridge-dprk-hack-seizure/ | Matched |
| 20 | Nomad: upgrade initialized trusted roots to 0x00, which also matched untrusted roots | Google Cloud (Mandiant), quoting Halborn | https://cloud.google.com/blog/topics/threat-intelligence/dissecting-nomad-bridge-hack | Matched |

## Sources consulted but not cited

| Source | Why not cited |
|---|---|
| Across docs (https://docs.across.to/) | The page is an API landing page with marketing figures; it doesn't explain the verification mechanism. Liquidity-based transfers are described generically, without naming Across |
| Ronin post-mortem (roninchain.com) | Returns 404 now; Chainalysis used instead |
| Coinbase Nomad analysis | Returns 403 to automated requests; Mandiant used instead |

## Not verified, so not used

- LayerZero "highest message volume", the April 2026 KelpDAO exploit figure, and the claim that Jump Crypto covered Wormhole's loss. All appear in the site's news page; none were verified here.
- Any statement that one protocol is the "most secure".

## Architecture distinctions applied in the article

- Messaging ≠ bridging. A bridge is an application of messaging.
- Four verification families. Hybrids are common, and security in configurable protocols is per deployment.
- Three asset mechanisms. Not every bridge locks.
- XCM is a format; delivery and security come from Polkadot's architecture.
- IBC relayers carry packets but cannot forge them. Verification happens on-chain through light clients.
