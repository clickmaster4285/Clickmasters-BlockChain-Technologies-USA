# 07 — Content Strategy

- **URL:** /blogs/ibc-relayer-troubleshooting (see 01 for the /howto vs /blogs decision)
- **H1:** IBC Relayer Troubleshooting: How to Diagnose Stuck Packets, Timeouts, and Client Errors on Cosmos Chains
- **SEO title:** IBC Relayer Troubleshooting: Stuck Packets | Clickmasters (57 characters). The brief's suggested "IBC Relayer Troubleshooting: Stuck Packets, Timeouts & Client Errors" is 68 characters before the site suffix, over the site's 60-character limit.
- **Meta description (150 characters, the brief's suggestion, within the 155-character limit):** Learn how to diagnose stuck IBC packets, relayer backlogs, timeouts, and expired clients on Cosmos chains with practical Hermes troubleshooting steps.
- **Category / author / date:** Guides · Clickmasters Blockchain Team · 16 December 2026
- **Length:** about 2,490 words of prose, plus 2 tables and 7 command blocks (brief: 2,000–2,600)

## Outline
1. Answer-first intro, scope (Hermes v1.13.x, IBC classic), key takeaways
2. How an IBC packet moves, and where it can stall (records table; image)
3. Check which IBC version you are running (v1 vs v2)
4. A triage order (image)
5. Steps 1–5: relayer health; client status (expired vs frozen table; image); connection and channel; pending packets; clearing
6. Timeouts and what happens to funds
7. Expired and frozen clients: governance recovery and trusting-period warning
8. Monitoring
9. What not to do
10. When to bring in an engineering review (service link 1)
11. FAQ (6)
12. Conclusion (service link 2), Sources, Related, CTA

## Brief accuracy rules: how each is met
1–3 Official docs only; syntax from USAGE blocks; version scope stated in intro and FAQ. 4 v1/v2 section explains the differences. 5 "Other relayers use different commands" (intro, FAQ). 6 Records table plus definitions. 7 "Relayers carry proofs; they do not create them". 8 Expired vs frozen table. 9 Trusting-period warning. 10 "Proof verification cannot be bypassed". 11 Restart FAQ and Step 5. 12 Placeholders only, no output. 13 FAQ on asset loss notes the remaining risks. 14 Protocol rules cite the spec; operational advice is phrased as advice ("alert on", "run two relayers"). 15 Inline links to the docs plus a Sources section.
