import { C, frame, box, text, pill, arrow } from "../lib.mjs";

const K = "Case study · Tokenized real estate fund";

export default {
  slug: "case-studies",
  contentDir: "case-study-tokenized-real-estate-fund-seo",
  images: [
    {
      file: "re-fund-token-structure.webp",
      placement: 'H2 "The Structure: One Property, One LLC, 2,000 Tokens"',
      alt: "Structure of a tokenized real estate fund: a 12-unit Austin multifamily property appraised at $2.4 million is owned by a Delaware LLC, whose membership interests are split into 2,000 ERC-1400 tokens at $1,000 on Polygon PoS and sold to 182 verified accredited investors for $2 million; Rule 506(c), Parallel Markets KYC and accreditation, and Securitize as transfer agent form the compliance layer",
      svg: () => {
        const top = [
          ["Property", "12-unit multifamily, Austin TX. Appraised at $2.4M"],
          ["Delaware LLC", "Holds title to the property"],
          ["2,000 tokens", "LLC membership interests, $1,000 each. ERC-1400 on Polygon PoS"],
          ["182 investors", "Verified accredited investors. $2M raised"],
        ];
        let body = pill(80, 190, "OWNERSHIP CHAIN", { size: 15, w: 260, ls: 2 });
        top.forEach(([t, s], i) => {
          const x = 80 + i * 370;
          body += box(x, 250, 320, 220, { title: t, sub: s, titleSize: 28, subSize: 19, accent: i === 3 });
          if (i < 3) body += arrow(x + 326, 360, x + 364, 360);
        });
        body += pill(80, 540, "COMPLIANCE LAYER", { size: 15, w: 280, ls: 2, color: C.green, fill: "rgba(52,211,153,0.08)" });
        const low = [
          ["Rule 506(c)", "Public advertising allowed; every buyer accredited and verified"],
          ["Parallel Markets", "KYC and accreditation; wallet added to the transfer allowlist"],
          ["Securitize", "Transfer agent; official register reconciled with on-chain balances"],
        ];
        low.forEach(([t, s], i) => (body += box(80 + i * 490, 600, 450, 180, { title: t, sub: s, titleSize: 24, subSize: 19, stroke: C.green })));
        return frame({ kicker: K, title: "From one property to 2,000 security tokens", body });
      },
    },
    {
      file: "re-fund-rent-distribution-flow.webp",
      placement: 'H3 "Monthly rent distributions"',
      alt: "Monthly rent distribution in a tokenized real estate fund: the property manager deposits net rent, the distribution contract splits it by token balance and pays USDC to all 182 holders within 4 minutes, compared with about 5 business days for a wire transfer run",
      svg: () => {
        const steps = [
          ["Property manager", "Deposits net monthly rent"],
          ["Distribution contract", "Splits the deposit by token balance"],
          ["182 holder wallets", "Each receives USDC"],
        ];
        let body = "";
        steps.forEach(([t, s], i) => {
          body += box(80 + i * 500, 240, 440, 180, { title: t, sub: s, titleSize: 28, subSize: 20, accent: i === 1 });
          if (i < 2) body += arrow(80 + i * 500 + 446, 330, 80 + (i + 1) * 500 - 6, 330);
        });
        body += box(80, 530, 680, 220, { title: "Wire transfer run", sub: "About 5 business days per monthly distribution", titleSize: 26, subSize: 22, stroke: C.red });
        body += box(840, 530, 680, 220, { title: "4 minutes", sub: "From the rent deposit to USDC in every holder's wallet", titleSize: 56, subSize: 22, stroke: C.green, accent: true });
        body += text(80, 505, "TRADITIONAL", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(840, 505, "THIS FUND", { size: 15, weight: 700, fill: C.green, ls: 2 });
        return frame({ kicker: K, title: "Monthly rent, paid on-chain", body });
      },
    },
  ],
};
