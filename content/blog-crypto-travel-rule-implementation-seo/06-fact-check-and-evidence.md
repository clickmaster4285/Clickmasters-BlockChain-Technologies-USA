# 06 — Fact check

Every regulatory statement in the article, with its source. Checked 16 December 2026. The article says it is not legal advice, keeps the FATF standard, national law, supervisory guidance, industry protocols and exchange policy separate, and gives no single global threshold.

## United States

| Claim | Source | How it was read |
|---|---|---|
| Recordkeeping and Travel Rule apply to transmittals of funds of $3,000 or more; fields include transmittor name, account number, address, amount, execution date, recipient's financial institution, and recipient details "as many … as are received" | 31 CFR 1010.410(e)–(f) | govinfo CFR XML (most recent) |
| Five-year record retention | 31 CFR 1010.430(d) | govinfo CFR XML |
| CVC transmittals by money transmitters can fall under the Funds Travel Rule; information must be passed before or at the time of the transmittal; value and information need not travel on the same system | FinCEN FIN-2019-G001 (9 May 2019) | PDF text via pdftotext |
| 9 November 2026: FinCEN and the Federal Reserve Board withdrew the October 2020 NPRM (85 FR 68005) that would have cut the cross-border threshold to $250 and clarified "money" to include CVC/LTDA; any future change would need new notice and comment | Federal Register 2026-22809 | Federal Register API plus raw text |
| 6 October 2026: FinCEN withdrew the December 2020 NPRM on transactions involving unhosted wallets (85 FR 83840) | Federal Register 2026-20430 | Federal Register API |

## European Union

| Claim | Source |
|---|---|
| Regulation (EU) 2023/1113 applies from 30 December 2024; no minimum threshold for crypto-asset transfers between CASPs | Reg. 2023/1113 Art. 40, recital 30 (read via EUR-Lex text in research; EUR-Lex returns a bot challenge to curl) |
| Originator fields (name, DLT address, account number where used, address/official ID number/customer ID or date and place of birth, LEI) and beneficiary fields (name, DLT address, account number, LEI) | Art. 14(1)–(2) |
| Self-hosted address transfers: information obtained and held; above EUR 1,000, measures to assess whether the address is owned or controlled by the customer | Art. 14(5), 16(2) |
| Information sent no later than initiation of the blockchain transfer; on-chain or separate channels; protocol selection criteria | EBA/GL/2024/11 ¶25–26 |
| Detect missing or meaningless data; reject, return, suspend or execute on a risk basis; request deadlines; repeatedly failing counterparties | EBA/GL/2024/11 ¶42, ¶52–62, ¶67–68 |
| Identify self-hosted vs CASP addresses through analytics, third-party data, messaging identifiers or the customer, before initiation; verification methods include signed messages and test transfers | EBA/GL/2024/11 ¶76–86 |

## FATF

| Claim | Source |
|---|---|
| R.15/INR.15 7(b): ordering VASPs obtain, hold and transmit required information "immediately and securely" (before, at the same time as, or concurrently with the transfer) | 2021 Updated Guidance for a Risk-Based Approach to VAs and VASPs |
| Optional de minimis of USD/EUR 1,000, below which names and wallet address or unique transaction reference are still required | Same |
| R.16 revised June 2025; implementation expected by end-2030; VA-specific guidance not yet final | FATF R.16 update page (June 2025) |
| July 2026 seventh targeted update: 83% of surveyed jurisdictions (91 of 109) have Travel Rule legislation; most have not taken supervisory or enforcement action | FATF seventh targeted update (16 July 2026) |
| Best Practices in Travel Rule Supervision (June 2025) | FATF PDF |

FATF pages return HTTP 403 to automated clients. Their content and exact URLs were confirmed through search results restricted to fatf-gafi.org, not by direct fetch.

## Protocols

| Claim | Source |
|---|---|
| IVMS101 is a shared data model, not a transport; maintained by the interVASP Messaging Standards Working Group (GBBC Digital Finance, OpenVASP, VASPnet) since April 2023; latest update 4 June 2024 | intervasp.org |
| TRISA: open-source, peer-to-peer, gRPC with Protocol Buffers, mutual TLS certificates; Envoy node supports TRISA and TRP | trisa.dev |
| TRP: OpenVASP's Travel Rule Protocol | gitlab.com/OpenVASP/travel-rule-protocol |

No API endpoints, message schemas, field names for specific networks, vendor claims, client results or statistics were invented. The internal record in the lifecycle section is labelled illustrative.

## Claims deliberately not made

- That any protocol or vendor makes an exchange compliant.
- That a transaction hash proves Travel Rule compliance. The article says the reverse.
- That personal data should go on-chain. The article says the reverse.
- Any per-country threshold beyond the US, EU and FATF figures above.
- That the $250 US threshold is pending. It was withdrawn on 9 November 2026.
