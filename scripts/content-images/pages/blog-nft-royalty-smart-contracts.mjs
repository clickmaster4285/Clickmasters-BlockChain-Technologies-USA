import {
  C,
  frame,
  box,
  text,
  pill,
  arrow,
  path,
  rect,
  timeline,
} from "../lib.mjs";

// Blog post: /blogs/nft-royalty-smart-contracts
// Images are written to public/images/blogs/nft-royalty-smart-contracts/.
// Diagrams only: no marketplace or vendor logos. Amounts are the article's illustrations.
const K = "Guide · NFT Royalty Smart Contracts";
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };
const RED = { fill: "rgba(248,113,113,0.12)", color: C.red };

export default {
  slug: "blogs/nft-royalty-smart-contracts",
  contentDir: "blog-nft-royalty-smart-contracts-seo",
  images: [
    // 1 ─ Hero
    {
      file: "nft-royalty-smart-contracts-hero.webp",
      placement: "Hero",
      alt: "NFT royalty settlement in one transaction: a buyer pays 2 ETH, the marketplace settlement contract looks up and caps the royalty, then pays the seller 1.85 ETH, the platform fee 0.05 ETH and the royalty 0.10 ETH to a split contract that divides it between creator, collaborator and publisher",
      svg: () => {
        let body = "";
        body += text(80, 200, "NFT royalty", { size: 52, weight: 700 });
        body += text(80, 264, "smart contracts", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "ERC-2981, ERC-721C and royalty settlement", {
          size: 23,
          fill: C.muted,
        });
        [
          "Signal vs enforcement",
          "Atomic payment splits",
          "Offers, auctions, bundles",
          "Reporting and testing",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The token publishes the royalty. Settlement code pays it.",
          { size: 19, fill: C.muted },
        );
        body += box(1000, 140, 340, 84, {
          title: "Buyer pays 2 ETH",
          titleSize: 20,
        });
        body += arrow(1170, 226, 1170, 288);
        body += box(940, 294, 460, 110, {
          kicker: "SETTLEMENT CONTRACT",
          title: "Look up, cap, pay",
          titleSize: 22,
          accent: true,
        });
        const outs = [
          [810, "Seller", "1.85 ETH"],
          [1055, "Platform fee", "0.05 ETH"],
          [1300, "Royalty split", "0.10 ETH"],
        ];
        outs.forEach(([x, t, s]) => {
          body += box(x, 560, 230, 100, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 16,
          });
          body += arrow(1170, 406, x + 115, 554);
        });
        body += arrow(1415, 662, 1415, 690);
        ["Creator 0.07", "Collaborator 0.02", "Publisher 0.01"].forEach(
          (l, i) => {
            body += pill(1300, 694 + i * 42, l, { size: 13, w: 230 });
          },
        );
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Signal vs enforcement
    {
      file: "nft-royalty-signal-vs-enforcement.webp",
      placement: "Royalty Signalling Versus Royalty Enforcement",
      alt: "Where an NFT royalty can be paid: the NFT contract publishes the royalty and may restrict transfers; a sale settled by your own marketplace pays it; a marketplace enforcing creator fees pays it when the collection is configured for that; a marketplace with optional fees leaves it to the buyer or seller; a direct transfer pays nothing because no sale price is visible",
      svg: () => {
        let body = "";
        body += box(80, 380, 380, 150, {
          kicker: "NFT CONTRACT",
          title: "Publishes the royalty, may restrict transfers",
          titleSize: 20,
          accent: true,
        });
        const rows = [
          [
            190,
            "Your marketplace's settlement",
            "Pays on every sale it settles",
            "PAID",
            GREEN,
          ],
          [
            330,
            "Marketplace enforcing creator fees",
            "Pays when the collection's transfer rules require it",
            "PAID IF CONFIGURED",
            {},
          ],
          [
            470,
            "Marketplace with optional fees",
            "The buyer or seller chooses",
            "OPTIONAL",
            {},
          ],
          [
            610,
            "Direct wallet-to-wallet transfer",
            "No sale price visible: gift, own wallet or off-chain sale",
            "NOT PAID",
            RED,
          ],
        ];
        rows.forEach(([y, t, s, status, col]) => {
          const yc = y + 55;
          body += path([
            [460, 455],
            [540, 455],
            [540, yc],
            [616, yc],
          ]);
          body += box(620, y, 540, 110, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            align: "left",
          });
          body += pill(1200, yc - 15, status, { size: 14, w: 300, ...col });
        });
        body += text(
          80,
          790,
          "Transfer rules can block venues. No rule can see a payment made off-chain.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Where a royalty can be paid",
          body,
        });
      },
    },
    // 3 ─ Atomic sale
    {
      file: "atomic-royalty-settlement.webp",
      placement: "Marketplace-Level Royalty Settlement: The Atomic Sale",
      alt: "Atomic royalty settlement in five steps: validate the order, look up the royalty for this token at this price, apply the marketplace policy (cap, skip zero, fallback if the lookup fails), pay the royalty, platform fee and seller and transfer the NFT, then emit an event for each payment; if any step fails the whole sale reverts",
      svg: () => {
        let body = timeline(
          [
            {
              title: "Validate the order",
              sub: "Signature, expiry, nonce, price, currency, ownership and approval",
            },
            {
              title: "Look up the royalty",
              sub: "royaltyInfo or the Royalty Engine, at this token's price in this sale",
            },
            {
              title: "Apply the policy",
              sub: "Cap the amount, skip a zero royalty, fallback if the lookup fails",
              accent: true,
            },
            {
              title: "Pay and transfer",
              sub: "Royalty, platform fee and seller, then the NFT to the buyer",
            },
            {
              title: "Emit events",
              sub: "One per payment, for reporting and reconciliation",
            },
          ],
          { y: 300, cardH: 200 },
        );
        body += rect(80, 610, 1440, 84, {
          fill: "rgba(248,113,113,0.08)",
          stroke: C.red,
        });
        body += text(
          800,
          661,
          "If any step fails, the whole sale reverts: no NFT without payment, no payment without the NFT.",
          { size: 20, weight: 600, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "One sale, one transaction",
          body,
        });
      },
    },
    // 4 ─ Bundle allocation
    {
      file: "nft-bundle-royalty-allocation.webp",
      placement: "H3 Bundle across two collections",
      alt: "Royalty on a 3 ETH bundle of two collection A tokens at 5% and one collection B token at 10%: an equal 1 ETH allocation pays 0.05, 0.05 and 0.10 ETH, 0.20 ETH in total; a seller-declared allocation of 1.4, 1.4 and 0.2 ETH pays 0.07, 0.07 and 0.02 ETH, 0.16 ETH in total, cutting collection B's royalty from 0.10 to 0.02 ETH",
      svg: () => {
        let body = "";
        const X0 = 320;
        const PX = 400; // pixels per ETH, 3 ETH = 1200px
        const A = { fill: "rgba(96,165,250,0.16)", stroke: C.blue };
        const B = { fill: C.amberDim, stroke: C.amber };
        const rows = [
          [
            240,
            "Equal",
            [
              ["A1", 1, "0.05", A],
              ["A2", 1, "0.05", A],
              ["B1", 1, "0.10", B],
            ],
            "Royalty: 0.05 + 0.05 + 0.10 = 0.20 ETH",
          ],
          [
            500,
            "Seller-declared",
            [
              ["A1", 1.4, "0.07", A],
              ["A2", 1.4, "0.07", A],
              ["B1", 0.2, "0.02", B],
            ],
            "Royalty: 0.07 + 0.07 + 0.02 = 0.16 ETH",
          ],
        ];
        rows.forEach(([y, label, segs, total]) => {
          body += text(80, y + 52, label, { size: 22, weight: 600 });
          let x = X0;
          segs.forEach(([id, eth, roy, col]) => {
            const w = eth * PX;
            body += rect(x, y, w - 6, 90, { ...col, r: 10 });
            const lab = `${id} · ${eth} ETH → ${roy}`;
            if (w > 200) {
              body += text(x + w / 2, y + 53, lab, {
                size: 18,
                weight: 600,
                anchor: "middle",
              });
            } else {
              body += text(x + w - 6, y - 14, lab, {
                size: 16,
                weight: 600,
                anchor: "end",
                fill: C.amber,
              });
            }
            x += w;
          });
          body += text(X0, y + 136, total, { size: 19, fill: C.muted });
        });
        body += pill(80, 730, "Collection A · 5% royalty", {
          size: 15,
          w: 300,
          fill: "rgba(96,165,250,0.16)",
          color: C.blue,
        });
        body += pill(400, 730, "Collection B · 10% royalty", {
          size: 15,
          w: 300,
        });
        body += text(
          80,
          815,
          "Same 3 ETH bundle: collection B's royalty falls from 0.10 to 0.02 ETH.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "One bundle, two price allocations",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-nft-royalty-smart-contracts.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "NFT royalty smart contracts: ERC-2981, ERC-721C and royalty settlement design",
      svg: () => {
        let body = text(80, 200, "NFT royalty", { size: 54, weight: 700 });
        body += text(80, 266, "smart contracts", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "ERC-2981, ERC-721C and royalty settlement", {
          size: 22,
          fill: C.muted,
        });
        ["ERC-2981", "ERC-721C", "Payment splits"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
