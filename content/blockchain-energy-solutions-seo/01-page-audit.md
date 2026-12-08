# 01 — Page Audit

**Audited:** 8 December 2026, from source: the two `data/services.ts` entries plus the generic service template `app/service/[...slug]/page.tsx`. The live page was not fetched for this package. The live title "Blockchain Development for Energy Companies | Clickmasters" is taken from the 3 December audit (`content/blockchain-development-energy-seo/05-cannibalization-audit.md` row 10).

## Before (current state)

| Item | State |
|---|---|
| Source | Legacy entry `slug: "blockchain-energy-solutions"` in `data/services.ts`, rendered by the generic service template. Not a registered content page |
| Duplicate entries | **Two identical entries**: lines 2175–2220 (renders, first match) and 3206–3251 (dead copy). A `diff` of the two blocks shows no difference |
| Title | No entry in `config/title-overrides-2026.ts`; derived from the entry title "Blockchain Development for Energy Companies — Grid Management and REC Tokenization" |
| Meta description | No entry in `config/description-overrides.ts`; excerpt-derived |
| Canonical / robots | Self-canonical; indexable; in the services sitemap (no redirect in `config/content-redirects.json`) |
| H1 | "Blockchain Development for Energy Companies — Grid Management and REC Tokenization" |
| Body | One intro sentence ("Renewable Energy Certificate (REC) Tokenization"), a Solidity block "Tokenized REC on Ethereum" and a Solidity block "Microgrid P2P Energy Trading Smart Contract". Plus the template's generic blocks. About 40 words of prose and about 100 lines of code. "Grid management" from the H1 is never discussed |
| FAQs | One: "Do energy blockchain projects require FERC or state utility commission approval?" |
| Sources | None |
| `internalLinks` (not rendered) | `/enterprise-blockchain-solutions/`, `/carbon-credit-tokenization/`, `/iot-blockchain-integration/` (old URL format) |
| Nav | No nav item. Nav "Energy" points to `/industries/blockchain-development-energy` |

## Claims and code in the legacy copy

| Legacy item | Problem | Position on the industry page (`content/blockchain-development-energy-seo/11-page-content.md`) |
|---|---|---|
| H1 "Blockchain Development for Energy Companies" | Near-identical to the industry page's primary keyword "blockchain development for energy" | Industry H1 and title |
| "Blockchain addresses all three" (REC markets, P2P trading, multi-party PPAs) | Overclaim; P2P electricity sales are restricted in most states | Failure mode 3 (~77–79), P2P use case (~91–93), PPA settlement (~111–113) |
| Code: `RECToken is ERC20` | Does not compile (`onlyCertificationBody` undefined; OpenZeppelin `ERC20` needs a constructor with name and symbol). Design flaw: a fungible ERC-20 loses the certificate serial number, so a retired token cannot be traced to a REC; `retireRECs` never sets `recData[...].retired`; no registry lock or write-back, so the same MWh can be claimed in the registry and on-chain (the double counting the page should prevent) | Failure mode 1 (~69–71), REC use case with ERC-1155 and registry locking (~83–85), "How a Tokenized Certificate Moves" (~115–125), "Why the registry stays authoritative" (~140–142) |
| Code: `P2PEnergyMarket` | `onlyRegisteredProducer` undefined (does not compile); comment says the smart meter reports, but the producer self-reports `availableKwh`; unit math `kwh * pricePerKwh / 1e3` is inconsistent with "USDC per kWh (6 decimals)"; ERC-20 `transferFrom` return value unchecked; settles a retail sale of electricity between neighbours in USDC, which most states reserve to utilities or licensed suppliers | P2P "within the rules" (~91–93), data the ledger cannot verify (~73–75), state utility law (~180–182) |
| FAQ: P2P "may require FERC (interstate) or state PUC approval, as it effectively constitutes power marketing" | Misleading. Retail sales between neighbours are a state matter, and most states restrict them; FERC is wholesale. (Also flagged in the energy industry package 05 §4.2) | FAQ "Is peer-to-peer energy trading legal in the US?" (~300–302), "FERC and wholesale markets" (~176–178) |
| FAQ: "RECs trading: no utility commission approval needed" | Roughly right for unbundled RECs, but unsourced and omits that bundled REC sales are FERC-jurisdictional and that state RPS rules decide which RECs count | FAQ "Do RECs need FERC or state approval to trade?" (~316–318), sourced to the 2012 FERC ruling |
| Template "Build N weeks" style blocks | Contradict the industry page's cost and timeline ranges | "Cost and Timeline Ranges" (~218) |

No NDA, fixed-price, award or client-name claims on the legacy page.

## Topic coverage compared with the industry page

| Legacy topic | Where it is already covered |
|---|---|
| Head term "blockchain development for energy companies" | `/industries/blockchain-development-energy` H1, title, "Use Cases for Energy Companies and Buyers" |
| REC tokenization | ~39–48 (tracking systems), ~83–85, ~115–125, ~140–142, FAQs ~292–294, ~304–306, ~316–318 |
| Microgrid P2P trading | ~77–79, ~91–93, ~180–182, FAQ ~300–302 |
| Grid management (H1 only) | DER aggregation under FERC Order 2222 (~99–101, ~176–178, FAQ ~312–314) |
| REC contract code | Not covered as code, deliberately; mechanism covered in prose with sources. Token standard choice: ERC-1155 link (~85) |

Every topic is covered elsewhere, more accurately and with sources. Legacy-only content is two contracts that do not compile and whose designs are unsafe (double counting; unlicensed retail sales), plus a misleading FAQ.

## Decision

Not distinct (file 05). 301 to `/industries/blockchain-development-energy`. Remove both `data/services.ts` entries. Owner applies; nothing outside this folder edited.
