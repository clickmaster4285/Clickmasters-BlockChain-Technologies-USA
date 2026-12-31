import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-digital-evidence-chain-of-custody
// Images are written to public/images/blogs/blockchain-digital-evidence-chain-of-custody/.
// Diagrams only. The handoff paths match the tested contract in the package's code/ folder.
const K = "Guide · Digital evidence management";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "Digital Evidence", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-digital-evidence-chain-of-custody",
  contentDir: "blog-blockchain-digital-evidence-chain-of-custody-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-digital-evidence-architecture.webp",
      placement: "Hero",
      alt: "Blockchain digital evidence system in seven layers: ingestion and validation, fingerprint and signing, identity and access, ledger and contracts, evidence repository, verification service, and dashboard and monitoring",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Chain of custody that others can check", {
          size: 23,
          fill: C.muted,
        });
        ["Collect", "Sign", "Transfer", "Verify"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Ingestion and validation", "Files and source details"],
          ["Fingerprint and signing", "Salted hashes, signed entries"],
          ["Identity and access", "People, roles, organizations"],
          ["Ledger and contracts", "Custody events"],
          ["Evidence repository", "Encrypted, off the ledger"],
          ["Verification service", "Compare file and record"],
          ["Dashboard and monitoring", "Gaps, alerts and reports"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 3);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Handoff
    {
      file: "chain-of-custody-transfer-workflow.webp",
      placement:
        'H2 "Blockchain Chain of Custody: From Collection to Disposal"',
      alt: "Chain of custody transfer workflow: the custodian offers an item and the recipient recomputes the fingerprint; a match moves custody to the recipient, a mismatch keeps custody with the sender and goes to a reviewer, and no reply leaves custody with the sender and creates an alert",
      svg: () => {
        let body = "";
        body += card(
          80,
          380,
          320,
          130,
          "Custodian offers",
          "Recipient and purpose",
        );
        body += card(
          520,
          380,
          340,
          130,
          "Recipient checks",
          "Recomputes the fingerprint",
          true,
        );
        body += arrow(400, 445, 508, 445);
        [
          [200, "Custody moves", "Two signatures on record", "match"],
          [380, "Item is frozen", "A reviewer decides", "mismatch"],
          [
            560,
            "Sender still holds it",
            "Open transfer is reported",
            "no reply",
          ],
        ].forEach(([y, t, s, l], i) => {
          body += card(1120, y, 400, 130, t, s);
          body += arrow(860, 425 + i * 20, 1108, y + 65);
          body += cap([960, 985, 950][i], [312, 428, 592][i], l);
        });
        return frame({
          kicker: K,
          title: "A handoff has three possible endings",
          body,
        });
      },
    },
    // 3 ─ Derived copies
    {
      file: "digital-evidence-derived-copies.webp",
      placement: 'H2 "How to Verify Digital Evidence"',
      alt: "Digital evidence copies: the original video keeps its own item number and fingerprint; a converted copy, a redacted clip and a transcript are each registered as new items with their own fingerprint, the method used and a link to the item they came from",
      svg: () => {
        let body = "";
        body += card(
          80,
          380,
          340,
          130,
          "Original video",
          "Its record never changes",
          true,
        );
        body += card(
          620,
          380,
          340,
          130,
          "Converted copy",
          "New number and fingerprint",
        );
        body += arrow(420, 445, 608, 445);
        body += cap(514, 425, "tool, settings");
        body += card(
          1180,
          240,
          340,
          130,
          "Redacted clip",
          "Linked to the copy",
        );
        body += card(1180, 520, 340, 130, "Transcript", "Linked to the copy");
        body += arrow(960, 425, 1168, 315);
        body += arrow(960, 465, 1168, 575);
        return frame({
          kicker: K,
          title: "A changed version is a new item, not a changed original",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-digital-evidence-chain-of-custody.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain digital evidence management: chain of custody, verification and system design",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Chain of custody, verification and design", {
          size: 23,
          fill: C.muted,
        });
        ["Fingerprints", "Signed handoffs", "Verification"].forEach((l, i) => {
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
