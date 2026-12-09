import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "NFT Royalties for Game Assets";

export default {
  slug: "nft-game-asset-royalties",
  contentDir: "nft-game-asset-royalties-seo",
  images: [
    // 1 ─ Hero
    {
      file: "nft-royalties-game-assets-overview.webp",
      placement: "Hero",
      alt: "NFT royalties for game assets: an in-game item such as a skin, weapon, card or player-made creation records a royalty rate and receiver; when it is resold through the game's own market the market pays the seller, the item's creator and the studio fee in one transaction; outside marketplaces pay only under their own policy or a contract restriction, and direct wallet transfers pay nothing",
      svg: () => {
        let body = "";
        body += text(80, 236, "Royalties on game items", { size: 46, weight: 700 });
        body += text(80, 292, "paid where the game settles", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 350, "Item contracts, an in-game market and creator\nshares, with the limits of outside\nmarketplaces stated up front.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own contracts + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 300 });
        });
        body += box(760, 150, 380, 120, { title: "Item resold", sub: "Skin, weapon, card or\nplayer-made creation", titleSize: 23, subSize: 17, accent: true });
        body += arrow(950, 274, 950, 324);
        body += box(760, 330, 380, 110, { title: "Game market settles", sub: "Reads the item's royalty", titleSize: 23, subSize: 17 });
        const outs = [
          ["Seller", "Price less shares"],
          ["Creator", "Royalty (ERC-2981)"],
          ["Studio", "Market fee"],
        ];
        outs.forEach(([t, s], i) => {
          const x = 640 + i * 300;
          body += arrow(950, 444, x + 130, 504);
          body += box(x, 510, 270, 110, { title: t, sub: s, titleSize: 22, subSize: 16, top: true });
        });
        body += text(640, 680, "Outside markets: by their policy · Wallet to wallet: nothing", { size: 17, fill: C.muted });
        body += text(640, 716, "Facts checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Where paid
    {
      file: "game-item-royalty-where-paid.webp",
      heading: "Where a Game Item Royalty Is Paid, and Where It Is Not",
      placement: 'H2 "Where a Game Item Royalty Is Paid, and Where It Is Not"',
      alt: "Where a game item royalty is paid, in four places an item can change hands: the game's own market pays it on every trade because the market contract reads the royalty and pays it in the sale; an outside marketplace that enforces creator fees pays it only while the contract is set up for a restriction such as ERC-721C; an outside marketplace with optional fees pays it only if the buyer or seller chooses, since ERC-2981 says payment is voluntary; and a direct transfer between wallets pays nothing because the contract sees no sale price",
      svg: () => {
        let body = "";
        const rows = [
          ["1", "Your in-game market", "Market contract reads the royalty and pays it in the sale", "Always paid", true],
          ["2", "Outside market that enforces", "Only while the contract uses a restriction such as ERC-721C", "Paid if set up", true],
          ["3", "Outside market, optional fees", "ERC-2981 says payment must be voluntary", "Buyer chooses", false],
          ["4", "Direct wallet transfer", "No sale price visible to the contract", "Nothing paid", false],
        ];
        rows.forEach(([n, t, s, tag, good], i) => {
          const y = 230 + i * 118;
          body += numCircle(110, y + 48, n);
          body += rect(160, y, 1020, 96, { r: 12, stroke: good ? C.amber : C.stroke, fill: good ? "#1f2033" : C.card, dash: good ? undefined : "6 5" });
          body += text(190, y + 42, t, { size: 23, weight: 700 });
          body += text(190, y + 76, s, { size: 18, fill: C.muted });
          body += pill(1220, y + 24, tag, { size: 16, w: 300 });
        });
        body += text(80, 742, "The more trading the game settles itself, the more of the royalty it keeps.", { size: 18, fill: C.muted });
        body += text(80, 778, "No contract can take a share of a cash sale made outside the game.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Where a game item royalty is actually paid", body });
      },
    },
    // 3 ─ Three designs
    {
      file: "game-item-royalty-enforcement-designs.webp",
      heading: "Enforcing Royalties: Three Designs and Their Costs",
      placement: 'H2 "Enforcing Royalties: Three Designs and Their Costs"',
      alt: "Three ways to set up a game item contract for royalties: signal only, an open ERC-721 or ERC-1155 with ERC-2981, where the game's market pays and other markets may not, and players lose nothing; approved markets, using the Creator Token Standards ERC-721C or ERC-1155C or a Metaplex Core allowlist, where royalties are paid on markets that honour the restriction and items trade only on approved markets; and game-only trading, where transfers between players run only through the game's market, royalties are paid on every trade and outside marketplaces are not available",
      svg: () => {
        let body = "";
        const cols = [
          ["Signal only", "ERC-2981 on an\nopen ERC-721 / 1155", "Paid on your market,\noptional elsewhere", "Players lose nothing", false],
          ["Approved markets", "ERC-721C / 1155C\nor Core allowlist", "Paid where markets\nhonour the restriction", "Trades only on\napproved markets", false],
          ["Game-only trading", "Transfers only via\nthe game's market", "Paid on\nevery trade", "No outside\nmarketplaces", true],
        ];
        const w = 450, gap = 45;
        cols.forEach(([t, s, paid, cost, accent], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 200, w, 150, { title: t, sub: s, titleSize: 26, subSize: 19, top: true, accent });
          body += rect(x, 380, w, 150, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 24, 420, "Royalty", { size: 17, weight: 700, fill: C.amber });
          body += text(x + 24, 456, paid, { size: 19, fill: C.text, lh: 28 });
          body += rect(x, 560, w, 150, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
          body += text(x + 24, 600, "What players give up", { size: 17, weight: 700, fill: C.muted });
          body += text(x + 24, 636, cost, { size: 19, fill: C.text, lh: 28 });
        });
        body += arrow(110, 760, 1480, 760, {});
        body += text(80, 800, "Most player freedom", { size: 17, fill: C.muted });
        body += text(1520, 800, "Most royalty enforced", { size: 17, fill: C.muted, anchor: "end" });
        return frame({ kicker: K, title: "Royalty income against player freedom", body });
      },
    },
    // 4 ─ Creator shares
    {
      file: "game-ugc-creator-royalty-split.webp",
      heading: "Creator and UGC Revenue Shares",
      placement: 'H2 "Creator and UGC Revenue Shares"',
      alt: "How a creator royalty on a player-made game item is paid: the item type records its creator and royalty rate when first minted, and later owners cannot change it; when the item is resold through the game's market, one transaction pays the seller the price less the shares, the creator's royalty, either to the creator's address or to a splitter contract that divides it among several creators, and the studio's market fee; holders of items never receive a share of game or market revenue, which keeps the item a collectible under the SEC and CFTC release of March 2026",
      svg: () => {
        let body = "";
        const steps = [
          ["Creator makes item", "Rate and receiver fixed\nat first mint"],
          ["Player resells", "Listing shows each\nshare before sale"],
          ["Market settles", "One transaction,\none currency"],
        ];
        const w = 420, gap = 90;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 200, i + 1);
          body += box(x, 230, w, 140, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 0 });
          if (i < 2) body += arrow(x + w + 6, 300, x + w + gap - 6, 300);
        });
        const outs = [
          ["Seller", "Price less royalty and fee"],
          ["Creator or splitter", "ERC-2981 royalty"],
          ["Studio", "Market fee"],
        ];
        outs.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += arrow(1310, 374, x + w / 2, 440);
          body += box(x, 446, w, 110, { title: t, sub: s, titleSize: 23, subSize: 18, top: true });
        });
        body += rect(80, 610, 1440, 150, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 660, "Holders never get a share of revenue", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 702, "A creator royalty goes to the creator, not the holder. Paying holders a cut of\nmarket fees or game revenue would pull items toward investment products.", { size: 18, fill: C.text, lh: 28 });
        return frame({ kicker: K, title: "Paying player creators on every resale", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-nft-game-asset-royalties.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "NFT royalties for game assets: in-game markets, creator shares and ERC-2981",
      svg: () => {
        let body = text(80, 220, "NFT Royalties for", { size: 54, weight: 700 });
        body += text(80, 286, "Game Assets", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "In-game markets, creator shares, ERC-2981", { size: 22, fill: C.muted });
        ["In-game market", "UGC creators", "ERC-721C", "Store rules", "Rate setting"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
