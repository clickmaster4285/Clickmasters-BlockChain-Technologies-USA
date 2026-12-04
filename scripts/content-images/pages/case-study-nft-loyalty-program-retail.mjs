import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · NFT loyalty program";

export default {
  slug: "case-studies",
  contentDir: "case-study-nft-loyalty-program-retail-seo",
  images: [
    {
      file: "nft-loyalty-tier-ladder.webp",
      placement: 'H3 "The token tiers"',
      alt: "Three ERC-1155 loyalty tiers on Polygon: Bronze Guest after the first visit, Silver Regular after 10 visits with a 10% discount, and Gold VIP after 50 visits with a 20% discount and monthly event access, capped at 500 tokens; Silver and Gold can be given to friends",
      svg: () => {
        const tiers = [
          ["BRONZE · GUEST", "1st visit", "Entry tier, free to claim", 230, "#CD7F32"],
          ["SILVER · REGULAR", "10 visits", "10% menu discount · transferable", 340, "#C0C7D2"],
          ["GOLD · VIP", "50 visits", "20% discount + monthly event · transferable · max 500", 460, C.amber],
        ];
        let body = text(80, 200, "One ERC-1155 contract on Polygon PoS", { size: 20, fill: C.muted });
        tiers.forEach(([k, v, s, h, col], i) => {
          const x = 120 + i * 470, base = 770;
          body += box(x, base - h, 420, h, { accent: i === 2, stroke: i === 2 ? undefined : col });
          body += text(x + 210, base - h + 50, k, { size: 15, weight: 700, fill: col, anchor: "middle", ls: 2 });
          body += text(x + 210, base - h / 2 + 10, v, { size: 48, weight: 700, anchor: "middle" });
          body += text(x + 210, base - h / 2 + 60, s, { size: 20, fill: C.muted, anchor: "middle", maxWidth: 360 });
          if (i < 2) body += arrow(x + 426, base - h / 2 - 20, x + 464, base - h / 2 - 60);
        });
        body += text(1410, 815, "Gifting a Silver or Gold token moves its benefits to the friend", { size: 18, fill: C.muted, anchor: "end" });
        return frame({ kicker: K, title: "Three tiers, earned by visits", body });
      },
    },
    {
      file: "nft-loyalty-social-login-flow.webp",
      placement: 'H3 "Onboarding without a seed phrase"',
      alt: "Customer onboarding flow: sign in with Google or Apple, Magic creates a non-custodial wallet in the background, the customer sees Your loyalty token, the POS counts visits and the till applies the tier discount; 78% of new loyalty signups finished setup on the first visit",
      svg: () => {
        const steps = [
          ["Sign in", "Google or Apple account the customer already has"],
          ["Wallet created", "Magic sets up a non-custodial wallet in the background"],
          ["\"Your loyalty token\"", "No seed phrase, no crypto words on screen"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 250, 440, 170, { title: t, sub: s, titleSize: 26, subSize: 19, accent: i === 2 });
          if (i < 2) body += arrow(80 + i * 500 + 446, 335, 80 + (i + 1) * 500 - 6, 335);
        });
        body += box(580, 530, 440, 190, { title: "POS counts visits", sub: "Each check links to the loyalty account", titleSize: 24, subSize: 18 });
        body += box(1080, 530, 440, 190, { title: "Discount at the till", sub: "Tier read from the token, applied by staff", titleSize: 24, subSize: 18, stroke: C.green });
        body += arrow(1300, 426, 1300, 522);
        body += arrow(1074, 625, 1026, 625, { both: true });
        body += box(80, 530, 440, 190, { title: "78%", sub: "of new loyalty signups finished setup on the first visit", titleSize: 44, subSize: 18, stroke: C.green });
        return frame({ kicker: K, title: "Onboarding without a seed phrase", body });
      },
    },
    {
      file: "nft-loyalty-cost-payback.webp",
      placement: 'H2 "Results at 90 Days"',
      alt: "Loyalty program cost before and after: the points platform cost $4,800 a month, the NFT program costs $420 a month in infrastructure, a 91% cut; the $28,000 build paid back in 6.4 months while monthly repeat visits rose from 1,840 to 8,096",
      svg: () => {
        let body = pill(80, 190, "OLD POINTS PLATFORM", { size: 15, w: 680, ls: 2, color: C.red, fill: "rgba(248,113,113,0.08)" });
        body += pill(840, 190, "NFT LOYALTY PROGRAM", { size: 15, w: 680, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const left = [["Monthly cost", "$4,800 subscription"], ["Redemption rate", "12%"], ["Monthly repeat visits", "1,840"]];
        const right = [["Monthly cost", "$420 infrastructure (-91%)"], ["Redemption rate", "89% of tokens actively used"], ["Monthly repeat visits", "8,096 (+340%)"]];
        left.forEach(([t, s], i) => (body += box(80, 250 + i * 140, 680, 120, { title: t, sub: s, align: "left", titleSize: 19, subSize: 24, pad: 28 })));
        right.forEach(([t, s], i) => (body += box(840, 250 + i * 140, 680, 120, { title: t, sub: s, align: "left", titleSize: 19, subSize: 24, pad: 28, stroke: C.green, accent: i === 0 })));
        body += arrow(770, 450, 830, 450);
        body += box(80, 690, 1440, 110, { title: "$28,000 build cost  ·  payback in 6.4 months  ·  figures reported by the client at 90 days", titleSize: 24 });
        return frame({ kicker: K, title: "What the switch changed", body });
      },
    },
  ],
};
