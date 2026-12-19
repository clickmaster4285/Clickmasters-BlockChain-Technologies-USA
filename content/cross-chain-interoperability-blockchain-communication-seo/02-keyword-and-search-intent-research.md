# 02 — Keyword and Search-Intent Research

**Date:** 17 December 2026

**Measured data:** none. No keyword tool was connected (Ubersuggest needs re-authorization in claude.ai connector settings), and no GSC export was provided for these terms. **No volumes, difficulty, traffic or rankings are stated.** Everything below is qualitative: it comes from search-result patterns observed while researching, the phrasing in official docs, and the site's existing content.

## Keyword set (from the brief) and assessment

| Keyword | Likely intent | Commercial relevance | Decision |
|---|---|---|---|
| cross-chain interoperability | Informational ("what is", "how does it work") | Medium | **Primary.** H1, intro, one H2, FAQ, conclusion. 10 uses in about 3,500 words |
| blockchain interoperability | Informational | Medium | Secondary; used in body and meta-related copy |
| cross-chain communication | Informational | Low–medium | Covered by "How Do Different Blockchains Communicate?" |
| cross-chain bridges | Informational / risk | Medium | Asset transfer + security sections; FAQ "Are cross-chain bridges safe?" |
| cross-chain messaging protocols | Informational / technical | Medium | Messaging vs bridging H2 + protocol table |
| blockchain interoperability solutions | Commercial investigation | High | Business approach section; better owned by a future service page |
| cross-chain smart contracts | Technical | High | Verification + business steps; smart contract service link |
| cross-chain dApp development | Commercial | High | Business approach step 6; DApp service link |
| interoperability between blockchains | Informational | Low | Variant in intro |
| secure cross-chain transactions | Informational / risk | Medium | Security H2 |

## Intent analysis

The primary keyword is mostly **informational**. Searchers want a definition, how it works, the types and the risks. The article is therefore an evergreen explainer with a business-planning section, not a sales page. Commercial terms ("solutions", "development") are better served by a dedicated service page, which the site doesn't have yet (see 01).

## Questions searchers ask (used for FAQ / H2s)

These come from the topic's question patterns and the gaps between official docs and competitor explainers:

- What is cross-chain interoperability in simple terms?
- Bridge vs cross-chain messaging: what's the difference?
- How do blockchains verify transactions from another chain?
- Lock-and-mint vs burn-and-mint
- Are cross-chain bridges safe?
- Is IBC more secure than bridges?
- What happens if a cross-chain message fails?
- What are wrapped tokens?
- Which cross-chain protocol should I use?
- How long do cross-chain transfers take?

## Semantic entities used

Finality, reorganization, light client, relayer, validator set, multisig, verifier network, DVN, guardian, VAA, attestation, Merkle/ZK proof, challenge period, lock-and-mint, burn-and-mint, wrapped token, liquidity provider, rate limit, replay protection, nonce, message ID, executor, manual execution, timeout, acknowledgement, token pool, IBC, XCM, HRMP, CCIP, CCT, LayerZero OFT, Axelar GMP/ITS, Wormhole NTT, CCTP.

## Strategy

1. Own "cross-chain interoperability" with an evergreen explainer at `/blogs/cross-chain-interoperability-explained`.
2. Retarget `/news/cross-chain-2025` to its real intent, a dated protocol comparison ("CCIP vs LayerZero vs Wormhole"), and link it to the new blog (see 05).
3. Leave "blockchain interoperability development / solutions" for a future service page, and link the blog to it once it exists.

## Validate after publishing

- Pull GSC queries for the new URL and for `/news/cross-chain-2025` after 4–8 weeks to confirm the split works.
- Pull volumes once Ubersuggest is authorized.
