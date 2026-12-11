import { C, frame, text, pill, rect } from "../lib.mjs";

// Hub: /comparison (share image only; the hub page has no content images).
// Written to public/images/comparison/og-blockchain-comparisons.webp.
export default {
  slug: "comparison",
  contentDir: "comparison-hub-seo",
  images: [
    {
      file: "og-blockchain-comparisons.webp",
      og: true,
      placement: "OG / social image for /comparison (1200×630, not rendered on page)",
      alt: "Blockchain comparisons: guides to choose the right platform, network and tools, from Layer 1 and Layer 2 networks to enterprise ledgers, smart contract tools and wallets",
      svg: () => {
        let body = text(80, 196, "Blockchain", { size: 56, weight: 700 });
        body += text(80, 262, "Comparisons", { size: 56, weight: 700, fill: C.amber });
        body += text(80, 316, "Choose the right platform, network and tools", { size: 23, fill: C.muted });
        ["Decision guides", "Platform table", "By topic"].forEach((l, i) => {
          body += pill(80 + i * 190, 376, l, { size: 15, w: 175 });
        });
        [["Layer 1 vs Layer 2", C.blue], ["Ethereum vs Solana", C.blue], ["Fabric vs Corda vs Besu", C.green], ["Hardhat vs Foundry", C.amber], ["Custodial vs MPC", C.amber]].forEach(([n, c], i) => {
          const y = 110 + i * 82;
          body += rect(740, y, 380, 64, { r: 14, stroke: c, sw: 2, fill: C.card });
          body += text(764, y + 41, n, { size: 20, weight: 700 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Comparisons", body });
      },
    },
  ],
};
