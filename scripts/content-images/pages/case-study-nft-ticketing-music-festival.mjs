import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · NFT festival ticketing";

export default {
  slug: "case-studies",
  contentDir: "case-study-nft-ticketing-music-festival-seo",
  images: [
    {
      file: "festival-tickets-resale-cap-royalty.webp",
      placement: 'H3 "How the resale cap and royalty work"',
      alt: "Resale flow for NFT festival tickets: a fan lists a ticket, the festival's resale contract rejects any price above 2.5 times face value, and on a valid sale sends 20% to the festival and 80% to the seller before moving the ticket to the buyer; 312 listings above the cap were blocked",
      svg: () => {
        const steps = [["Fan lists ticket", "Seller chooses a resale price"], ["Price check", "Is it at most 2.5× face value?"], ["Buyer pays", "Through the festival's resale contract"]];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 230, 440, 160, { title: t, sub: s, titleSize: 26, subSize: 19, accent: i === 1 });
          if (i < 2) body += arrow(80 + i * 500 + 446, 310, 80 + (i + 1) * 500 - 6, 310);
        });
        body += box(580, 520, 440, 200, { title: "Above the cap: rejected", sub: "listings above 2.5× face value never reach buyers", titleSize: 26, subSize: 19, stroke: C.red });
        body += arrow(800, 396, 800, 512, { color: C.red });
        const split = [["20% to the festival", "$47,200 in the first festival", C.amber], ["80% to the seller", "Ticket moves to the buyer", C.green]];
        split.forEach(([t, s, col], i) => {
          body += box(1080, 460 + i * 150, 440, 130, { title: t, sub: s, titleSize: 26, subSize: 19, stroke: col, accent: i === 0 });
        });
        body += arrow(1300, 396, 1300, 452);
        body += text(80, 815, "EIP-2981 royalties are voluntary for marketplaces; keeping resale in the festival's contract is what enforces the cap and the 20%.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "How the resale cap and royalty work", body });
      },
    },
    {
      file: "festival-tickets-before-after.webp",
      placement: 'H2 "Results After the First Festival"',
      alt: "Festival ticketing before and after NFT tickets: counterfeit gate disputes fell from 18 to 0, festival resale revenue rose from $0 to $47,200, the average GA resale price fell from 4.2 to 2.3 times face value, and VIP sell-through went from 5 weeks to 11 hours",
      svg: () => {
        let body = pill(80, 190, "PRIOR YEAR · TRADITIONAL TICKETS", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 190, "FIRST FESTIVAL · NFT TICKETS", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const left = [["Counterfeit disputes at the gate", "18"], ["Resale revenue to the festival", "$0"], ["Average GA resale price", "4.2× face value"], ["VIP sell-through", "5 weeks"]];
        const right = [["Counterfeit disputes at the gate", "0"], ["Resale revenue to the festival", "$47,200 (147% of the $32,000 build)"], ["Average GA resale price", "2.3× face value (cap 2.5×)"], ["VIP sell-through", "11 hours"]];
        left.forEach(([t, s], i) => (body += box(80, 250 + i * 135, 680, 115, { title: t, sub: s, align: "left", titleSize: 19, subSize: 24, pad: 28 })));
        right.forEach(([t, s], i) => (body += box(840, 250 + i * 135, 680, 115, { title: t, sub: s, align: "left", titleSize: 19, subSize: 24, pad: 28, stroke: C.green, accent: i === 1 })));
        body += arrow(770, 510, 830, 510);
        return frame({ kicker: K, title: "Before and after NFT tickets", body });
      },
    },
  ],
};
