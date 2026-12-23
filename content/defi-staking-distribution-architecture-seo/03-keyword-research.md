# 03 Keyword research

No volume tool or Search Console export was available. The evidence is autocomplete (Google US, YouTube, DuckDuckGo) and Google Trends (US, 5 years, relative values within each comparison), collected 23 December 2026. **No search volumes, difficulty or CPC figures are claimed.**

## Autocomplete

| Candidate | Google | YouTube | DDG |
|---|---|---|---|
| **staking smart contract** | Yes, plus "defi staking smart contract", "ethereum staking smart contract", "ethereum staking contract" | Yes | Yes (variants) |
| staking contract | Yes, plus "staking contract solidity", "solana" (also non-crypto: "contractor staking", construction) | "staking smart contract" | Mixed |
| defi staking platform development | Yes, plus "… company" | — | "staking platform development company" |
| masterchef contract | Yes, plus "masterchef smart contract" (the TV show dominates "masterchef") | — | Unrelated |
| synthetix staking rewards | Yes | — | Yes |
| merkle distributor | Yes, plus "uniswap merkle distributor" | — | Yes |
| merkle airdrop | Yes, plus "merkle airdrop claim" | — | — |
| how are staking rewards calculated | Yes, plus ETH and Solana variants (protocol staking intent) | — | Mostly tax and protocol staking |
| vote escrow | Yes, plus "vote escrowed tokens" | — | — |
| staking rewards distribution, staking rewards contract, staking contract development, reward per token, liquidity mining contract, token staking smart contract, erc20 staking contract | None | None | None or generic |

## Google Trends (relative)

- **Set 1:**
  - staking contract 10.2
  - masterchef contract 0.6
  - staking rewards distribution 0.2
  - staking smart contract 0.0
  - merkle airdrop 0.0
- **Set 2:**
  - liquidity mining 12.3
  - staking contract 5.3
  - vote escrow 0.2
  - staking platform development 0.0
  - reward per token 0.0

"Staking contract" carries non-crypto meanings, and "liquidity mining" is a broader topic (owned by DeFi and yield pages).

## Decision

- **Primary:** staking smart contract. It is unambiguous, has autocomplete on all three sources, and no page owns it. The URL slug stays `defi-staking-distribution-architecture`; changing indexed URLs is an owner decision.
- **Secondary:**
  - DeFi staking smart contract;
  - staking contract Solidity;
  - staking rewards contract;
  - how staking rewards are calculated (in a contract);
  - MasterChef contract;
  - Synthetix staking rewards;
  - Merkle distributor;
  - DeFi staking platform development.
- **Long-tail (FAQ):**
  - what is a staking smart contract;
  - how are staking rewards calculated in a smart contract;
  - MasterChef vs Synthetix StakingRewards;
  - is Merkle distribution cheaper;
  - why does my staking contract pay less than expected;
  - how much does a staking smart contract cost;
  - can you fix a deployed staking contract.
- **Not targeted:**
  - "DeFi development company" (/services/defi-development-company);
  - "veToken" and "vote escrow" economics (/services/vetoken-governance-economics);
  - vesting (/services/defi-vesting-attack-vectors);
  - liquid staking and validator staking (out of scope).
