import {
  C,
  frame,
  box,
  arrow,
  text,
  timeline,
  pill,
  rect,
  path,
  numCircle,
  linesOf,
} from "../lib.mjs";

const K = "NFT Development Company";

/* ---------- local helpers ---------- */

/** Small line icons drawn inside a (s x s) square at x,y. */
function icon(kind, x, y, s = 64) {
  const st = `stroke="${C.amber}" stroke-width="2.5" fill="none" stroke-linejoin="round" stroke-linecap="round"`;
  const m = s / 64;
  const X = (v) => x + v * m,
    Y = (v) => y + v * m;
  if (kind === "ticket")
    return (
      `<path d="M${X(4)},${Y(14)} H${X(60)} V${Y(26)} A${6 * m},${6 * m} 0 0 0 ${X(60)},${Y(38)} V${Y(50)} H${X(4)} V${Y(38)} A${6 * m},${6 * m} 0 0 0 ${X(4)},${Y(26)} Z" ${st}/>` +
      `<line x1="${X(42)}" y1="${Y(16)}" x2="${X(42)}" y2="${Y(48)}" stroke="${C.amber}" stroke-width="2" stroke-dasharray="3 4"/>` +
      `<line x1="${X(14)}" y1="${Y(28)}" x2="${X(34)}" y2="${Y(28)}" ${st}/>` +
      `<line x1="${X(14)}" y1="${Y(37)}" x2="${X(28)}" y2="${Y(37)}" ${st}/>`
    );
  if (kind === "member")
    return (
      `<rect x="${X(4)}" y="${Y(12)}" width="${56 * m}" height="${40 * m}" rx="${6 * m}" ${st}/>` +
      `<circle cx="${X(20)}" cy="${Y(28)}" r="${6 * m}" ${st}/>` +
      `<path d="M${X(10)},${Y(44)} Q${X(20)},${Y(34)} ${X(30)},${Y(44)}" ${st}/>` +
      `<line x1="${X(36)}" y1="${Y(26)}" x2="${X(52)}" y2="${Y(26)}" ${st}/>` +
      `<line x1="${X(36)}" y1="${Y(35)}" x2="${X(48)}" y2="${Y(35)}" ${st}/>`
    );
  if (kind === "game")
    return (
      `<path d="M${X(32)},${Y(6)} L${X(56)},${Y(24)} L${X(32)},${Y(58)} L${X(8)},${Y(24)} Z" ${st}/>` +
      `<path d="M${X(8)},${Y(24)} H${X(56)} M${X(22)},${Y(24)} L${X(32)},${Y(6)} L${X(42)},${Y(24)} L${X(32)},${Y(58)} L${X(22)},${Y(24)}" ${st}/>`
    );
  if (kind === "art")
    return (
      `<rect x="${X(6)}" y="${Y(8)}" width="${52 * m}" height="${48 * m}" rx="${4 * m}" ${st}/>` +
      `<circle cx="${X(42)}" cy="${Y(22)}" r="${5 * m}" ${st}/>` +
      `<path d="M${X(10)},${Y(50)} L${X(26)},${Y(30)} L${X(36)},${Y(42)} L${X(42)},${Y(36)} L${X(54)},${Y(50)}" ${st}/>`
    );
  if (kind === "contract")
    return (
      `<path d="M${X(12)},${Y(4)} H${X(42)} L${X(54)},${Y(16)} V${Y(60)} H${X(12)} Z" ${st}/>` +
      `<path d="M${X(42)},${Y(4)} V${Y(16)} H${X(54)}" ${st}/>` +
      `<path d="M${X(24)},${Y(30)} L${X(18)},${Y(38)} L${X(24)},${Y(46)} M${X(42)},${Y(30)} L${X(48)},${Y(38)} L${X(42)},${Y(46)}" ${st}/>`
    );
  return "";
}

/** Bulleted list; returns { s, y } with y = baseline after the last item. */
function bullets(x, y, w, items, o = {}) {
  const size = o.size ?? 17;
  const lh = size * 1.32;
  let s = "";
  let cy = y;
  items.forEach((it) => {
    s += `<circle cx="${x + 5}" cy="${cy - size * 0.33}" r="4" fill="${o.dot ?? C.amber}"/>`;
    s += text(x + 20, cy, it, {
      size,
      maxWidth: w - 20,
      fill: o.fill ?? C.text,
      lh,
    });
    cy += linesOf(it, w - 20, size) * lh + (o.gap ?? 12);
  });
  return { s, y: cy };
}

const muteBox = (x, y, w, h, o = {}) =>
  box(x, y, w, h, { fill: "rgba(21,31,54,0.55)", ...o });

/* ---------- hero / OG artwork: one contract, four uses ---------- */

function contractHub(cx, cy, o = {}) {
  const sc = o.scale ?? 1;
  const cw = 330 * sc,
    ch = 170 * sc;
  const uses = [
    ["ticket", "Event ticket", "Admitted by the venue scanner"],
    ["member", "Membership card", "Unlocks members-only content"],
    ["game", "Game item", "Shown in the player's inventory"],
    ["art", "Artwork", "Provable original and provenance"],
  ];
  const uw = (o.uw ?? 330) * sc,
    uh = (o.uh ?? 118) * sc;
  const dx = (o.dx ?? 250) * sc,
    dy = (o.dy ?? 230) * sc;
  const pos = [
    [cx - dx, cy - dy],
    [cx + dx, cy - dy],
    [cx - dx, cy + dy],
    [cx + dx, cy + dy],
  ];
  let s = "";
  // connectors
  pos.forEach(([px, py]) => {
    const sy = py < cy ? cy - ch / 2 : cy + ch / 2;
    const ey = py < cy ? py + uh / 2 : py - uh / 2;
    s += `<path d="M${px},${ey} L${px},${(sy + ey) / 2} L${cx + (px < cx ? -60 : 60) * sc},${(sy + ey) / 2} L${cx + (px < cx ? -60 : 60) * sc},${sy}" stroke="${C.amberSoft}" stroke-width="2.2" fill="none" stroke-dasharray="6 6" stroke-opacity="0.8"/>`;
    s += `<circle cx="${cx + (px < cx ? -60 : 60) * sc}" cy="${sy}" r="5" fill="${C.amber}"/>`;
  });
  // contract
  s += rect(cx - cw / 2, cy - ch / 2, cw, ch, {
    fill: "#1f2033",
    stroke: C.amber,
    sw: 2,
    r: 18,
    filter: "glow",
  });
  s += icon("contract", cx - cw / 2 + 22 * sc, cy - 32 * sc, 64 * sc);
  s += text(cx - cw / 2 + 102 * sc, cy - 30 * sc, "ONE SMART CONTRACT", {
    size: 13 * Math.max(sc, 0.95),
    weight: 700,
    fill: C.amber,
    ls: 2,
  });
  s += text(cx - cw / 2 + 102 * sc, cy + 4 * sc, "Token ID → wallet", {
    size: 23 * sc,
    weight: 700,
  });
  s += text(cx - cw / 2 + 102 * sc, cy + 34 * sc, "ERC-721 · ERC-1155", {
    size: 16 * Math.max(sc, 0.95),
    fill: C.muted,
  });
  // use cards
  uses.forEach(([ic, t, d], i) => {
    const [px, py] = pos[i];
    const x = px - uw / 2,
      y = py - uh / 2;
    s += rect(x, y, uw, uh, { fill: C.card, r: 16 });
    s += icon(ic, x + 20 * sc, py - 28 * sc, 56 * sc);
    s += text(x + 92 * sc, py - (o.compact ? -6 : 6) * sc, t, {
      size: (o.compact ? 19 : 21) * sc,
      weight: 600,
    });
    if (!o.compact)
      s += text(x + 92 * sc, py + 22 * sc, d, {
        size: 15.5 * sc,
        fill: C.muted,
      });
  });
  return s;
}

/* ---------- page ---------- */

export default {
  slug: "nft-development-company",
  contentDir: "nft-development-company-seo",
  images: [
    /* 1. HERO */
    {
      file: "nft-development-company-hero.webp",
      placement: "Hero",
      alt: "NFT development use cases: one smart contract powering an event ticket, membership card, game item and artwork",
      svg: () => {
        let body = "";
        body += text(80, 250, "NFTs that do", { size: 42, weight: 700 });
        body += text(80, 302, "something", {
          size: 42,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          350,
          "One contract records who owns each token. Your apps decide what that ownership unlocks.",
          { size: 19, fill: C.muted, maxWidth: 470, lh: 27 },
        );
        [
          ["Smart contracts", "ERC-721, ERC-721A, ERC-1155"],
          ["Minting & marketplaces", "Drops, claims, listings, auctions"],
          ["Metadata & wallets", "Durable storage, email login"],
        ].forEach(([t, d], i) => {
          const y = 470 + i * 104;
          body += numCircle(104, y + 30, i + 1, { r: 20 });
          body += text(140, y + 26, t, { size: 21, weight: 600 });
          body += text(140, y + 52, d, { size: 16.5, fill: C.muted });
        });
        body += contractHub(1080, 500);
        return frame({
          kicker: K,
          title: "One NFT, four real jobs",
          body,
        });
      },
    },

    /* 2. WHAT IS NFT DEVELOPMENT */
    {
      file: "how-nft-works-contract-mint-metadata-transfer.webp",
      placement: '"What Is NFT Development?" (H2), after the "How it works in practice" list',
      alt: "How an NFT works in five steps: deploy contract, mint, attach metadata, transfer, and apps read ownership",
      w: 1600,
      h: 700,
      svg: () => {
        const steps = [
          [
            "Deploy the contract",
            "Sets the rules: max supply, who can mint, mint price, whether tokens can transfer",
          ],
          [
            "Mint",
            "Creates a token ID and assigns it to a wallet. The event is recorded permanently",
          ],
          [
            "Attach metadata",
            "A small JSON file with name, image and attributes, linked from the contract",
          ],
          [
            "Transfer",
            "Ownership moves between wallets. Anyone can verify the owner and full history",
          ],
          [
            "Apps read ownership",
            "Unlock members-only content, admit a ticket holder, show a player's items",
          ],
        ].map(([title, sub], i) => ({ title, sub, accent: i === 4 }));
        let body = timeline(steps, { y: 250, cardH: 230, top: true });
        body += rect(80, 576, 1240, 64, {
          fill: "rgba(245,165,36,0.06)",
          stroke: "rgba(245,165,36,0.45)",
          r: 14,
        });
        body += text(
          106,
          615,
          "The chain proves who holds a token. It doesn't prove the real-world item exists, so design that link carefully.",
          { size: 17.5, fill: C.text },
        );
        return frame({
          h: 700,
          kicker: K,
          title: "How an NFT works, from contract to application",
          body,
        });
      },
    },

    /* 3. STANDARDS */
    {
      file: "nft-token-standards-erc721-erc1155-erc2981-comparison.webp",
      placement: '"Choosing the Right NFT Standard" (H3)',
      alt: "Comparison of NFT standards ERC-721, ERC-721A, ERC-1155, ERC-2981 and soulbound ERC-5192 with best uses",
      svg: () => {
        const rows = [
          [
            "ERC-721",
            "The original NFT standard. Every token is unique and tracked individually",
            "1-of-1 art, profile-picture collections, certificates, numbered tickets",
          ],
          [
            "ERC-721A",
            "An ERC-721 implementation, not a separate standard. Minting several tokens in one transaction is much cheaper",
            "Large drops where buyers mint multiples. Some later transfers cost slightly more",
          ],
          [
            "ERC-1155",
            "Multi-token standard. One contract holds many token types, unique or in quantities, with batch transfers",
            "Game items, editions, ticket tiers (GA / VIP), loyalty tiers",
          ],
          [
            "ERC-2981",
            "Royalty information only. Marketplaces can ask what royalty to pay and to whom",
            "Any collection signalling creator royalties. Payment is voluntary",
          ],
          [
            "Soulbound (ERC-5192)",
            "Tokens that can't be transferred once issued",
            "Credentials, course certificates, non-resellable memberships",
          ],
        ];
        const x0 = 80,
          c1 = 300,
          c2 = 600;
        let body = "";
        body += text(x0 + 24, 188, "STANDARD", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(x0 + c1 + 24, 188, "WHAT IT IS", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(x0 + c1 + c2 + 24, 188, "BEST FOR", {
          size: 13,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        rows.forEach(([name, what, best], r) => {
          const y = 204 + r * 100;
          body += rect(x0, y, 1440, 90, {
            fill: r % 2 ? "rgba(21,31,54,0.35)" : "rgba(21,31,54,0.75)",
            stroke: r === 3 ? "rgba(245,165,36,0.35)" : "transparent",
            r: 12,
          });
          body += text(x0 + 24, y + 52, name, {
            size: name.length > 10 ? 19 : 23,
            weight: 700,
            fill: C.amber,
          });
          body += text(x0 + c1 + 24, y + 45, what, {
            size: 16.5,
            maxWidth: c2 - 48,
            vcenter: true,
            lh: 22,
          });
          body += text(x0 + c1 + c2 + 24, y + 45, best, {
            size: 16.5,
            maxWidth: 1440 - c1 - c2 - 48,
            vcenter: true,
            fill: C.muted,
            lh: 22,
          });
        });
        // rule of thumb
        body += text(x0, 736, "RULE OF THUMB", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ["ERC-721", "every item is one of a kind"],
          ["ERC-1155", "categories or quantities of items"],
          ["Soulbound", "proves something; must not be sold"],
        ].forEach(([s1, s2], i) => {
          const x = x0 + i * 420;
          body += box(x, 752, 400, 70, {
            title: s1,
            sub: s2,
            titleSize: 18,
            subSize: 15.5,
            align: "left",
            pad: 20,
            accent: i === 0,
          });
        });
        return frame({
          kicker: K,
          title: "Choosing the right NFT standard",
          body,
        });
      },
    },

    /* 4. ROYALTIES */
    {
      file: "nft-royalties-erc2981-vs-enforced-royalty-models.webp",
      placement: '"Royalties: What Code Can and Can\'t Do" (H3)',
      alt: "NFT royalty models compared: ERC-2981 signal only, transfer-restricting contracts, and your own marketplace",
      svg: () => {
        const cols = [
          {
            k: "SIGNALS ONLY",
            t: "ERC-2981 royalty info",
            items: [
              "Contract reports the royalty amount and who receives it",
              "The standard says payment is voluntary",
              "Marketplaces that don't implement it pay nothing",
              "Wallet-to-wallet transfers involve no sale at all",
            ],
            v: "Not enforced",
            col: C.red,
          },
          {
            k: "ENFORCED ON COMPATIBLE MARKETPLACES",
            t: "Transfer-restricting designs",
            items: [
              "e.g. Limit Break's ERC721-C",
              "Compatible marketplaces enforce creator earnings",
              "OpenSea currently enforces fees for these",
              "Trade-off: restricting which apps move tokens can block legitimate uses",
            ],
            v: "Enforced, with trade-offs",
            col: C.amber,
          },
          {
            k: "FULLY IN YOUR CONTROL",
            t: "Primary sales & your own marketplace",
            items: [
              "Primary sale proceeds are set by your contract",
              "Royalties on your platform's secondary trades can be enforced in its contracts",
            ],
            v: "Enforceable",
            col: C.green,
          },
        ];
        let body = "";
        // control axis
        body += text(80, 196, "LESS CONTROL", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(1520, 196, "MORE CONTROL", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
          anchor: "end",
        });
        body += arrow(220, 191, 1370, 191, { color: C.muted, sw: 2, dash: "4 6" });
        const w = 460,
          g = 30;
        cols.forEach((c, i) => {
          const x = 80 + i * (w + g),
            y = 220,
            h = 500;
          body += rect(x, y, w, h, {
            fill: i === 2 ? "#1d2034" : "rgba(21,31,54,0.7)",
            stroke: i === 2 ? C.amber : C.stroke,
            sw: i === 2 ? 2 : 1.5,
            r: 18,
          });
          body += text(x + 28, y + 42, c.k, {
            size: 12.5,
            weight: 700,
            fill: c.col,
            ls: 1.5,
          });
          body += text(x + 28, y + 80, c.t, {
            size: 23,
            weight: 700,
            maxWidth: w - 56,
            lh: 29,
          });
          const tl = linesOf(c.t, w - 56, 23);
          body += bullets(x + 28, y + 128 + (tl - 1) * 29, w - 56, c.items, {
            size: 17,
            gap: 14,
          }).s;
          // verdict
          body += `<rect x="${x + 28}" y="${y + h - 76}" width="${w - 56}" height="50" rx="25" fill="${c.col === C.red ? "rgba(248,113,113,0.12)" : c.col === C.green ? "rgba(52,211,153,0.12)" : C.amberDim}" stroke="${c.col}" stroke-opacity="0.6"/>`;
          body += text(x + w / 2, y + h - 45, c.v, {
            size: 18,
            weight: 700,
            fill: c.col,
            anchor: "middle",
          });
        });
        body += rect(80, 744, 1240, 72, {
          fill: "rgba(245,165,36,0.06)",
          stroke: "rgba(245,165,36,0.45)",
          r: 14,
        });
        body += text(
          106,
          787,
          "Most major marketplaces made creator fees optional after OpenSea retired its enforcement tool in 2023–2024.",
          { size: 17.5 },
        );
        return frame({
          kicker: K,
          title: "NFT royalties: what code can and can't guarantee",
          body,
        });
      },
    },

    /* 5. MINTING + GENERATIVE PIPELINE */
    {
      file: "nft-generative-collection-minting-delayed-reveal-pipeline.webp",
      placement: '"NFT Minting and Collection Development" (H2), near "Delayed reveal, done verifiably"',
      alt: "Generative NFT collection pipeline from layered artwork and rarity report to allowlist mint and verifiable reveal",
      svg: () => {
        const row1 = [
          ["Layered artwork", "Rarity weights you control"],
          ["Combine layers", "Duplicates rejected"],
          ["Generate in bulk", "Images and metadata"],
          ["Rarity report", "Reviewed before anything is minted"],
          ["Upload", "To decentralized storage"],
          ["Provenance fingerprint", "Published before the mint", true],
        ];
        const row2 = [
          ["Allowlist phase", "Early supporters, per-wallet limits"],
          ["Public sale", "Its own price and schedule"],
          ["Placeholder minted", "Real artwork not shown yet"],
          ["Verifiable randomness", "e.g. Chainlink VRF maps tokens to artwork", true],
          ["Reveal", "The real artwork appears"],
          ["Freeze metadata", "Visible on-chain where permanence is promised"],
        ];
        const w = 210,
          g = 36,
          h = 150;
        const cx = (i) => 80 + i * (w + g) + w / 2;
        let body = "";
        const drawRow = (items, y, label) => {
          body += text(80, y - 18, label, {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          });
          items.forEach(([t, d, acc], i) => {
            const x = 80 + i * (w + g);
            body += box(x, y, w, h, {
              title: t,
              sub: d,
              titleSize: 19,
              subSize: 15.5,
              pad: 14,
              accent: acc,
            });
            if (i < items.length - 1)
              body += arrow(x + w + 3, y + h / 2, x + w + g - 3, y + h / 2, {
                sw: 2.2,
              });
          });
        };
        drawRow(row1, 220, "1 · BEFORE THE MINT");
        drawRow(row2, 500, "2 · THE DROP AND THE REVEAL");
        // connector row1 end -> row2 start
        body += path(
          [
            [cx(5), 374],
            [cx(5), 418],
            [cx(0), 418],
            [cx(0), 496],
          ],
          { sw: 2.2 },
        );
        // guarantees strip
        [
          [
            "Supply enforced by the contract",
            "No one can mint beyond the maximum, including the team",
          ],
          [
            "Testnet rehearsal first",
            "Collection pages, images and traits checked before mainnet",
          ],
          [
            "Admin pause",
            "Each phase can be paused in an emergency",
          ],
        ].forEach(([t, d], i) => {
          body += muteBox(80 + i * 420, 700, 400, 104, {
            title: t,
            sub: d,
            titleSize: 18.5,
            subSize: 15.5,
            align: "left",
            pad: 22,
            stroke: "rgba(52,211,153,0.45)",
          });
        });
        return frame({
          kicker: K,
          title: "Generative collection and verifiable delayed reveal",
          body,
        });
      },
    },

    /* 6. MARKETPLACE ARCHITECTURE */
    {
      file: "nft-marketplace-architecture.webp",
      placement: '"NFT Marketplace Development" (H2)',
      alt: "NFT marketplace architecture with wallet, frontend, API, order book, indexer, smart contracts, cache, search and admin",
      svg: () => {
        let body = "";
        const y = 228,
          h = 168,
          w = 310;
        const xs = [80, 457, 834, 1210];
        const main = [
          {
            k: "USER",
            t: "Wallet + frontend",
            s: "Browser, mobile and embedded wallets; approvals explained in plain language",
          },
          {
            k: "OFF-CHAIN",
            t: "API",
            s: "Listings, offers, collection pages, creator and collector profiles",
          },
          {
            k: "OFF-CHAIN",
            t: "Order book + indexer",
            s: "Signed orders stored; contract events ingested, reorgs handled",
          },
          {
            k: "ON-CHAIN",
            t: "Marketplace + NFT contracts",
            s: "Fixed price, English and Dutch auctions, offers, fees, royalty payouts",
            acc: true,
          },
        ];
        main.forEach((m, i) =>
          (body += box(xs[i], y, w, h, {
            kicker: m.k,
            title: m.t,
            sub: m.s,
            titleSize: 21,
            subSize: 15.5,
            accent: m.acc,
            pad: 18,
          })),
        );
        body += arrow(xs[0] + w + 3, y + 62, xs[1] - 3, y + 62, {
          label: "requests",
        });
        body += arrow(xs[1] + w + 3, y + 62, xs[2] - 3, y + 62, {
          label: "queries",
        });
        body += arrow(xs[3] - 3, y + 112, xs[2] + w + 3, y + 112, {
          color: C.muted,
          dash: "6 5",
          label: "contract events",
          ly: 24,
        });
        // settlement path over the top
        body += path(
          [
            [xs[0] + w / 2, y - 2],
            [xs[0] + w / 2, 196],
            [xs[3] + w / 2, 196],
            [xs[3] + w / 2, y - 4],
          ],
          { sw: 2.2 },
        );
        body += rect(640, 180, 320, 32, { fill: C.bg2, stroke: "transparent", r: 8 });
        body += text(800, 202, "wallet signs settlement on-chain", {
          size: 15.5,
          weight: 600,
          fill: C.amber,
          anchor: "middle",
        });
        // side services
        const sy = 470,
          sh = 140;
        const side = [
          [
            xs[1],
            "Admin + moderation",
            "Verification, delisting, user reports, fees, featured collections, analytics",
          ],
          [
            xs[2],
            "Metadata + media cache",
            "Fetches and caches media; refreshes items when metadata changes",
          ],
          [
            xs[3],
            "Search engine",
            "Trait filters, rarity sorting, price and activity history",
          ],
        ];
        side.forEach(([x, t, s]) => {
          body += muteBox(x, sy, w, sh, {
            title: t,
            sub: s,
            titleSize: 19.5,
            subSize: 15.5,
            pad: 18,
            dash: "7 6",
          });
        });
        body += arrow(xs[1] + w / 2, y + h + 3, xs[1] + w / 2, sy - 3, {
          both: true,
          color: C.muted,
          sw: 2,
        });
        body += arrow(xs[2] + w / 2, y + h + 3, xs[2] + w / 2, sy - 3, {
          color: C.muted,
          sw: 2,
        });
        body += path(
          [
            [xs[2] + w / 2 + 40, y + h + 2],
            [xs[2] + w / 2 + 40, 432],
            [xs[3] + w / 2, 432],
            [xs[3] + w / 2, sy - 3],
          ],
          { color: C.muted, sw: 2 },
        );
        body += text(xs[3] + w / 2 + 12, 452, "feeds", {
          size: 15,
          fill: C.muted,
        });
        body += box(80, sy, w, sh, {
          title: "Why an indexer?",
          sub: "A marketplace can't ask the chain for “all listings under 0.1 ETH with this trait”",
          titleSize: 19,
          subSize: 15.5,
          align: "left",
          pad: 20,
          fill: "rgba(245,165,36,0.06)",
          stroke: "rgba(245,165,36,0.45)",
        });
        // order lifecycle strip
        body += text(80, 668, "OFF-CHAIN ORDERS, ON-CHAIN SETTLEMENT", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const steps = [
          "Seller signs a listing (no gas)",
          "Order kept off-chain",
          "Buyer accepts; sale settles on-chain",
          "Royalty capped; fees and payouts sent",
        ];
        const sw2 = 330,
          sg = 40;
        steps.forEach((st, i) => {
          const x = 80 + i * (sw2 + sg);
          body += rect(x, 688, sw2, 70, { fill: C.card, r: 35 });
          body += numCircle(x + 36, 723, i + 1, { r: 17 });
          body += text(x + 66, 723, st, {
            size: 16.5,
            weight: 500,
            maxWidth: sw2 - 84,
            vcenter: true,
            lh: 20,
          });
          if (i < steps.length - 1)
            body += arrow(x + sw2 + 4, 723, x + sw2 + sg - 4, 723, { sw: 2 });
        });
        body += text(80, 800, "Seaport, OpenSea's open-source protocol, works this way. Royalty amounts are capped so a malicious NFT contract can't take the buyer's payment.", {
          size: 15.5,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "How a custom NFT marketplace fits together",
          body,
        });
      },
    },

    /* 7. METADATA + STORAGE */
    {
      file: "nft-metadata-storage-flow-ipfs-arweave.webp",
      placement: '"NFT Metadata and Storage" (H2)',
      alt: "How NFT metadata links from the smart contract to JSON and media, with IPFS, Arweave, on-chain and server storage",
      svg: () => {
        let body = "";
        const y = 188,
          h = 168;
        // 1 contract
        body += box(80, y, 300, h, {
          kicker: "ON-CHAIN",
          title: "NFT smart contract",
          sub: "Stores a short link for each token",
          titleSize: 21,
          subSize: 15.5,
          accent: true,
        });
        // 2 token URI
        body += rect(460, y, 300, h, { r: 14 });
        body += text(610, y + 42, "TOKEN URI", {
          size: 13,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        body += rect(480, y + 62, 260, 38, { fill: C.bg1, r: 8 });
        body += text(610, y + 87, "ipfs://<CID>/42.json", {
          size: 16,
          mono: true,
          anchor: "middle",
          fill: C.green,
        });
        body += text(610, y + 134, "or an Arweave link", {
          size: 15.5,
          fill: C.muted,
          anchor: "middle",
        });
        // 3 JSON
        body += rect(840, y, 320, h, { r: 14 });
        body += text(860, y + 30, "JSON METADATA", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ['"name"', ': "…"'],
          ['"description"', ': "…"'],
          ['"attributes"', ": [ … ]"],
          ['"image"', ': "ipfs://…"'],
        ].forEach(([k, v], i) => {
          body += text(864, y + 62 + i * 26, k, {
            size: 16,
            mono: true,
            fill: C.blue,
          });
          body += text(
            864 + k.length * 9.2,
            y + 62 + i * 26,
            v,
            { size: 16, mono: true, fill: C.muted },
          );
        });
        // 4 media
        body += box(1240, y, 280, h, {
          kicker: "MEDIA",
          title: "Image or media",
          sub: "What wallets and marketplaces display",
          titleSize: 21,
          subSize: 15.5,
        });
        body += arrow(383, y + h / 2, 457, y + h / 2);
        body += arrow(763, y + h / 2, 837, y + h / 2);
        body += arrow(1163, y + h / 2, 1237, y + h / 2);
        body += text(
          800,
          y + h + 36,
          "Marketplaces and wallets follow these links to display the NFT",
          { size: 16.5, fill: C.muted, anchor: "middle", italic: true },
        );
        // storage options
        body += text(80, 432, "WHERE THE FILES LIVE", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const opts = [
          {
            t: "IPFS",
            how: "Addressed by a content fingerprint (CID); changed content gets a new address",
            plus: "Tamper-evident, widely supported, low cost",
            minus: "Available only while pinned: plan redundant pinning",
            def: true,
          },
          {
            t: "Arweave",
            how: "Pay once into an endowment that funds long-term storage",
            plus: "Designed for permanence, no pinning bills",
            minus: "Higher one-time cost; permanence is economic, not legal",
            def: true,
          },
          {
            t: "Fully on-chain",
            how: "Metadata, sometimes an SVG image, stored inside the contract",
            plus: "Most durable: lives as long as the chain",
            minus: "Expensive gas; small or generative art only",
          },
          {
            t: "Own servers / cloud",
            how: "Standard web hosting",
            plus: "Cheap and easy to update",
            minus: "Breaks if the server, domain or company goes away",
            bad: true,
          },
        ];
        const cw = 345,
          cg = 20,
          cy = 450,
          ch = 360;
        opts.forEach((o, i) => {
          const x = 80 + i * (cw + cg);
          body += rect(x, cy, cw, ch, {
            fill: o.def ? "#1b2238" : "rgba(21,31,54,0.6)",
            stroke: o.def ? "rgba(245,165,36,0.6)" : o.bad ? "rgba(248,113,113,0.5)" : C.stroke,
            r: 16,
          });
          body += text(x + 24, cy + 46, o.t, { size: 24, weight: 700 });
          if (o.def)
            body += pill(x + cw - 24 - 110, cy + 22, "OUR DEFAULT", {
              size: 12,
              w: 110,
            });
          body += text(x + 24, cy + 84, o.how, {
            size: 16,
            maxWidth: cw - 48,
            fill: C.muted,
            lh: 22,
          });
          body += text(x + 24, cy + 186, "STRENGTH", {
            size: 12.5,
            weight: 700,
            fill: C.green,
            ls: 2,
          });
          body += text(x + 24, cy + 212, o.plus, {
            size: 16.5,
            maxWidth: cw - 48,
            lh: 22,
          });
          body += text(x + 24, cy + 274, "TRADE-OFF", {
            size: 12.5,
            weight: 700,
            fill: C.red,
            ls: 2,
          });
          body += text(x + 24, cy + 300, o.minus, {
            size: 16.5,
            maxWidth: cw - 48,
            lh: 22,
          });
        });
        return frame({
          kicker: K,
          title: "How NFT metadata and media are stored",
          body,
        });
      },
    },

    /* 8. UX / ONBOARDING */
    {
      file: "nft-onboarding-email-login-gasless-minting.webp",
      placement: '"NFT User Experience: Built for People Who Don\'t Own Crypto Yet" (H2)',
      alt: "NFT onboarding compared: wallet, seed phrase and ETH versus email login, embedded wallet and gasless minting",
      svg: () => {
        let body = "";
        const w = 300,
          g = 46;
        const xOf = (i) => 80 + i * (w + g);
        // lane A
        body += text(80, 196, "THE USUAL CRYPTO ONBOARDING", {
          size: 14,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        ["Install a crypto wallet", "Write down a seed phrase", "Buy ETH"].forEach(
          (t, i) => {
            body += muteBox(xOf(i), 214, w, 96, {
              title: t,
              titleSize: 19.5,
              titleFill: C.muted,
            });
            body += arrow(xOf(i) + w + 3, 262, xOf(i + 1) - 3, 262, {
              color: C.muted,
              sw: 2,
            });
          },
        );
        body += box(xOf(3), 214, 336, 96, {
          title: "Loses most customers",
          sub: "Most don't have a crypto wallet",
          titleSize: 20,
          subSize: 15.5,
          titleFill: C.red,
          stroke: "rgba(248,113,113,0.6)",
          fill: "#1d1a2a",
        });
        // lane B
        body += text(80, 382, "OUR DEFAULT: WALLET SETUP IS OPTIONAL", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        const b = [
          ["Email or social login", "Signs up like any other app"],
          [
            "Embedded wallet created",
            "Behind the scenes, e.g. with Magic or Privy",
          ],
          [
            "Gasless mint or claim",
            "Fees sponsored via ERC-4337 paymasters; no crypto needed",
          ],
          [
            "Use the NFT in your app",
            "Show a ticket QR code or redeem a reward",
          ],
        ];
        b.forEach(([t, s], i) => {
          const x = xOf(i);
          const ww = i === 3 ? 336 : w;
          body += box(x, 400, ww, 160, {
            title: t,
            sub: s,
            titleSize: 20.5,
            subSize: 16,
            accent: i === 3,
            kicker: `STEP ${i + 1}`,
          });
          if (i < 3)
            body += arrow(x + w + 3, 480, xOf(i + 1) - 3, 480, { sw: 2.5 });
        });
        // extras
        body += text(80, 628, "ALSO PART OF THE STANDARD APPROACH", {
          size: 14,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += muteBox(80, 646, 460, 150, {
          title: "Existing wallets supported too",
          sub: "MetaMask, Coinbase Wallet and mobile wallets through WalletConnect",
          titleSize: 19.5,
          subSize: 16,
          align: "left",
          pad: 24,
        });
        body += muteBox(570, 646, 460, 150, {
          title: "Fee estimate before signing",
          sub: "Plus a preview of what the customer will receive. Card payments where allowed",
          titleSize: 19.5,
          subSize: 16,
          align: "left",
          pad: 24,
        });
        body += muteBox(1060, 646, 460, 150, {
          title: "Clear transaction states",
          titleSize: 19.5,
          align: "left",
          pad: 24,
          top: true,
        });
        [
          ["Pending", C.blue, "rgba(96,165,250,0.12)", 104],
          ["Confirmed", C.green, "rgba(52,211,153,0.12)", 124],
          ["Failed", C.red, "rgba(248,113,113,0.12)", 92],
        ].forEach(([l, col, fill, pw], i) => {
          const px = 1084 + [0, 118, 256][i];
          body += pill(px, 704, l, { size: 14, color: col, fill, w: pw });
        });
        body += text(1084, 772, "Plain-language errors, no silent spinners", {
          size: 15.5,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "NFT onboarding for people who don't own crypto",
          body,
        });
      },
    },

    /* 9. PROCESS */
    {
      file: "nft-development-process.webp",
      placement: '"Our NFT Development Process" (H2)',
      alt: "Ten-step NFT development process from discovery and token-standard selection to deployment and maintenance",
      w: 1600,
      h: 760,
      svg: () => {
        const steps = [
          ["Discovery & requirements", "What should the NFT do? How will customers join?"],
          ["Product & architecture", "On-chain vs off-chain, user journeys, integrations"],
          ["Chain & token standard", "Network, standard, royalty and transfer model"],
          ["Smart contracts", "Tests written alongside; roles and limits documented"],
          ["Frontend & backend", "Built in parallel against testnet contracts"],
          ["Metadata & storage", "IPFS / Arweave, pinning, reveal and freeze plan"],
          ["Wallets & marketplaces", "Embedded wallets, gasless claims, listings"],
          ["Testing & security", "Unit, fuzz, invariant tests; testnet load rehearsal"],
          ["Deployment", "Verified source, multisig handover, launch support"],
          ["Monitoring & upkeep", "Contracts, storage, updates, compatibility", true],
        ].map(([title, sub, accent]) => ({ title, sub, accent }));
        let body = timeline(steps, { y: 440, alternate: true });
        body += text(
          80,
          712,
          "Timelines depend on scope. You get a schedule built from your requirements after discovery.",
          { size: 16.5, fill: C.muted },
        );
        return frame({
          h: 760,
          kicker: K,
          title: "Our ten-step NFT development process",
          body,
        });
      },
    },

    /* 10. OG */
    {
      file: "og-nft-development-company.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "NFT development company: smart contracts, minting, marketplaces and utility NFTs by ClickMasters",
      svg: () => {
        let body = text(80, 236, "NFT Development", { size: 56, weight: 700 });
        body += text(80, 304, "Company", {
          size: 56,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 360, "Contracts · Minting · Marketplaces", {
          size: 22,
          fill: C.muted,
        });
        body += text(80, 392, "Tickets · Memberships · Game items", {
          size: 22,
          fill: C.muted,
        });
        ["ERC-721", "ERC-1155", "Utility NFTs"].forEach(
          (l, i) =>
            (body += box(80 + i * 168, 440, 154, 60, {
              title: l,
              titleSize: 18,
              accent: i === 2,
            })),
        );
        body += contractHub(905, 360, {
          scale: 0.7,
          uw: 300,
          uh: 96,
          dx: 220,
          dy: 220,
          compact: true,
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain",
          body,
        });
      },
    },
  ],
};
