# 06 — Fact check and evidence

Checked 16 December 2026. Vendor statements are attributed to the vendor in the article, never presented as universal.

| Claim in article | Source | How verified |
|---|---|---|
| Offline operation is not guaranteed by the existence of a scanning app | NU Web Group, event access control | Read by fetch agent; paraphrased |
| Offline mode should be designed into the data model from the start; usual approach is optimistic validation at the edge with backend conflict resolution | Softjourn (20 Aug 2026), "The Offline Problem" | Read (verbatim part of page) |
| Wallet passes open offline; app or browser codes sometimes need a connection; offline scans missing from live reports until sync; transfer cancels the original code and issues a new one | Tixr (21 Oct 2026) | Read |
| Offline mode can allow the same ticket to be redeemed twice with different scanners; pretixSCAN Proxy is an on-site server; it depends on a reliable local network; personal data on lost devices is a concern | pretix marketplace page | Read |
| Admissions on another device after the last sync are not visible and can allow duplicates | SimpleTix help | Read; the three-minute sync interval is in research notes only, not in the article |
| A later sync cannot undo entry already made | NU Web Group, scanning and validation | Read |
| SSI-based ticketing study: earlier blockchain proposals had privacy challenges and lacked reliable, efficient visitor identification; proposes SSI with revocation registries | Feulner, Sedlmeir, Schlatt, Urbach, *Electronic Markets* 32(3), 2022, doi:10.1007/s12525-022-00573-9 | Citation and abstract from NCBI E-utilities (PubMed page returned a cookie wall) |
| CAP trade-off: during a partition, choose availability or consistency | General distributed-systems knowledge (Brewer's conjecture; Gilbert and Lynch, 2002) | Not linked; stated generally |

## Hypothetical content

Ticket T-4471, gates 3 and 9 and all times are invented and labelled hypothetical. The "3,000-seat ground" and "large stadium" examples are illustrative. The article contains no statistics, no deployments and no client stories.

## Claims deliberately not made

- That blockchain guarantees one-time admission, or that offline scanners can always prevent duplicates.
- That rotating QR codes stop all fraud. The article says they reduce screenshot fraud and lists ways they can be defeated.
- That every scan should go on-chain. The article argues against it.
- Finality times or fees for any chain.
- That any vendor's behavior is universal.
