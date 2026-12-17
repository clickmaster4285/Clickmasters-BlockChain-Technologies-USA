# 08 — Recommended Page Draft

## Metadata

- **Title:** NFT Ticketing Case Study: $47,200 Resale Revenue | Clickmasters (62 chars)
- **Meta description:** How a mid-size festival moved to ERC-1155 NFT tickets with a 2.5× resale cap and 20% royalty: $47,200 in resale revenue and zero fake tickets at the gate. (154 chars)
- **URL:** /case-studies/case-study-nft-ticketing-music-festival (unchanged)
- **H1:** NFT Ticketing for a Music Festival: $47,200 in Resale Royalties and Zero Fake Tickets

## Items for the company to confirm

1. "312 resale attempts above the cap" (source says "over-face-value").
2. All resales ran through the festival's resale contract; how direct wallet transfers were handled.
3. 20% deducted from the sale price, 80% to the seller, no other fee.
4. Gate scanning checks (contract, holder wallet, used status).
5. Whether EIP-2981 was also implemented.
6. Credential "147% ROI" should read "147% of build cost recovered".

## Page body

# NFT Ticketing for a Music Festival: $47,200 in Resale Royalties and Zero Fake Tickets

**A mid-size music festival in the Southeast US watched 40% of its general admission tickets resell on StubHub at 3–5 times face value, while fake tickets caused disputes at the gate. We moved its tickets to ERC-1155 NFTs on Polygon with a resale cap of 2.5 times face value and a 20% royalty to the festival on every resale.** In the first festival on the new system, the festival earned $47,200 from resales, blocked 312 resale attempts above the cap, and recorded zero counterfeit disputes at the gate.

**[Book a Free Strategy Call](/contact)** · [See the results](#results-after-the-first-festival)

- 2,250 tickets in three types: 2,000 GA, 200 VIP, 50 Artist
- 10-week build, $32,000 investment
- Resale royalties covered 147% of the build cost in the first festival

> - **What it is:** a case study of NFT tickets for a 2,000–3,000 capacity music festival, covering the ticket contract, the resale rules, gate entry and the results of the first festival on the system.
> - **Who it is for:** festival and venue operators losing resale value to scalpers, and teams deciding whether on-chain resale rules are worth building.
> - **Key lesson:** a royalty in the token alone does not get paid. The festival collected because every resale ran through its own resale contract, which checked the price and took the 20% before the ticket moved.

---

## The Client and the Problem

The client runs a music festival in the Southeast US with a capacity of 2,000 to 3,000 people. Before this project, its tickets were ordinary barcodes, and three problems kept growing:

1. **Scalping.** About 40% of general admission (GA) tickets ended up on StubHub at 3–5 times face value. Fans paid more, and the festival saw none of it.
2. **Fake tickets.** The prior year's festival had 18 counterfeit disputes at the gate, each one a fan who had paid for a ticket that did not exist.
3. **No control after the sale.** Once a ticket was sold, the festival had no say over where it went or at what price.

The festival did not want to ban resale. Fans whose plans change need a way to sell. It wanted resale to happen at a fair price, with a share coming back to the festival.

## What We Built

### Ticket contract

One [ERC-1155](https://eips.ethereum.org/EIPS/eip-1155) contract on Polygon PoS holds all three ticket types. ERC-1155 suits tickets because one contract can manage many identical tickets of each type, and Polygon keeps minting and transfer fees low.

| Ticket type | Supply |
|---|---|
| General admission (GA) | 2,000 |
| VIP | 200 |
| Artist | 50 |

### How the resale cap and royalty work

The cap and royalty are enforced by the festival's own resale contract:

1. A fan lists a ticket for resale at a price they choose.
2. The contract checks the price against the face value. Anything above 2.5 times face value is rejected.
3. When a buyer pays, the contract sends 20% of the price to the festival and the rest to the seller, then moves the ticket to the buyer.

This design matters because royalties are not enforced by NFT standards on their own. [EIP-2981](https://eips.ethereum.org/EIPS/eip-2981), the NFT royalty standard, only tells a marketplace what royalty to pay; its authors state that payment is voluntary. OpenSea made creator fees optional for new collections from August 31, 2023 ([Decrypt](https://decrypt.co/152878)). A festival that relies on third-party marketplaces to honor a royalty will not reliably collect it. Keeping resale inside the festival's contract is what made both the cap and the 20% stick.

### Gate entry

At the gate, staff scan the ticket from the fan's phone. The scanner checks that the ticket was issued by the festival's contract, is held by that fan's wallet and has not already been used. Forged tickets fail the first check and duplicates fail the last, which is why the gate recorded no counterfeit disputes.

## Scalping and the Law

Price caps do not replace the law; they work alongside it. The US Better Online Ticket Sales (BOTS) Act of 2016 prohibits getting around the security measures and purchase limits that ticket sellers use ([Public Law 114-274](https://www.congress.gov/114/statute/STATUTE-130/STATUTE-130-Pg1401.pdf)). In September 2025 the FTC and seven states sued Live Nation and Ticketmaster, alleging among other things that they worked with resellers to mark up resale prices; the companies deny wrongdoing ([NPR](https://www.npr.org/2025/09/18/g-s1-89496/ftc-live-nation-ticketmaster-lawsuit-ticket-resales)).

A resale cap does not stop bots from buying tickets at face value. It removes most of the profit from doing so. Any festival planning transfer limits should also check the resale laws of the states it sells in, since some limit how far an organizer can restrict resale.

## Results After the First Festival

| Metric | Before (prior year) | After (NFT tickets) |
|---|---|---|
| Counterfeit disputes at the gate | 18 | 0 |
| Secondary market revenue to the festival | $0 | $47,200 |
| Average GA resale price | 4.2× face value | 2.3× face value (cap 2.5×) |
| VIP sell-through time | 5 weeks | 11 hours |
| Resale attempts above the cap blocked | n/a | 312 |

Figures as reported by the festival after its first event on the system.

**Development cost:** $32,000. **Timeline:** 10 weeks.

The $47,200 in resale royalties alone covered 147% of the build cost. Fans could still resell above face value, but the average GA resale price fell from 4.2 to 2.3 times face value, so buyers paid far less than before.

## What Other Organizers Can Take From This

1. **Control the resale venue.** A royalty only gets paid where your contract handles the sale.
2. **Cap, don't ban.** A 2.5× cap let fans resell without letting scalpers take most of the value.
3. **Check tickets on-chain at the gate.** Copies and screenshots fail; real tickets pass in the same time as a barcode scan.
4. **Use one contract for all ticket types.** ERC-1155 keeps GA, VIP and artist passes in one place.
5. **Read the resale laws first.** Federal and state rules shape how far transfer limits can go.

## Related Pages

- [NFT development company](/services/nft-development-company): how we build NFT systems.
- [NFT royalty mechanics](/process/nft-royalty-mechanics): how royalties work and where they fail.
- [NFT royalty enforcement architecture](/services/nft-royalty-enforcement-architecture): designs that get royalties paid.
- [Blockchain development for media](/industries/blockchain-development-media): rights, royalties, fan access and ticketing.
- [NFT loyalty program case study](/case-studies/case-study-nft-loyalty-program-retail): ERC-1155 tiers for a restaurant group.
- [Luxury goods authentication](/case-studies/case-study-luxury-goods-authentication-blockchain): NFC chips and NFT passports.
- [All case studies](/case-studies)

## Frequently Asked Questions

### What is NFT ticketing?

Each ticket is a token held in the fan's wallet instead of a barcode in a database. The festival can see that a ticket is real, set rules for resale in a smart contract, and check at the gate that the ticket has not been used.

### How did the festival enforce a resale price cap?

All resales ran through the festival's resale contract. The contract rejected any listing above 2.5 times face value, so 312 attempts to resell above the cap were blocked.

### Are NFT royalties enforced automatically?

No. The EIP-2981 royalty standard only signals what royalty a marketplace should pay, and many marketplaces treat it as optional. The festival collected its 20% because its own resale contract took the royalty before transferring the ticket.

### Why ERC-1155 on Polygon for tickets?

ERC-1155 manages many identical tickets of several types in one contract. Polygon PoS keeps minting and transfer fees low enough that they do not show up in the ticket price.

### Does NFT ticketing stop bots and scalpers?

It limits their profit rather than stopping them. Bots can still buy at face value, but with a 2.5× cap and a 20% royalty on resale, most of the margin that made scalping worthwhile is gone.

### What did the system cost?

$32,000 over 10 weeks. In the first festival, $47,200 of resale royalties covered 147% of that cost. See [example engagements](/example-engagements) for other budgets.

## Discuss Your Project

Losing ticket value to resale sites or fighting fake tickets at the gate? Tell us your capacity, ticket types and current resale problem, and we will tell you which resale rules we would build first.

**[Book a Free Strategy Call](/contact)** · [Explore NFT development](/services/nft-development-company)
