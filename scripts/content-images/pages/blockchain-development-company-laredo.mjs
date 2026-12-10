import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Laredo, Texas";

export default {
  slug: "blockchain-development-company-laredo",
  contentDir: "blockchain-development-company-laredo-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-laredo-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Laredo importers, exporters, carriers, freight forwarders and warehouses, delivered remotely by a US engineering firm with no local office and no customs broker license: one shared, tamper-evident record per cross-border load, USMCA origin files that link each certification to its supporting evidence, and freight settlement records that tie carrier invoices to events; customs filings stay in ACE and Mexico's own systems, and prices, supplier costs and driver details stay in your own systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per load", { size: 46, weight: 700 });
        body += text(80, 282, "across the Laredo border", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Documents and status that exporters,\ncarriers, brokers and importers in two\ncountries can all check.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Shipment record", "Document versions, hand-offs"],
          ["USMCA origin file", "Certification + evidence links"],
          ["Freight settlement", "Invoices tied to events"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, references,\nsignatures and\nstatus only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not replaced", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "ACE entries, Carta Porte, prices, driver details", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal, tax or customs advice · not a customs broker", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "laredo-trade-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Laredo Trade Economy",
      placement: 'H2 "Where Blockchain Fits in the Laredo Trade Economy"',
      alt: "Laredo trade economy and where a shared ledger fits, from public data checked 10 December 2026: the Laredo metro had 117.2 thousand nonfarm jobs in October 2026, 36.9 thousand of them in trade, transportation and utilities (BLS, preliminary); BTS border crossing data record 2,945,388 inbound truck crossings at the Laredo port of entry in 2025, 38.8% of inbound trucks on the US-Mexico border; the Texas Comptroller puts 2024 trade through Port Laredo at 339.7 billion dollars, 62 percent of Texas land port trade; fits are shared shipment records, USMCA origin files, freight settlement and warehouse hand-offs; a broker portal or database is better when one company runs the lane",
      svg: () => {
        let body = "";
        const stats = [
          ["36.9k of 117.2k", "metro jobs in trade,\ntransport, utilities (BLS, p)"],
          ["2,945,388", "inbound truck crossings,\nLaredo port, 2025 (BTS)"],
          ["38.8%", "of inbound trucks on the\nUS-Mexico border (BTS)"],
          ["$339.7B", "Port Laredo trade, 2024\n(Texas Comptroller)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: i === 0 ? 32 : 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Shipments", "Document versions\nand hand-offs"],
          ["USMCA origin", "Certifications linked\nto their evidence"],
          ["Settlement", "Carrier invoices\ntied to events"],
          ["Warehouses", "Receipts, counts\nand seal checks"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one forwarder or broker runs the lane, the other side will not sign, or the real fix is data entry.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BTS Border Crossing Entry Data (2025); Texas Comptroller (2024). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Goods pass through Laredo: who must agree on each load", body });
      },
    },
    // 3 ─ Shipment flow
    {
      file: "cross-border-shipment-record-ledger.webp",
      heading: "One Shipment, One Record Across the Border",
      placement: 'H2 "One Shipment, One Record Across the Border"',
      alt: "How one shared record follows a northbound load through Laredo in five steps: the exporter records signed fingerprints and version numbers of the commercial invoice, packing list and certification of origin; the Mexican carrier records pickup, seal number and a reference to the Carta Porte it issued; the transfer carrier records the hand-off and bridge crossing and that the advance truck manifest was sent to CBP under 19 CFR 123.92; the importer or licensed broker files the entry in ACE and the ledger records only the reference and status; and the US carrier and receiver sign proof of delivery; filings stay in ACE and Mexico's systems, and a ledger does not shorten inspection or wait times",
      svg: () => {
        let body = "";
        const steps = [
          ["Documents", "Invoice, packing\nlist: hash + version"],
          ["Mexican leg", "Pickup, seal,\nCarta Porte ref."],
          ["Crossing", "Hand-off; manifest\nsent (123.92)"],
          ["US entry", "Filed in ACE;\nreference only"],
          ["Delivery", "Proof of delivery\nsigned by all"],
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
        body += text(110, 548, "Document hashes and versions, signed\nhand-offs, filing references and status", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "ACE entries, Carta Porte, documents,\nprices and driver details", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "A ledger does not shorten inspection or bridge wait times. Not customs or legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One northbound load, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "texas-cross-border-blockchain-rules-2026.webp",
      heading: "Texas and Cross-Border Rules That Shape the Design",
      placement: 'H2 "Texas and Cross-Border Rules That Shape the Design"',
      alt: "Texas and cross-border rules that shape a blockchain design, checked 10 December 2026: the Texas Money Services Modernization Act, Finance Code chapter 152, effective 1 September 2023, and the Department of Banking's Supervisory Memorandum 1037, revised 28 January 2025, make custody of money or monetary value the licensing question; the Texas Data Privacy and Security Act, effective 1 July 2024, means personal data stays off-chain; USMCA certifications under 19 CFR Part 182 are valid four years and importers keep records at least five years; entries stay in ACE and the Mexican Carta Porte stays with SAT's system; not legal, tax or customs advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Money Services Modernization Act + SM 1037", "Ch. 152, eff. 1 Sep 2023; memo revised 28 Jan 2025", "Custody decides licensing"],
          ["Texas Data Privacy and Security Act", "Effective 1 Jul 2024; AG enforces", "Personal data off-chain"],
          ["USMCA origin (19 CFR Part 182)", "Valid 4 years; records kept at least 5 years", "Retention plan for the file"],
          ["ACE (US) and Carta Porte (Mexico)", "Filings stay in each country's systems", "Ledger records references"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1030, y + 32, fix, { size: 17, w: 460, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against eCFR, CBP, Texas DIR and other listed sources. Not legal, tax or customs advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Texas and cross-border rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-laredo.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Laredo blockchain development company: remote, US-wide engineering for cross-border shipment records, USMCA origin files and freight settlement",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Laredo Trade", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Cross-border shipment records, built remotely", { size: 22, fill: C.muted });
        ["Shipment records", "USMCA origin", "Settlement", "Texas rules", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
