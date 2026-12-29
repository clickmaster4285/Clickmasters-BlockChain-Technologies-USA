import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-digital-product-passport-development
// Images are written to public/images/blogs/blockchain-digital-product-passport-development/.
// Diagrams only. The fingerprint flow matches the tested example in the package's code/ folder.
const K = "Guide · Digital Product Passports";

const heading = (y, size = 54) =>
  text(80, y, "Digital Product Passport", { size, weight: 700 }) +
  text(80, y + 68, "on blockchain", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

const cap = (x, y, s) =>
  text(x, y, s, { size: 17, fill: C.muted, anchor: "middle" });

export default {
  slug: "blogs/blockchain-digital-product-passport-development",
  contentDir: "blog-blockchain-digital-product-passport-development-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-digital-product-passport-development-hero.webp",
      placement: "Hero",
      alt: "Digital Product Passport platform in seven parts: identity service, data carrier and resolver, intake and validation, passport store, access gateway, integrity layer, and registry and backup connectors",
      svg: () => {
        let body = heading(230);
        body += text(
          80,
          362,
          "From factory data to a record others can check",
          {
            size: 23,
            fill: C.muted,
          },
        );
        ["Identity", "Versions", "Access", "Proof"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Identity service", "Model, batch and item"],
          ["Data carrier and resolver", "QR code to the right data"],
          ["Intake and validation", "ERP, PLM and suppliers"],
          ["Passport store", "Every version kept"],
          ["Access gateway", "Field-level permissions"],
          ["Integrity layer", "Signatures, optional ledger"],
          ["Registry and backup", "EU registry, third-party copy"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 5);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Field fingerprints
    {
      file: "product-passport-on-chain-off-chain.webp",
      placement: 'H2 "On-Chain and Off-Chain Data"',
      alt: "How passport data stays off-chain: each field gets a salted fingerprint, the fingerprints combine into one root, the maker signs the version, and only a batch root or version pointer is written to the ledger; a public reader receives public fields with proofs and checks them against the signed version",
      svg: () => {
        let body = "";
        body += card(
          80,
          230,
          300,
          130,
          "Passport fields",
          "Public and restricted",
        );
        body += card(
          470,
          230,
          300,
          130,
          "Field fingerprints",
          "Each with its own salt",
        );
        body += card(
          860,
          230,
          300,
          130,
          "Signed version",
          "One root, one signature",
        );
        body += card(
          1250,
          230,
          270,
          130,
          "Ledger",
          "Root or version pointer",
          true,
        );
        body += arrow(380, 295, 458, 295);
        body += arrow(770, 295, 848, 295);
        body += arrow(1160, 295, 1238, 295);
        body += cap(620, 410, "off-chain");
        body += cap(1385, 410, "on-chain");
        body += card(
          860,
          540,
          660,
          130,
          "Any reader can check",
          "Public fields + salts + proofs, against the signed version",
        );
        body += arrow(1010, 360, 1010, 528);
        body += arrow(1385, 430, 1385, 528);
        body += card(
          80,
          540,
          600,
          130,
          "Never on the ledger",
          "Names, supplier lists, prices, plain serial numbers",
        );
        return frame({
          kicker: K,
          title: "The data stays off-chain, the proof travels",
          body,
        });
      },
    },
    // 3 ─ Lifecycle
    {
      file: "product-passport-lifecycle.webp",
      placement: 'H2 "One Product Passport From Factory to Recycling"',
      alt: "Lifecycle of two linked passports: the first passport is created as version 1, corrected as version 2 and gains a repair event; when the battery is repurposed, a second passport signed by the new company links back to the first and ends at recycling",
      svg: () => {
        let body = "";
        body += text(80, 215, "Passport A · signed by the original maker", {
          size: 21,
          weight: 600,
          fill: C.amber,
        });
        body += card(80, 240, 400, 140, "Version 1", "Created at the factory");
        body += card(600, 240, 400, 140, "Version 2", "Certificate corrected");
        body += card(
          1120,
          240,
          400,
          140,
          "Repair event",
          "Signed by the repairer",
        );
        body += arrow(480, 310, 588, 310);
        body += arrow(1000, 310, 1108, 310);
        body += text(
          80,
          525,
          "Passport B · signed by the new responsible company",
          {
            size: 21,
            weight: 600,
            fill: C.amber,
          },
        );
        body += card(
          600,
          550,
          400,
          140,
          "Repurposed",
          "New passport for home storage",
          true,
        );
        body += card(1120, 550, 400, 140, "Recycled", "Passport ends");
        body += arrow(1000, 620, 1108, 620);
        body += arrow(800, 550, 800, 392);
        body += text(822, 460, "links back to passport A", {
          size: 17,
          fill: C.muted,
        });
        return frame({
          kicker: K,
          title: "One battery, two linked passports",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-digital-product-passport-development.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain Digital Product Passport development: architecture, traceability and lifecycle data",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Architecture, traceability and lifecycle data", {
          size: 23,
          fill: C.muted,
        });
        ["Identifiers", "Versions and events", "Verification"].forEach(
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
