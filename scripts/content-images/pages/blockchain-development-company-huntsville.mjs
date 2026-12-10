import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Huntsville, Alabama";

export default {
  slug: "blockchain-development-company-huntsville",
  contentDir: "blockchain-development-company-huntsville-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-huntsville-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Huntsville organizations, delivered remotely by a US engineering firm with no local office and no clearances claimed: shared, tamper-evident records for electronic part traceability across supplier tiers, test and configuration records for aerospace hardware, and research data shared with sponsors; CUI and export-controlled technical data stay in your own environment and the ledger holds only fields your security office approves",
      svg: () => {
        let body = "";
        body += text(80, 226, "Shared records for", { size: 46, weight: 700 });
        body += text(80, 282, "Huntsville work", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Part, test and research records that\nseveral companies must trust, with\ncontrolled data kept in your environment.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Supplier tiers", "Electronic part traceability"],
          ["Space hardware + test", "Configuration and test runs"],
          ["Research partners", "Datasets shared with sponsors"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Approved fields,\nhashes and\nsignatures only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Never on the ledger", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "CUI, export-controlled technical data, classified data", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or export-control advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "huntsville-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Huntsville Economy",
      placement: 'H2 "Where Blockchain Fits in the Huntsville Economy"',
      alt: "Huntsville economy and where a shared ledger fits, from public data checked 10 December 2026: the Huntsville metro area had 300.0 thousand nonfarm jobs in October 2026 (BLS, preliminary), the largest group being 72.5 thousand in professional and business services, with 61.0 thousand in government and 35.7 thousand in manufacturing; the City of Huntsville reports Redstone Arsenal's workforce at about 45,500, attributed to Arsenal officials in December 2024; UAH reports 163.1 million dollars in research spending in fiscal 2025; fits are supplier part traceability, test and configuration records, research data provenance and signed release records; a prime's portal or a database is better when one party owns the record",
      svg: () => {
        let body = "";
        const stats = [
          ["300.0k", "nonfarm jobs, Huntsville\nmetro, Oct 2026 (BLS, p)"],
          ["72.5k", "professional and business\nservices, the largest group"],
          ["~45,500", "Redstone Arsenal workforce\n(City of Huntsville, Dec 2024)"],
          ["$163.1M", "UAH research spending,\nFY2025"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Supplier tiers", "Part source, CoC\nand test records"],
          ["Space + test", "Configuration and\ntest data fingerprints"],
          ["Research", "Datasets shared\nwith sponsors"],
          ["Engineering services", "Signed release\nrecords"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one prime owns the record, suppliers will not take part, or the data is classified.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance; City of Huntsville; UAH. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "An engineering economy built around a federal installation", body });
      },
    },
    // 3 ─ Part traceability
    {
      file: "electronic-part-traceability-ledger.webp",
      heading: "Electronic Part Traceability Across Supplier Tiers",
      placement: 'H2 "Electronic Part Traceability Across Supplier Tiers"',
      alt: "How a shared electronic part traceability record works across supplier tiers in five steps: receive a part or lot from the original manufacturer or an authorized distributor and record its identifier, lot, date code and a hash of the certificate of conformance; record inspection and test results with a hash of the report; list consumed part records in each assembly so genealogy survives each hand-off; flag suspect counterfeits so every tier holding the lot sees it, while GIDEP and contracting officer reports go through their own channels; and answer a Government request for traceability documentation from each company's own files, checked against the ledger; reflects DFARS 246.870-2, 252.246-7007 and 252.246-7008",
      svg: () => {
        let body = "";
        const steps = [
          ["Receive", "Source, lot, date\ncode, CoC hash"],
          ["Inspect + test", "Procedure rev,\nresult, report hash"],
          ["Build up", "Assembly lists the\nparts it consumed"],
          ["Flag suspects", "Every tier sees\nthe same lot flag"],
          ["Answer requests", "Own files, checked\nagainst the ledger"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 0 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Fields your security office approves,\nhashes, signatures and timestamps", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Still done outside the ledger", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "GIDEP and contracting officer reports,\nquarantine, the files themselves", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Reflects DFARS 246.870-2, 252.246-7007 and 252.246-7008 (eCFR, checked 10 Dec 2026).", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One traceability record across supplier tiers", body });
      },
    },
    // 4 ─ Alabama rules
    {
      file: "alabama-blockchain-rules-2026.webp",
      heading: "Alabama Rules That Shape the Design",
      placement: 'H2 "Alabama Rules That Shape the Design"',
      alt: "Alabama rules that shape a blockchain design, checked 10 December 2026: the Alabama Monetary Transmission Act, effective 1 August 2017 and administered by the Alabama Securities Commission, covers virtual currency, so custody of funds and keys decides licensing; the Financial Innovation and Market Expansion Act, HB259, signed 9 April 2026 and effective 1 October 2026, requires a permitted issuer for payment stablecoins; the Alabama Personal Data Protection Act, HB351, effective 1 May 2027, gives rights to correct and delete, so personal data stays off-chain; token offers are analysed under state and federal securities law; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Monetary Transmission Act", "Effective 1 Aug 2017; ASC; covers virtual currency", "Custody of funds and keys decides"],
          ["Stablecoin act (HB259)", "Signed 9 Apr 2026; effective 1 Oct 2026", "Permitted issuer needed"],
          ["Personal Data Protection Act", "HB351; effective 1 May 2027", "Personal data off-chain"],
          ["Token offers", "Alabama Securities Act; federal law", "Counsel decides; most records need none"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1030, y + 32, fix, { size: 17, w: 460, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the Alabama Legislature and the Alabama Securities Commission. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Alabama rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-huntsville.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Huntsville blockchain development company: remote, US-wide engineering for part traceability, test records and controlled-data design",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Huntsville", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Part traceability and test records, built remotely", { size: 22, fill: C.muted });
        ["Part traceability", "Test records", "CUI off-chain", "Alabama rules", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
