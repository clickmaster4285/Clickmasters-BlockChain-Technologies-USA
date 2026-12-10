import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Corpus Christi, Texas";

export default {
  slug: "blockchain-development-company-corpus-christi",
  contentDir: "blockchain-development-company-corpus-christi-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-corpus-christi-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Corpus Christi crude oil and LNG exporters, terminals, refiners, petrochemical plants and their buyers, delivered remotely by a US engineering firm with no local office that is not a cargo inspector, laboratory or export filer: one shared, tamper-evident record per export cargo linking measurement tickets, quality certificates and document versions; LNG cargo records that link each shipment to its methane evidence; and signed custody events for refinery and plant transfers; certificates, export filings, prices and assays stay with the parties that own them",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per cargo", { size: 46, weight: 700 });
        body += text(80, 282, "on the Corpus Christi channel", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Tickets, certificates and document versions\nthat sellers, terminals, inspectors and\nbuyers can all check.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Crude export cargo", "Tickets, Q&Q certificates"],
          ["LNG cargo", "Measurement + methane evidence"],
          ["Plant transfers", "Signed custody events"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, versions,\nsignatures and\nstatus only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not replaced", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Certificates, AES filings, prices, assays", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or export-control advice · not a cargo inspector", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "corpus-christi-energy-port-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Corpus Christi Energy Port Economy",
      placement: 'H2 "Where Blockchain Fits in the Corpus Christi Energy Port Economy"',
      alt: "Corpus Christi energy port economy and where a shared ledger fits, from public data checked 10 December 2026: the Port of Corpus Christi reports 203.4 million tons moved through the ship channel in 2025, of which 127.4 million tons were crude oil, and LNG exports grew 15.4 percent to 18.6 million tons; BLS counts 26.7 thousand of the metro's 203.5 thousand nonfarm jobs in mining, logging and construction in October 2026 (preliminary); fits are crude export cargo records, LNG cargo records with methane evidence, refinery and petrochemical custody transfers and buyer emissions requests; an inspection portal or database is better when one company holds every record",
      svg: () => {
        let body = "";
        const stats = [
          ["203.4M tons", "through the ship channel,\n2025 (Port of Corpus Christi)"],
          ["127.4M tons", "of crude oil shipments,\n2025 (Port)"],
          ["18.6M tons", "LNG exports, 2025,\nup 15.4% (Port)"],
          ["26.7k of 203.5k", "metro jobs in mining,\nlogging, construction (BLS, p)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: i === 3 ? 32 : 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Crude cargoes", "Tickets and Q&Q\ncertificates"],
          ["LNG cargoes", "Measurement and\nmethane evidence"],
          ["Plant transfers", "Pipeline and barge\ncustody events"],
          ["Buyer requests", "Evidence linked\nto each cargo"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one company holds every record, the counterparties will not sign, or the real problem is the measurement.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: Port of Corpus Christi release (27 Jan 2026); BLS Economy at a Glance (Oct 2026). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Energy leaves Corpus Christi by ship: who must agree on each cargo", body });
      },
    },
    // 3 ─ Cargo flow
    {
      file: "crude-export-cargo-record-ledger.webp",
      heading: "One Cargo, One Record From Shore Tank to Tanker",
      placement: 'H2 "One Cargo, One Record From Shore Tank to Tanker"',
      alt: "How one shared record follows a crude oil export cargo in five steps: seller, buyer and terminal sign each version of the nomination; the terminal records hashes of tank gauge or meter tickets and the independent inspector signs that it witnessed them; the laboratory records a hash of each certificate of analysis; the inspector records the quantity and quality certificates and the ship's figures, the bill of lading reference is linked, and only the reference of the export filing made in AES under 15 CFR 30.4 is recorded; and the buyer's discharge figures and any claim are linked to the same cargo; certificates, filings, prices and assays stay where they are, and a ledger does not make a measurement more accurate",
      svg: () => {
        let body = "";
        const steps = [
          ["Nomination", "Grade, quantity,\nwindow: signed"],
          ["Shore figures", "Tank or meter\ntickets: hashes"],
          ["Quality", "Certificate of\nanalysis: hash"],
          ["Loading", "Q&Q certificates,\nB/L, AES ref."],
          ["Discharge", "Buyer figures,\nclaims linked"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 1 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Document hashes and versions, signer\nand date, filing references and status", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Certificates, tickets, AES filings,\nprices, assays and contract terms", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "A hash proves a ticket is unchanged, not that the measurement was right. Not legal or export-control advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One crude export cargo, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "corpus-christi-energy-export-blockchain-rules-2026.webp",
      heading: "Federal, EU and Texas Rules That Shape the Design",
      placement: 'H2 "Federal, EU and Texas Rules That Shape the Design"',
      alt: "Federal, EU and Texas rules that shape a blockchain design for energy cargoes, checked 10 December 2026: export information is filed in AES 24 hours before loading vessel cargo, or up to five days after export for approved filers, and export documents are kept five years under 15 CFR part 30; the EU Methane Regulation 2024/1787 importer dates are being postponed, with the European Parliament endorsing a two-year delay on 26 November 2026 and Council endorsement pending; EPA's 2025 proposal to reconsider the Greenhouse Gas Reporting Program was not final; the Texas Money Services Modernization Act and Supervisory Memorandum 1037 matter only if payments are added, and under the Texas Data Privacy and Security Act personal data stays off-chain; not legal or export-control advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Export filing and records (15 CFR part 30)", "AES 24h before loading; records kept 5 years", "Ledger records references"],
          ["EU Methane Regulation (EU) 2024/1787", "Parliament backed 2-year delay, 26 Nov 2026", "Dates in config, not code"],
          ["EPA Greenhouse Gas Reporting Program", "Sept 2025 reconsideration not final", "Works under any regime"],
          ["Texas MSMA + SM 1037; Texas privacy act", "Payments only; privacy act eff. 1 Jul 2024", "Personal data off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1030, y + 32, fix, { size: 17, w: 460, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against eCFR, the European Parliament, EPA, Texas DIR and other listed sources. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal, EU and Texas rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-corpus-christi.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Corpus Christi blockchain development company: remote, US-wide engineering for crude and LNG export cargo records, inspection evidence and methane data",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Corpus Christi Energy", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Export cargo records, built remotely", { size: 22, fill: C.muted });
        ["Crude cargoes", "LNG cargoes", "Inspection evidence", "Methane data", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
