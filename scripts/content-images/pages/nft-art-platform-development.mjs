import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "NFT Art Platform Development";

export default {
  slug: "nft-art-platform-development",
  contentDir: "nft-art-platform-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "nft-art-platform-development-overview.webp",
      placement: "Hero",
      alt: "NFT art platform development for artists, galleries and museums: six products — curated drops and editions, generative and on-chain art, auctions and fixed-price sales, certificates for physical works, consignment and splits, and collector accounts behind an email login — designed so the art, the records and the artist's control survive if the platform closes",
      svg: () => {
        let body = "";
        body += text(80, 236, "Art that outlives", { size: 50, weight: 700 });
        body += text(80, 296, "the platform", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Curated drops, generative art, auctions and\ncertificates for physical works, with storage\nand contracts the artist or gallery controls.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Curated drops", "Editions and 1/1s\nyou select"],
          ["Generative art", "Script and seed\nstored on-chain"],
          ["Auctions + sales", "Artist's share paid\nat settlement"],
          ["Physical works", "Tagged, witnessed\ncertificate records"],
          ["Consignment", "Artist, gallery and\nconsignor splits"],
          ["Collector accounts", "Email login, exit to\nown wallet"],
        ];
        b.forEach(([t, s], i) => {
          const x = 700 + (i % 2) * 420;
          const y = 160 + Math.floor(i / 2) * 170;
          body += box(x, y, 390, 148, { title: t, sub: s, titleSize: 23, subSize: 17, accent: i === 0 });
        });
        body += text(700, 700, "Facts checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Royalty levels
    {
      file: "nft-art-royalty-enforcement-levels.webp",
      heading: "Royalties and Resale Rights: What a Platform Can Enforce",
      placement: 'H2 "Royalties and Resale Rights: What a Platform Can Enforce"',
      alt: "Four levels of artist royalties on an NFT art platform: primary sale splits paid to artist, gallery and collaborators in the same transaction, always enforced; resale royalties on the platform's own marketplace, enforced by reading ERC-2981 at settlement; royalties on other marketplaces, only requested because ERC-2981 is voluntary and OpenSea made creator fees optional in 2023; and transfers restricted to approved marketplaces, enforced but limiting where collectors can sell; US law gives artists no general resale royalty right, so contracts and the platform's own marketplace are the only protection",
      svg: () => {
        let body = "";
        const rows = [
          ["1", "Primary sale splits", "Artist, gallery, collaborators paid in the sale", "Enforced", true],
          ["2", "Resales on your marketplace", "Marketplace reads ERC-2981 and pays it", "Enforced", true],
          ["3", "Resales elsewhere", "ERC-2981 is a signal other markets may ignore", "Requested", false],
          ["4", "Restricted transfers", "Sales only via approved marketplaces", "Enforced, with costs", false],
        ];
        rows.forEach(([n, t, s, tag, good], i) => {
          const y = 230 + i * 118;
          body += numCircle(110, y + 48, n);
          body += rect(160, y, 1020, 96, { r: 12, stroke: good ? C.amber : C.stroke, fill: good ? "#1f2033" : C.card, dash: good ? undefined : "6 5" });
          body += text(190, y + 42, t, { size: 23, weight: 700 });
          body += text(190, y + 76, s, { size: 18, fill: C.muted });
          body += pill(1220, y + 24, tag, { size: 16, w: 300 });
        });
        body += text(80, 742, "No general US resale royalty right (Close v. Sotheby's, 2018). OpenSea made creator fees optional in 2023.", { size: 18, fill: C.muted });
        body += text(80, 778, "For physical works, a resale share can be a clause in the sale contract.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Which artist royalties a platform can actually enforce", body });
      },
    },
    // 3 ─ Storage
    {
      file: "nft-art-storage-survives-platform-closure.webp",
      heading: "Keeping the Art When the Platform Closes",
      placement: 'H2 "Keeping the Art When the Platform Closes"',
      alt: "Where NFT artworks are stored and how long they last: fully on-chain, where the image or generating script is in the contract, strongest permanence at the highest cost; Arweave, paid once up front and designed to store files permanently; IPFS, content-addressed but only available while someone pins it, so the artist, gallery and platform each pin copies; and the platform's own server, which lasts only as long as the company, for previews only; plus five rules: the artist or gallery holds the contract and keys, a hash of the master file is on-chain, metadata is frozen when final, collectors can withdraw to their own wallets, and a full export runs without the platform",
      svg: () => {
        let body = "";
        const cols = [
          ["Fully on-chain", "Image or script in\nthe contract", "Strongest, costliest", true],
          ["Arweave", "Paid once,\nup front", "Finished files", true],
          ["IPFS", "Lasts while\nsomeone pins it", "Pin with several parties", false],
          ["Platform server", "Lasts as long as\nthe company", "Previews only", false],
        ];
        const w = 330, gap = 40;
        cols.forEach(([t, s, f, good], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 220, w, 150, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 0 });
          body += text(x + 20, 410, f, { size: 17, fill: good ? C.amber : C.muted });
        });
        body += rect(80, 490, 1440, 280, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 540, "Whatever the storage", { size: 22, weight: 700, fill: C.amber });
        [
          "Artist or gallery holds the contract and admin keys",
          "Hash of the master file recorded on-chain",
          "Metadata frozen once the work is final",
          "Collectors can withdraw to their own wallet at any time",
          "A full export of works, records and terms runs without the platform",
        ].forEach((l, i) => {
          body += text(110, 586 + i * 36, "• " + l, { size: 19, fill: C.text });
        });
        return frame({ kicker: K, title: "Will the art survive if the platform closes?", body });
      },
    },
    // 4 ─ Physical certificates
    {
      file: "nft-certificate-physical-artwork-record.webp",
      heading: "Certificates for Physical Works",
      placement: 'H2 "Certificates for Physical Works"',
      alt: "How a blockchain certificate for a physical artwork works: the artist or gallery signs the record when the work leaves the studio; a tamper-evident tag or NFC chip is fixed to the work and a salted hash of its ID goes in the record; photographs, condition reports and invoices are stored off-chain and linked by hash; and each sale, consignment, loan or exhibition is added by the party who handled it, with flags for lost or stolen works; the token proves the record, not the object, and title passes under the sale contract, not by transferring the token",
      svg: () => {
        let body = "";
        const steps = [
          ["Artist signs", "Record created when\nthe work leaves\nthe studio"],
          ["Tag the work", "Tamper-evident tag\nor NFC chip;\nsalted hash of ID"],
          ["Evidence by hash", "Photos, condition\nreports, invoices\nstored off-chain"],
          ["History", "Sales, consignments,\nloans, exhibitions;\nflags for lost works"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 290;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 200, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
          if (i < 3) body += arrow(x + w + 4, y + 100, x + w + gap - 4, y + 100);
        });
        body += rect(80, 560, 700, 190, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 610, "What the record proves", { size: 22, weight: 700, fill: C.amber });
        body += text(110, 652, "Who issued it, when, and every sale,\nloan and exhibition since", { size: 18, fill: C.text, lh: 28 });
        body += rect(820, 560, 700, 190, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(850, 610, "What it does not do", { size: 22, weight: 700 });
        body += text(850, 652, "Prove the object in front of you, or pass\ntitle; the sale contract passes title", { size: 18, fill: C.muted, lh: 28 });
        return frame({ kicker: K, title: "A certificate proves the record, not the object", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-nft-art-platform-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "NFT art platform development for artists, galleries and museums",
      svg: () => {
        let body = text(80, 220, "NFT Art Platform", { size: 54, weight: 700 });
        body += text(80, 286, "Development", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "For artists, galleries and museums", { size: 22, fill: C.muted });
        ["Curated drops", "Generative art", "Physical works", "Artist royalties", "Lasting storage"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
