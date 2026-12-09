import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain for Medical Device Manufacturers";

export default {
  slug: "blockchain-medical-device-manufacturer",
  contentDir: "blockchain-medical-device-manufacturer-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-medical-device-manufacturer.webp",
      placement: "Hero",
      alt: "Blockchain for medical device manufacturers: a shared, tamper-evident record between the manufacturer, contract manufacturers, component suppliers and distributors, holding fingerprints of release records, component lot links, shipment events, software builds and SBOMs, and complaint and correction events, while each company keeps its own quality system and no patient data goes on the ledger",
      svg: () => {
        let body = "";
        body += text(80, 236, "One record of each device,", { size: 48, weight: 700 });
        body += text(80, 294, "shared across companies", { size: 48, weight: 700, fill: C.amber });
        body += text(80, 350, "Release, component lots, shipments, software\nand corrections, signed by the company that\nwrote them. Fingerprints only, no patient data.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Manufacturer", "QMS, release\ndecisions, UDI"],
          ["Contract mfr", "Batch and device\nhistory records"],
          ["Suppliers", "Component lots,\ncertificates"],
          ["Distributors", "Shipments and\nreturns by lot"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 170 + Math.floor(i / 2) * 290;
          body += box(x, y, 390, 150, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += rect(860, 340, 520, 90, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(1120, 380, "Shared ledger", { size: 22, weight: 700, anchor: "middle", fill: C.amber });
        body += text(1120, 410, "hashes, signers, times, links", { size: 17, anchor: "middle", fill: C.muted });
        body += text(720, 660, "Each company keeps its own records and systems", { size: 18, fill: C.muted });
        body += text(720, 696, "FDA rules checked 9 Dec 2026 · not regulatory advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ UDI, GUDID and the ledger
    {
      file: "udi-gudid-ledger-device-records.webp",
      heading: "UDI, GUDID and Where a Ledger Fits",
      placement: 'H2 "UDI, GUDID and Where a Ledger Fits"',
      alt: "How a unique device identifier splits between systems: the label carries the UDI in plain text and barcode form; the device identifier names the labeler and model and goes to the FDA GUDID, public through AccessGUDID; the production identifier holds lot, serial number, expiry and manufacture date, is not in the GUDID and stays in the manufacturer's records; a shared ledger keys release, shipment, receipt, return and correction events by a salted hash of device identifier and production identifier, each signed by the company that recorded it with a hash of the document",
      svg: () => {
        let body = "";
        body += rect(80, 200, 1440, 110, { r: 14, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 244, "UDI on the label", { size: 24, weight: 700, fill: C.amber });
        body += text(110, 282, "Plain text + barcode, issued under GS1, HIBCC or ICCBBA rules", { size: 18, fill: C.muted });
        body += text(980, 244, "(01) DI  +  (10) lot  (21) serial  (17) expiry", { size: 20, fill: C.text, mono: true });
        body += text(980, 282, "example layout, GS1 style", { size: 15, fill: C.dim });
        body += arrow(400, 316, 400, 372);
        body += arrow(1200, 316, 1200, 372);
        body += box(80, 380, 640, 170, { title: "Device identifier (DI)", sub: "Labeler + model or version. Submitted to the\nGUDID; public through AccessGUDID.", titleSize: 24, subSize: 18 });
        body += box(880, 380, 640, 170, { title: "Production identifier (PI)", sub: "Lot, serial, expiry, manufacture date.\nNot in the GUDID: kept in your records.", titleSize: 24, subSize: 18, accent: true });
        body += arrow(1200, 556, 1200, 600);
        body += rect(80, 606, 1440, 170, { r: 14, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Shared ledger: events per DI + PI, keyed by a salted hash", { size: 22, weight: 700 });
        ["Released", "Shipped", "Received", "Returned", "Corrected"].forEach((l, i) => {
          body += pill(110 + i * 280, 680, l, { size: 16, w: 250 });
        });
        body += text(110, 760, "Each event: signer, time and a hash of the document. Corrections are new records linked to the old.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "The UDI has two parts, and they live in different places", body });
      },
    },
    // 3 ─ Recall and complaint traceability
    {
      file: "medical-device-recall-complaint-traceability.webp",
      heading: "Recall and Complaint Traceability",
      placement: 'H2 "Recall and Complaint Traceability"',
      alt: "Medical device complaint and recall traceability in six steps: a complaint is received with the reported UDI and time as 21 CFR 820.35 requires; the team decides whether it is reportable under Part 803, within 30 calendar days or 5 work days; the system scopes back to component lots and forward to every finished lot that used them; shipment events locate the distributors and accounts that received affected lots or serials; the correction or removal starts and the Part 806 report lists identifiers and lots within 10 working days; and notices, returns and field corrections are recorded until the action closes. The ledger makes the facts available; people make the decisions",
      svg: () => {
        let body = "";
        const steps = [
          ["Complaint", "UDI + time\nrecorded\n(820.35)"],
          ["Decide", "Reportable?\nPart 803: 30 days\nor 5 work days"],
          ["Scope", "Component lots\nback, finished\nlots forward"],
          ["Locate", "Shipments to\ndistributors\nand accounts"],
          ["Act + report", "Part 806 report\nin 10 working\ndays, with UDI"],
          ["Close", "Notices, returns,\nfixes recorded\nper lot"],
        ];
        const w = 220, gap = 24;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 190, { title: t, sub: s, titleSize: 21, subSize: 16, top: true, accent: i === 2 || i === 3 });
          if (i < 5) body += arrow(x + w + 2, y + 95, x + w + gap - 2, y + 95);
        });
        body += rect(80, 580, 1440, 170, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 626, "Where the shared record saves time", { size: 20, weight: 600, fill: C.amber });
        body += text(110, 664, "Steps 3 and 4: the facts sit with suppliers, contract manufacturers and distributors.", { size: 18, fill: C.text });
        body += text(110, 698, "Linked, signed events turn a supplier notice into a list of lots, serials and accounts.", { size: 18, fill: C.text });
        body += text(110, 732, "The ledger decides nothing: your quality and regulatory teams do.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "From one complaint to every affected unit", body });
      },
    },
    // 4 ─ SBOM and cyber device records
    {
      file: "cyber-device-sbom-release-records.webp",
      heading: "Software, SBOM and Cybersecurity Records for Cyber Devices",
      placement: 'H2 "Software, SBOM and Cybersecurity Records for Cyber Devices"',
      alt: "Software records for a cyber device under FD&C Act section 524B: each signed release build is anchored with its version and date together with the hash of its software bill of materials; when a component vulnerability is published, the assessment is anchored with the date; a patch release links the old version to the new one with the reason; and field update status by lot or serial range shows how much of the installed base has the fix, without device-level data on the ledger. Code signing, update delivery and vulnerability monitoring remain the manufacturer's product security program",
      svg: () => {
        let body = "";
        const rel = (x, label, accent) => {
          body += box(x, 230, 360, 200, { title: label, sub: "Build hash + version\nSBOM hash\nRelease date", titleSize: 24, subSize: 18, accent });
        };
        rel(80, "Release 2.3", false);
        body += box(620, 230, 360, 200, { title: "Vulnerability", sub: "Component flagged\nAssessment hash\nDate you decided", titleSize: 24, subSize: 18 });
        rel(1160, "Release 2.4 (patch)", true);
        body += arrow(446, 330, 614, 330);
        body += arrow(986, 330, 1154, 330);
        body += text(1000, 300, "fix released", { size: 16, fill: C.amber });
        body += rect(80, 490, 1440, 110, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 534, "Field update status", { size: 22, weight: 700 });
        body += text(110, 572, "Counts or hashes of update reports by lot or serial range: how much of the installed base has the fix.", { size: 18, fill: C.muted });
        body += text(80, 660, "Section 524B: SBOM covering commercial, open-source and off-the-shelf components, plus a postmarket vulnerability plan.", { size: 18, fill: C.muted });
        body += text(80, 696, "Code signing, update delivery and monitoring stay in your product security program; the ledger logs what it produced.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Which software each version carried, and when you acted", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-medical-device-manufacturer.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for medical device manufacturers: UDI and lot records, recall tracing, supplier provenance and SBOM records",
      svg: () => {
        let body = text(80, 220, "Blockchain for Medical", { size: 54, weight: 700 });
        body += text(80, 286, "Device Manufacturers", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared UDI, quality and software records", { size: 22, fill: C.muted });
        ["UDI + lot events", "Recall tracing", "Supplier lots", "SBOM records", "QMSR 2026"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
