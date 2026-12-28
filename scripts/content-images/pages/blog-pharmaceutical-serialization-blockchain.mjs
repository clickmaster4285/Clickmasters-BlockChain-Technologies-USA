import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/pharmaceutical-serialization-blockchain
// Images are written to public/images/blogs/pharmaceutical-serialization-blockchain/.
// Diagrams only: no company logos. Identifiers are fictional and match the tested
// example in the article (GTIN 00312345678906, serial 7Q2LX9K4T8, lot A123B).
const K = "Guide · Pharmaceutical Serialization on Blockchain";

export default {
  slug: "blogs/pharmaceutical-serialization-blockchain",
  contentDir: "blog-pharmaceutical-serialization-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "pharmaceutical-serialization-blockchain-hero.webp",
      alt: "Pharmaceutical serialization and traceability on a shared ledger: each package carries a product identifier in a GS1 DataMatrix; manufacturers, distributors and dispensers record EPCIS events in their own systems; the ledger holds only signed fingerprints of those events, which any partner can use to verify a package's history",
      placement: "Hero",
      svg: () => {
        let body = "";
        body += text(80, 190, "Pharmaceutical", { size: 52, weight: 700 });
        body += text(80, 254, "serialization on blockchain", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          312,
          "Data model, aggregation and event verification",
          { size: 23, fill: C.muted },
        );
        [
          "Product identifier",
          "EPCIS events",
          "Signed fingerprints",
          "History check",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 370 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Serialization is required. The ledger is optional.",
          { size: 19, fill: C.muted },
        );
        const rows = [
          ["Package", "GTIN · serial · lot · expiry", false],
          ["Partner systems", "EPCIS events stay with each company", false],
          ["Shared ledger", "Signed fingerprints, no business data", true],
          ["Verifier", "Rebuilds custody, flags gaps", false],
        ];
        rows.forEach(([t, s, a], i) => {
          const y = 120 + i * 175;
          if (i) body += arrow(1180, y - 45, 1180, y - 4);
          body += box(900, y, 560, 128, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 16,
            accent: a,
          });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ DataMatrix to identifiers
    {
      file: "pharma-datamatrix-to-identifiers.webp",
      placement: 'H2 "What Serialization Puts on Each Package"',
      alt: "Decoding a pharmaceutical GS1 DataMatrix: the element string is split by application identifier into (01) GTIN 00312345678906, (17) expiry 280531, (10) lot A123B and (21) serial 7Q2LX9K4T8; the GTIN contains the 10-digit NDC after the 03 prefix; GTIN plus serial form the standardized numerical identifier, written for systems as an SGTIN EPC URI or a GS1 Digital Link",
      svg: () => {
        let body = "";
        body += box(80, 210, 1440, 100, {
          kicker: "SCANNED ELEMENT STRING (FNC1 SHOWN AS ‹GS›)",
          sub: "]d2 01 00312345678906 17 280531 10 A123B ‹GS› 21 7Q2LX9K4T8",
          subSize: 24,
          subMono: true,
        });
        const ais = [
          [
            "(01) GTIN-14",
            "00312345678906",
            "Contains NDC 1234567890 after the 03 prefix",
          ],
          ["(17) Expiry", "280531", "YYMMDD"],
          ["(10) Lot", "A123B", "Up to 20 characters"],
          ["(21) Serial", "7Q2LX9K4T8", "Up to 20 characters, unique per GTIN"],
        ];
        ais.forEach(([t, v, s], i) => {
          const x = 80 + i * 365;
          body += arrow(x + 165, 310, x + 165, 360);
          body += box(x, 360, 340, 190, {
            kicker: t,
            title: v,
            sub: s,
            titleSize: 22,
            subSize: 15,
            accent: i === 0 || i === 3,
            top: true,
          });
        });
        body += box(80, 610, 700, 150, {
          kicker: "SGTIN EPC URI",
          sub: "urn:epc:id:sgtin:0312345.067890.7Q2LX9K4T8",
          subSize: 19,
          subMono: true,
        });
        body += box(820, 610, 700, 150, {
          kicker: "GS1 DIGITAL LINK",
          sub: "https://id.gs1.org/01/00312345678906/21/7Q2LX9K4T8",
          subSize: 19,
          subMono: true,
        });
        return frame({
          kicker: K,
          title: "From the DataMatrix to identifiers systems can share",
          body,
        });
      },
    },
    // 3 ─ Event lifecycle
    {
      file: "pharma-serialized-package-event-lifecycle.webp",
      placement: 'H2 "The Event Lifecycle of a Serialized Package"',
      alt: "Event lifecycle of one serialized package: the manufacturer commissions the serial and packs the package into a case; the case is shipped to a distributor, which receives it, unpacks it and ships the single package to a pharmacy, which receives and dispenses it; while the package is inside the case, shipping and receiving events name only the case and the package's custody is inferred through aggregation",
      svg: () => {
        let body = "";
        const steps = [
          ["Commission", "Manufacturer", "ObjectEvent ADD"],
          ["Pack into case", "Manufacturer", "AggregationEvent ADD"],
          ["Ship case", "Manufacturer", "ObjectEvent OBSERVE"],
          ["Receive case", "Distributor", "ObjectEvent OBSERVE"],
          ["Unpack", "Distributor", "AggregationEvent DELETE"],
          ["Ship package", "Distributor", "ObjectEvent OBSERVE"],
          ["Receive", "Pharmacy", "ObjectEvent OBSERVE"],
          ["Dispense", "Pharmacy", "ObjectEvent"],
        ];
        steps.forEach(([t, who, type], i) => {
          const col = i % 4,
            row = Math.floor(i / 4);
          const x = 80 + col * 365,
            y = 230 + row * 290;
          if (col) body += arrow(x - 40, y + 95, x - 6, y + 95);
          body += box(x, y, 330, 190, {
            kicker: `${i + 1} · ${who.toUpperCase()}`,
            title: t,
            sub: type,
            titleSize: 23,
            subSize: 16,
            subMono: true,
            accent: i >= 1 && i <= 4,
            top: true,
          });
        });
        body += text(
          80,
          790,
          "Highlighted: the package is inside the case. Events name the case; custody of the package is inferred.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The event lifecycle of one serialized package",
          body,
        });
      },
    },
    // 4 ─ Architecture
    {
      file: "pharma-serialization-ledger-architecture.webp",
      placement:
        'H2 "Reference Architecture: Anchor Events, Do Not Share Them"',
      alt: "Proposed reference architecture: packaging lines and site serialization systems feed each company's enterprise serialization and EPCIS repository; EPCIS documents still move directly between trading partners as today; a ledger adapter at each company hashes its events into a batch, signs the batch root and anchors it on a permissioned ledger run by the network members; a verifier collects events and proofs from partners and checks them against the anchored roots",
      svg: () => {
        let body = "";
        const cols = ["Manufacturer", "Distributor", "Dispenser"];
        cols.forEach((c, i) => {
          const x = 80 + i * 400;
          body += box(x, 200, 360, 100, {
            title: c,
            sub:
              i === 0
                ? "Lines · site serialization"
                : i === 1
                  ? "Warehouse scanning"
                  : "Pharmacy system",
            titleSize: 21,
            subSize: 15,
          });
          body += arrow(x + 180, 300, x + 180, 340);
          body += box(x, 340, 360, 110, {
            title: "EPCIS repository",
            sub: "Events, master data, transaction data",
            titleSize: 20,
            subSize: 15,
          });
          body += arrow(x + 180, 450, x + 180, 500);
          body += box(x, 500, 360, 100, {
            title: "Ledger adapter",
            sub: "Salt · hash · batch · sign root",
            titleSize: 20,
            subSize: 15,
            accent: true,
          });
          body += arrow(x + 180, 600, x + 180, 650);
          if (i)
            body += arrow(x - 40, 395, x - 4, 395, {
              both: true,
              label: "EPCIS",
              ly: -26,
            });
        });
        body += box(80, 650, 1160, 120, {
          title: "Permissioned ledger (run by network members)",
          sub: "Anchors: organisation · batch root · time · signature. No prices, customers or patient data.",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        body += box(1290, 200, 230, 570, {
          kicker: "VERIFIER",
          title: "Any authorised partner",
          sub: "Collects events and proofs from partners, checks each against an anchored root, rebuilds custody and flags gaps.",
          titleSize: 20,
          subSize: 16,
          top: true,
        });
        body += arrow(1240, 710, 1286, 710);
        return frame({
          kicker: K,
          title: "Proposed architecture: anchor events, do not share them",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-pharmaceutical-serialization-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Pharmaceutical serialization and traceability on blockchain: data model and verification",
      svg: () => {
        let body = text(80, 200, "Pharmaceutical", { size: 54, weight: 700 });
        body += text(80, 266, "serialization on blockchain", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Data model, aggregation and event verification",
          { size: 22, fill: C.muted },
        );
        ["Identifiers", "EPCIS events", "Verification"].forEach((l, i) => {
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
