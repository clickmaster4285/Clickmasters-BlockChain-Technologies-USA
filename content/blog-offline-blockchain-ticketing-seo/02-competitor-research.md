# 02 — SERP and competitor research

Searches ran on 16 December 2026 (US web search). No keyword tool was available (the Ubersuggest connector is not authorized in this session), so no volumes, difficulty, CPC or rankings are given.

## Queries

1. offline ticket scanning duplicate entry multiple scanners sync
2. offline blockchain ticketing validation stadium
3. Ticketmaster SafeTix rotating barcode offline how it works
4. digital ticket scanning app offline mode documentation re-entry duplicate scan

## SERP observations

- **Queries 1 and 4** are vendor feature pages and help centers: Ticket Fairy, TicketSpice, TryBooking, SimpleTix, RA, pretix, Ticketbud, Ticket Spot, Fanbase. There is also one DEV Community article. Searchers are mostly event organizers choosing or operating scanning software.
- **Query 2** is news and opinion about blockchain sports ticketing (Cointelegraph, PYMNTS, Outlook India, Crypto Briefing). It also turned up a 2026 NTU thesis whose table of contents lists "Scanner Interface and Offline Entry Verification"; only the contents page was visible. **No result explains offline validation for blockchain tickets.**
- **Query 3** covers Ticketmaster SafeTix marketing, plus coverage of a 2024 reverse-engineering write-up. Rotating barcodes are presented as anti-screenshot. A firsthand account says a phone needed signal to refresh its code at a congested venue. That is secondary, so it is not cited in the article.

## Pages read

| Page | Type | Audience | Offline approach | Duplicates | Sync and reconciliation | Missing |
|---|---|---|---|---|---|---|
| NU Web Group, "How does ticket scanning and validation work at events?" | Informational | Venue operators | Some systems validate from device data; this creates a sync problem | Two offline scanners with old copies may both accept; a later sync cannot undo entry | Upload on reconnect; operators must understand conflict handling | Protocol, timestamps, revocation |
| NU Web Group, "What is event access control?" | Informational | Operators, planners | Live, cached, or both; offline is not guaranteed by having an app | Disconnected scanners cannot see each other's admissions | Timestamp, gate and status recorded | Mechanics |
| Softjourn, "How to Build a Ticketing System From Scratch" (20 Aug 2026) | Commercial and informational | Business and technical leaders | Snapshot per event, session and gate; validate locally; queue results; design offline in from the start | Window for double scans at two gates; "optimistic validation at the edge and conflict resolution on the backend" | Immediate or queued | Data model, conflict rules, timestamps, blockchain |
| Tixr, "Getting Fans Through the Gate" (21 Oct 2026) | Commercial | Organizers | Load the event before signal drops; offline scans sync later and are missing from live reports until then | Not covered | Reporting delay only | Duplicates, conflicts |
| SimpleTix help, "Offline Scanning Mode" | Operational docs | SimpleTix users | Local backup of ticket data; auto-sync every three minutes when online | Admissions on another device after the last sync are invisible | Last-sync timestamp shown | Post-reconnect conflict handling |
| pretix, "pretixSCAN Proxy" | Product page | pretix users | Default offline mode decides locally and syncs periodically | Same ticket can be redeemed twice with different scanners | On-site proxy server as mitigation | Conflict handling |
| DEV Community (Boni), "Designing Event QR Check-in That Works When the Venue's Wi-Fi Doesn't" (2026) | Technical, vendor-authored | Developers | Pre-loaded ticket set with local state | Gates diverge until sync | Ordered queue flush; reconciliation categories | Detailed conflict rules (not cited; vendor-authored blog) |
| Ticketor equipment page | — | — | Too many redirects; not read | — | — | — |
| PubMed 35965736 | Academic | — | Abstract obtained through NCBI E-utilities: SSI-based ticketing (Feulner et al., *Electronic Markets* 32(3), 2022) | — | — | Not an offline-gate study |

The Secure Technology Alliance site in the brief points to a homepage, not a specific document. No relevant page was identified, so it is not cited.

## Gap

No page reviewed combines:

- the consistency trade-off between disconnected scanners;
- per-scan data fields and the three separate clocks;
- refunds and transfers during outages;
- what blockchain should and should not record;
- attendance reconciliation rules;
- a match-day test matrix.

No blockchain ticketing page addresses offline gates at all.
