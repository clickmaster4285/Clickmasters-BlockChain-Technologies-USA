import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-intellectual-property-patent-management
// Images are written to public/images/blogs/blockchain-intellectual-property-patent-management/.
// Diagrams only. States and license limits match the tested contract in the package's code/ folder.
const K = "Guide · Intellectual property management";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain", { size, weight: 700 }) +
  text(80, y + 68, "Intellectual Property", {
    size,
    weight: 700,
    fill: C.amber,
  });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-intellectual-property-patent-management",
  contentDir: "blog-blockchain-intellectual-property-patent-management-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-ip-management-architecture.webp",
      placement: "Hero",
      alt: "Blockchain intellectual property management architecture in seven parts: identity and roles, invention intake, fingerprints and timestamps, shared ledger and contracts, encrypted document vault, patent office and IP system connections, and dashboard and reports",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Patent provenance, ownership and licensing", {
          size: 23,
          fill: C.muted,
        });
        ["Disclose", "Assign", "License", "Verify"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Identity and roles", "People and organizations"],
          ["Invention intake", "Disclosures and contributors"],
          ["Fingerprints and timestamps", "Salted hashes, trusted time"],
          ["Shared ledger and contracts", "Ownership and license events"],
          ["Document vault", "Encrypted, off the ledger"],
          ["Patent office and IP systems", "Status and owner checks"],
          ["Dashboard and reports", "Mismatches and deadlines"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 3);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Three records
    {
      file: "patent-assignment-record-comparison.webp",
      placement: 'H2 "Patent Ownership and Assignment Records"',
      alt: "Patent ownership check: the signed assignment, the official patent register and the shared ledger are compared; if they match no action is needed, if the assignment is signed but not recorded it should be recorded, and if the owners differ a person investigates",
      svg: () => {
        let body = "";
        [
          ["Signed assignment", "The legal document"],
          ["Official register", "The patent office record"],
          ["Shared ledger", "The members' history"],
        ].forEach(([t, s], i) => {
          const y = 200 + i * 180;
          body += card(80, y, 340, 130, t, s);
          body += arrow(420, y + 65, 588, 425 + i * 20);
        });
        body += card(600, 380, 320, 130, "Compare", "Owner, share, date", true);
        [
          ["All match", "No action needed"],
          ["Signed, not recorded", "Record it before the deadline"],
          ["Different owner", "A person investigates"],
        ].forEach(([t, s], i) => {
          const y = 200 + i * 180;
          body += card(1140, y, 380, 130, t, s);
          body += arrow(920, 425 + i * 20, 1128, y + 65);
        });
        return frame({
          kicker: K,
          title: "Three ownership records that must agree",
          body,
        });
      },
    },
    // 3 ─ License limits
    {
      file: "patent-license-conflict-check.webp",
      placement: 'H2 "Smart Contract IP Licensing"',
      alt: "Patent license conflict check: an exclusive license for batteries in the US is active; a second US battery license and a worldwide battery license are refused, while a battery license for Germany and a medical license for the US are allowed",
      svg: () => {
        let body = "";
        body += card(
          80,
          380,
          400,
          130,
          "Active exclusive license",
          "US, batteries",
          true,
        );
        [
          ["US, batteries", "Refused: same region and field"],
          ["Worldwide, batteries", "Refused: includes the US"],
          ["Germany, batteries", "Allowed: other region"],
          ["US, medical", "Allowed: other field"],
        ].forEach(([t, s], i) => {
          const y = 170 + i * 150;
          body += card(1000, y, 520, 120, t, s);
          body += arrow(480, 415 + i * 20, 988, y + 60);
        });
        body += cap(280, 550, "New requests are checked against it");
        return frame({
          kicker: K,
          title: "Checking a new license against an exclusive one",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-intellectual-property-patent-management.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain intellectual property management: patent provenance, ownership and licensing",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Patent provenance, ownership and licensing", {
          size: 23,
          fill: C.muted,
        });
        ["Invention records", "Ownership history", "License checks"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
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
