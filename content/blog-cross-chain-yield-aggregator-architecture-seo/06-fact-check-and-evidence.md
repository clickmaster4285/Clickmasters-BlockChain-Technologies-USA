# Fact Check and Evidence

| Claim in article | Source | Status |
|---|---|---|
| Yearn calls its cross-chain design "inherently asynchronous"; origin strategy on Ethereum + remote strategy; remote reports absolute value ("overwrite, don't accumulate"); origin checks transmitter, source domain, counterpart and finality; withdrawals "best-effort by design"; health check rejects implausible P&L, "e.g. 10%"; shutdown blocks outflows but keeps withdrawals open | https://blog.yearn.fi/bridging-the-yield-gap-how-yvusd-deploys-capital-across-chains (16 Apr 2026), read by fetch agent | Verified |
| OVault: "The vault itself lives on one 'hub' chain"; refunds on failed hub operations | https://docs.layerzero.network/v2/concepts/applications/ovault-standard and /v2/developers/evm/ovault/overview | Quote verified; refund behaviour from a summarized (truncated) page, so the article states it generally ("describes refunds when a hub operation fails") |
| CCIP Vault Adapters: "Keep vault logic, accounting, governance, and risk parameters on a home chain"; "failed message resolution" so funds "have a path back to the owner" | https://chain.link/blog/introducing-ccip-vault-adapters (8 Oct 2026) | Verified |
| CCIP token pool rate limits: "capacity buckets that refill over time", per remote chain, inbound and outbound | https://docs.chain.link/ccip/concepts/rate-limit-management/how-rate-limits-work | Verified (page loads, quote present) |
| ERC-4626 is Final; ERC-7540 is Final, adds Requests with Pending, Claimable, Claimed; motivation names "cross-chain lending protocols" | raw ethereum/ERCs erc-4626.md and erc-7540.md | Verified by reading the files |
| CCTP "natively transfers USDC across blockchains using burn-and-mint" | https://developers.circle.com/cctp | Verified |
| CCTP Standard waits for hard finality, Ethereum ~65 blocks / ~15-19 minutes; Fast Transfers "subject to a global allowance to mitigate reorganization risks" | https://developers.circle.com/cctp/concepts/finality-and-block-confirmations | Verified (minutes figure is in the page's table) |
| Arbitrum One withdrawals: about 6.4 days (challenge period) | https://docs.arbitrum.io/build-decentralized-apps/token-bridging/withdraw-tokens: "Withdrawals require 6.4 days to finalize due to the challenge period" | Verified |
| Coinchange, LI.FI and Hacken report proposes a two-part bridge assessment (information gathering, then scoring) | https://www.coinchange.io/research-reports/crosschain-interoperability-and-security-report; hacken.io summary | From summaries; full report text not read, so the article does not quote question counts |
| "strategic complexity in yield aggregation does not necessarily translate into higher returns but materially expands risk exposure" | arXiv 2605.23298 abstract (Kitzler, Zarinehbaf Asadi, Kremer, Haslhofer, May 2026) | Verified from abstract |
| Worked example figures (78.9%/72.0%/60.0% utilization, 6.37%/5.37%/3.81% net, −$337/+$566/−$4,596, 58-day break-even, best size ~$1.74M, zero edge ~$3.7M) | code/net-yield.mjs.txt (illustrative inputs, labelled as such in the article) | Computed |

Not used: vendor statistics from chainscorelabs.com, panaprium.com and markaicode.com (unsourced or contradictory). No yield guarantees; ClickMasters "does not promise returns". Audit wording follows the owner decision that audits are recommended and scoped separately.
