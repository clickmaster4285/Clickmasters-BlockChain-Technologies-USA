# 06 Fact Check and Evidence

All sources were fetched and read on 16 December 2026; quotes are verbatim.

| Claim | Source | Verified text |
|---|---|---|
| Unmatched send/receive can mean $0 acquisition cost | Summ, Send, Receive, and Transfer | "capital gains calculations may assume a $0 acquisition cost, leading to incorrect tax reports" |
| Summ bridge grouping: 24-hour window, 5% tolerance | Summ, Bridging transactions | "They occur within a 24-hour window" … "up to 5% tolerance" |
| CoinTracker link types and examples | CoinTracker, How to link and unlink transactions | "Bridge : You bridged assets to yourself on another chain"; "USDC on Solana → USDC on Base) is linked as a Transfer"; "USDC on Solana → ETH on Base) is linked as a Linked Trade" |
| CoinTracking Swap vs Trade, adviser check | CoinTracking, wrapped / cross-chain / bridged | "Swap (non-taxable)… Trade (taxable)… Always check with your tax advisor" |
| USDC has an address per chain; USDC.e on X Layer not issued by Circle | Circle, USDC contract addresses | "X Layer also has a separate bridged USDC representation, labeled USDC.e , which is not issued or backed by Circle" |
| name, symbol, decimals OPTIONAL | EIP-20 | "OPTIONAL - … interfaces and other contracts MUST NOT expect these values to be present" |
| CCTP fee deducted from amount | Circle, CCTP overview | "Fee model Fee deducted from the transferred amount" |
| CCTP maxFee, feeExecuted, expirationBlock 24 h, re-sign | Circle, CCTP technical guide | "feeExecuted … Actual fee charged on the destination domain"; "An expiration block 24 hours in the future … If the burn expires, it must be re-signed." |
| CCTP nonce | Circle, CCTP technical guide | "A CCTP nonce is a unique identifier for a message that can only be used once on the destination domain… queried through the GET /v2/messages endpoint, using the transaction hash" |
| CCIP message ID | Chainlink, CCIP key concepts | "Message ID A unique identifier derived by hashing the encoded message." |
| CCIP UNTOUCHED / FAILURE, retry | Chainlink, CCIP manual execution | "UNTOUCHED : the message has not run… FAILURE : execution ran and reverted"; "A FAILURE message can be retried." |
| LayerZero retry without resending; GUID and origin in lzReceive | LayerZero, Debugging messages | "the message can be retried without having to resend it from the origin chain"; function signature with _origin (srcEid, sender, nonce) and _guid |
| Wormhole VAA tuple and reorg caveat | Wormhole, VAAs | "VAAs are uniquely indexed by the ( emitter_chain , emitter_address , sequence ) tuple"; "can only be considered unique if the chain does not undergo a reorg…" |
| Arbitrum retryables: one week, manual redemption, refund | Arbitrum, L1 to L2 messaging | "If auto-redemption fails (for example, due to insufficient gas…), the ticket remains in the retryable buffer for up to one week"; "escrowed callValue is refunded to the callValueRefundAddress" |
| OP Standard Bridge 1–3 min deposits, 7-day withdrawals, no fee-on-transfer/rebasing | Optimism, Standard Bridge | "usually completed within 1-3 minutes… completed in 7 days as a result of the withdrawal challenge period"; "does not support fee on transfer tokens or rebasing tokens because they can cause bridge accounting errors" |
| CAIP-19 example ID | CAIP-19 | "eip155:1/erc20:0x6b175474e89094c44da98b954eedeac495271d0f" |

## Code

code/match.ts.txt and code/run.ts.txt: type-checked with TypeScript 5.9.3 (strict) and run with Node 24 on six hand-built cases (confirmed, fee mismatch → review, probable, unmapped asset → review, source reverted → failed, amount out of range → review) plus two rescale checks (6→18 decimals exact; 18→6 with remainder → null). Illustrative only.

## Not claimed

- No tax treatment of bridges, wraps, migrations or fees; no IRS requirements beyond the service page.
- No volumes, rankings or client results.
- Worked amounts are hypothetical; the 6-decimal token is hypothetical.
- Koinly was not read (HTTP 403) and is not cited.
