import { C, frame, box, text, arrow } from "../lib.mjs";

const K = "Case study · Luxury goods authentication";

export default {
  slug: "case-studies",
  contentDir: "case-study-luxury-goods-authentication-blockchain-seo",
  images: [
    {
      file: "luxury-passport-scan-flow.webp",
      placement: 'H3 "The customer scan"',
      alt: "Luxury goods authentication scan: the buyer taps the product's NFC chip with a phone, a verification page looks up the matching ERC-721 passport on Ethereum, a genuine product shows its passport and offers warranty registration, and an unrecognized product is reported to the brand's team, which confirmed 763 counterfeits in 12 months",
      svg: () => {
        const steps = [["Tap the product", "Phone reads the NFC chip, no app or wallet"], ["Look up the passport", "Chip matched to its ERC-721 token on Ethereum"]];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 360, 440, 170, { title: t, sub: s, titleSize: 26, subSize: 19, accent: i === 1 });
        });
        body += arrow(526, 445, 574, 445);
        body += box(1080, 220, 440, 210, { title: "Genuine", sub: "Shows the passport and registers the warranty in the same step (12% → 67%)", titleSize: 30, subSize: 19, stroke: C.green, accent: true });
        body += box(1080, 470, 440, 210, { title: "Not recognized", sub: "Warning to the buyer; report goes to the brand's team for review", titleSize: 30, subSize: 19, stroke: C.red });
        body += arrow(1026, 420, 1074, 330, { color: C.green });
        body += arrow(1026, 470, 1074, 570, { color: C.red });
        body += text(1300, 740, "Unrecognized chips are reported to the brand", { size: 22, weight: 700, fill: C.red, anchor: "middle" });
        body += text(80, 250, "31% of customers verified their product", { size: 22, weight: 700, fill: C.amber });
        body += text(80, 285, "14,200 products registered in the first year", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "What happens when a buyer taps the product", body });
      },
    },
    {
      file: "luxury-passport-results.webp",
      placement: 'H2 "Results at 12 Months"',
      alt: "Twelve-month results of NFC and NFT authentication for a leather goods brand: 14,200 products authenticated, 763 counterfeits confirmed, 31% customer verification rate, warranty registration up from 12% to 67%, 12 new wholesale accounts and an 8% average price premium",
      svg: () => {
        const tiles = [
          ["14,200", "products authenticated"],
          ["763", "counterfeits confirmed"],
          ["31%", "customer verification rate"],
          ["12% → 67%", "warranty registration"],
          ["12", "new wholesale accounts requiring authentication"],
          ["+8%", "average price premium (brand-reported)"],
        ];
        let body = "";
        tiles.forEach(([v, l], i) => {
          const col = i % 3, row = Math.floor(i / 3);
          body += box(80 + col * 490, 220 + row * 270, 450, 230, { title: v, sub: l, titleSize: 56, subSize: 20, accent: i === 3 });
        });
        body += text(80, 810, "Figures reported by the brand 12 months after launch. Build: $78,000 over 18 weeks.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "First 12 months on the passport system", body });
      },
    },
  ],
};
