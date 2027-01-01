import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-e-tendering-system
// Images are written to public/images/blogs/blockchain-e-tendering-system/.
// Diagrams only: no government logos, seals or coins. Suppliers are fictional.
const K = "Guide · E-tendering";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "E-Tendering", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-e-tendering-system",
  contentDir: "blog-blockchain-e-tendering-system-seo",
  images: [
    {
      file: "blockchain-e-tendering-system-architecture.webp",
      placement: "Hero",
      alt: "Blockchain e-tendering system architecture: supplier portal, identity and eligibility, sealing service, private storage for encrypted bids, smart contract tender rules, a permissioned ledger with fingerprints and decisions, and audit and reporting",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Sealed bids, fair opening, clear records", {
          size: 23,
          fill: C.muted,
        });
        ["Publish", "Seal", "Open", "Evaluate"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Supplier portal", "Questions, bid upload, receipts"],
          ["Identity and eligibility", "Companies, roles, expiry dates"],
          ["Sealing service", "Encrypts on the supplier's device"],
          ["Private storage", "Encrypted bids, score sheets"],
          ["Tender rules", "Smart contract: deadlines, stages"],
          ["Permissioned ledger", "Fingerprints, times, decisions"],
          ["Audit and reporting", "Read-only checks"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 5);
        });
        return frame({ kicker: K, body });
      },
    },
    {
      file: "sealed-bid-split-key-opening.webp",
      placement:
        'H2 "Fingerprint, Encryption or Split Key: What Really Seals a Bid?"',
      alt: "How a split key protects sealed bids: the tender opening key is divided between procurement, legal, audit, a second department and an outside observer; any two shares cannot open the bids, any three shares can",
      svg: () => {
        let body = "";
        body += text(80, 200, "One opening key, five shares", {
          size: 25,
          weight: 700,
        });
        ["Procurement", "Legal", "Audit", "Department B", "Observer"].forEach(
          (l, i) => {
            body += card(80 + i * 290, 230, 260, 110, l, `Share ${i + 1}`);
          },
        );
        body += arrow(355, 340, 355, 448);
        body += arrow(1225, 340, 1225, 448);
        body += card(80, 460, 550, 130, "Any two shares", "Not enough");
        body += card(950, 460, 550, 130, "Any three shares", "Enough", true);
        body += arrow(355, 590, 355, 668);
        body += arrow(1225, 590, 1225, 668);
        body += card(
          80,
          680,
          550,
          110,
          "Bids stay sealed",
          "0 of 10 pairs opened a bid",
        );
        body += card(
          950,
          680,
          550,
          110,
          "Bids open together",
          "10 of 10 groups opened a bid",
        );
        return frame({
          kicker: K,
          title: "No single person can open a bid",
          body,
        });
      },
    },
    {
      file: "e-tendering-bid-workflow.webp",
      placement: 'H2 "The Bid Submission and Opening Process, Step by Step"',
      alt: "Electronic bid submission and opening workflow: publish the tender, seal the bid, submit and get a receipt, deadline passes, three key holders open the bids, each bid is compared with its fingerprint, and evaluation starts only when every bid is opened or explained",
      svg: () => {
        let body = "";
        [
          ["1. Publish tender", "Version and deadline"],
          ["2. Seal the bid", "On the supplier's device"],
          ["3. Submit", "Receipt with exact time"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += card(x, 190, 420, 130, t, s);
          if (i < 2) body += arrow(x + 420, 255, x + 498, 255);
        });
        body += text(1335, 378, "Deadline passes", {
          size: 18,
          fill: C.muted,
        });
        body += arrow(1310, 320, 1310, 418);
        body += card(
          1100,
          430,
          420,
          130,
          "4. Open together",
          "Three of five key holders",
          true,
        );
        body += arrow(1100, 495, 1022, 495);
        body += card(
          590,
          430,
          420,
          130,
          "5. Compare",
          "Bid against fingerprint",
        );
        body += arrow(590, 495, 512, 495);
        body += card(80, 430, 420, 130, "6. Evaluate", "People score the bids");
        body += text(
          80,
          655,
          "Evaluation starts only when every bid is accounted for:",
          {
            size: 21,
            fill: C.muted,
          },
        );
        [
          ["Opened", "Matches its fingerprint"],
          ["Withdrawn", "Before the deadline"],
          ["Unreadable", "With a written reason"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 510, 685, 420, 115, t, s);
        });
        return frame({
          kicker: K,
          title: "From publication to evaluation",
          body,
        });
      },
    },
    {
      file: "og-blockchain-e-tendering-system.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain e-tendering system: how to keep bids sealed, fair and auditable",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Sealed bids, fair opening, clear records", {
          size: 23,
          fill: C.muted,
        });
        ["Sealing", "Opening", "Evaluation"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
