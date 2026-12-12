import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/nft-marketplace-architecture
// Images are written to public/images/blogs/nft-marketplace-architecture/.
const K = "Guide · NFT Marketplace Architecture";

export default {
  slug: "blogs/nft-marketplace-architecture",
  contentDir: "blog-nft-marketplace-architecture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "nft-marketplace-architecture-hero.webp",
      placement: "Hero",
      alt: "NFT marketplace architecture explained: sellers sign orders off-chain, the order book stores them, buyers settle on-chain through a settlement contract, an indexer turns blockchain events into searchable data, and a metadata service caches names, images and traits",
      svg: () => {
        let body = "";
        body += text(80, 210, "NFT marketplace", { size: 50, weight: 700 });
        body += text(80, 272, "architecture", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          330,
          "Contracts, indexers, signed orders, settlement",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Signed orders", "Settlement", "Indexer", "Metadata"].forEach(
          (l, i) => {
            body += pill(80 + (i % 2) * 300, 400 + Math.floor(i / 2) * 56, l, {
              size: 15,
              w: 280,
            });
          },
        );
        body += text(
          80,
          640,
          "The chain is the source of truth.\nServers make it searchable and fast.",
          { size: 18, lh: 27, fill: C.muted },
        );
        const steps = [
          ["Seller signs an order", "No gas; EIP-712 typed data"],
          ["Order book stores it", "Re-validated before display"],
          ["Buyer fulfils on-chain", "Settlement contract checks the order"],
          ["NFT and payment swap", "Seller, fee and royalty paid atomically"],
          ["Indexer records the sale", "Reorg-safe, then search updates"],
        ];
        steps.forEach(([t, s], i) => {
          const y = 150 + i * 116;
          body += numCircle(890, y + 44, i + 1);
          body += rect(940, y, 560, 92, {
            r: 14,
            fill: C.card,
            stroke: i === 2 ? C.amber : undefined,
            sw: 2,
          });
          body += text(968, y + 40, t, { size: 21, weight: 700 });
          body += text(968, y + 72, s, { size: 16, fill: C.muted });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Components on-chain vs off-chain
    {
      file: "nft-marketplace-components-on-chain-off-chain.webp",
      placement: 'H2 "The Main Components of NFT Marketplace Architecture"',
      alt: "NFT marketplace components split between on-chain and off-chain: on-chain NFT contracts and the settlement contract; off-chain the wallet and front end, order book, indexer, metadata and media cache, search engine, admin and moderation, and monitoring; the indexer reads events from the chain and feeds the database, search and order book",
      svg: () => {
        let body = "";
        body += rect(80, 160, 1440, 190, {
          r: 18,
          fill: "#1a1f33",
          stroke: C.amber,
          sw: 2,
        });
        body += text(110, 200, "ON-CHAIN", {
          size: 15,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += box(110, 220, 640, 110, {
          kicker: "NFT CONTRACTS",
          title: "Ownership, approvals, token URI",
          titleSize: 19,
        });
        body += box(850, 220, 640, 110, {
          kicker: "SETTLEMENT CONTRACT",
          title: "Checks order, swaps NFT and payment",
          titleSize: 19,
          accent: true,
        });
        body += text(110, 420, "OFF-CHAIN", {
          size: 15,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        const off = [
          ["WALLET + FRONT END", "Sign orders and transactions"],
          ["ORDER BOOK", "Stores and re-validates orders"],
          ["INDEXER", "Events to database, reorg-safe"],
          ["METADATA CACHE", "Fetch, sanitise, resize media"],
          ["SEARCH", "Traits, prices, sorting"],
          ["ADMIN + MONITORING", "Verification, moderation, alerts"],
        ];
        off.forEach(([k, t], i) => {
          const x = 110 + (i % 3) * 470;
          const y = 440 + Math.floor(i / 3) * 150;
          body += box(x, y, 440, 120, {
            kicker: k,
            title: t,
            titleSize: 18,
            accent: k === "INDEXER",
          });
        });
        body += arrow(1270, 350, 1270, 440);
        body += text(1290, 400, "events", { size: 15, fill: C.muted });
        return frame({
          kicker: K,
          title: "What runs on-chain and what runs off-chain",
          body,
        });
      },
    },
    // 3 ─ Order lifecycle
    {
      file: "nft-marketplace-signed-order-lifecycle.webp",
      placement: 'H2 "On-Chain Listings Versus Off-Chain Signed Orders"',
      alt: "Lifecycle of an off-chain NFT order: the seller approves a conduit or marketplace contract once, signs an EIP-712 order bound to the chain and contract, the order book stores and re-validates it, a buyer fulfils it through the settlement contract which pays seller, fee and royalty, and cancellation happens on-chain by cancelling the order or incrementing the counter",
      svg: () => {
        let body = "";
        const steps = [
          ["Approve once", "Seller approves a conduit or marketplace contract"],
          ["Sign the order", "EIP-712: item, price, fees, expiry, counter"],
          ["Store and re-validate", "Owner, approval and balance still valid?"],
          ["Fulfil on-chain", "Buyer submits order and payment"],
          ["Settle atomically", "NFT to buyer; seller, fee, royalty paid"],
          ["Cancel on-chain", "cancel one, or increment the counter for all"],
        ];
        steps.forEach(([t, s], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 80 + col * 740;
          const y = 170 + row * 190;
          body += numCircle(x + 30, y + 60, i + 1);
          body += rect(x + 80, y, 620, 120, {
            r: 14,
            fill: C.card,
            stroke: i === 4 ? C.amber : i === 5 ? C.red : undefined,
            sw: 2,
          });
          body += text(x + 110, y + 52, t, { size: 23, weight: 700 });
          body += text(x + 110, y + 88, s, { size: 17, fill: C.muted });
        });
        body += text(
          80,
          810,
          "Deleting an order from the database does not cancel it: the signature stays valid until it is cancelled on-chain or expires.",
          { size: 16, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "How an off-chain order becomes a sale",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-nft-marketplace-architecture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "NFT marketplace architecture explained: smart contracts, indexers, off-chain orders and settlement",
      svg: () => {
        let body = text(80, 200, "NFT marketplace", { size: 54, weight: 700 });
        body += text(80, 266, "architecture explained", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Contracts, indexers, signed orders, settlement",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Orders", "Settlement", "Indexer", "Royalties"].forEach((l, i) => {
          body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
