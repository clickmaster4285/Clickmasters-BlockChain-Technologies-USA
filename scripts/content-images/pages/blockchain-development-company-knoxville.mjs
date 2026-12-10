import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Knoxville, Tennessee";

export default {
  slug: "blockchain-development-company-knoxville",
  contentDir: "blockchain-development-company-knoxville-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-knoxville-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Knoxville-area nuclear suppliers, fabricators, dedicating entities, construction teams and manufacturers, delivered remotely by a US engineering firm with no local office that is not a nuclear quality assurance supplier or dedicating entity and takes no Department of Energy or national-security work: one shared, tamper-evident record per heat or serial number linking material test reports, inspection reports and dedication packages; and a notice trail showing which purchasers received an item and when they were told about a deviation; quality records, drawings and technical data stay in your own systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per heat", { size: 46, weight: 700 });
        body += text(80, 282, "from mill to installation", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Material reports, inspections and dedication\npackages that suppliers, buyers and\nauditors can all check.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Material certification", "Test reports by heat number"],
          ["Dedication", "Critical characteristics, signed"],
          ["Deviation notices", "Who received it, who was told"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, versions,\nsigner roles and\ndates only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not replaced", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Quality records, drawings, technical data", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or export-control advice · no DOE or national-security work", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "knoxville-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Knoxville Economy",
      placement: 'H2 "Where Blockchain Fits in the Knoxville Economy"',
      alt: "Knoxville economy and where a shared ledger fits, from public data checked 10 December 2026: BLS counts 458.7 thousand nonfarm jobs in the Knoxville metro area in October 2026 (preliminary), 43.5 thousand of them in manufacturing; ORNL reports 7,427 employees in fiscal 2025, more than 92 percent living in the metro area; the NRC approved a construction permit for TVA's 300-megawatt small modular reactor at the Clinch River site in Oak Ridge on 29 September 2026; fits are material test reports for nuclear construction suppliers, commercial-grade dedication evidence, deviation and purchaser notice trails, and manufacturer evidence for customers; a supplier portal or document control system is better when one buyer holds every record",
      svg: () => {
        let body = "";
        const stats = [
          ["458.7k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["43.5k", "metro manufacturing\njobs, Oct 2026 (BLS, p)"],
          ["7,427", "ORNL employees, FY2025;\n92%+ live in the metro (ORNL)"],
          ["300 MW", "SMR construction permit,\nClinch River, 29 Sep 2026 (NRC)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Nuclear suppliers", "Material and\ninspection reports"],
          ["Dedication", "Evidence linked\nto each item"],
          ["Deviations", "Purchasers and\nnotice trail"],
          ["Manufacturers", "Evidence a customer\ncan check"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one buyer's portal holds every record, the suppliers will not sign, or the real problem is the quality program.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); ORNL Economic Impact Report (Sep 2026); NRC release 26-079. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Nuclear construction and manufacturing: who must trust each record", body });
      },
    },
    // 3 ─ Item flow
    {
      file: "nuclear-supplier-heat-number-record-ledger.webp",
      heading: "One Heat Number, One Record From Mill to Installation",
      placement: 'H2 "One Heat Number, One Record From Mill to Installation"',
      alt: "How one shared record follows a component for nuclear construction in five steps: the buyer records a hash and version of the purchase order's technical and quality requirements; the mill or supplier records a hash of each certified material test report against its heat number; the fabricator records hashes of inspection, examination and test reports signed under a role key; for a commercial grade item the dedicating entity records a hash of its dedication package and signs acceptance; and the constructor or owner records receipt inspection and where the item was installed; reports, drawings, prices and technical data stay where they are, and a ledger does not make an inspection better",
      svg: () => {
        let body = "";
        const steps = [
          ["Requirements", "Purchase order\nversion: hash"],
          ["Material", "Test report by\nheat number"],
          ["Fabrication", "Inspection and\nexam reports"],
          ["Dedication", "Package hash,\nsigned acceptance"],
          ["Installation", "Receipt and\nlocation linked"],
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
        body += text(110, 548, "Record hashes and versions, heat, lot\nor serial numbers, signer roles, dates", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Reports, drawings, technical data,\nprices and people's names", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "A hash proves a record is unchanged, not that the inspection was right. Not legal or export-control advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One component, one shared quality record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "knoxville-nuclear-supplier-blockchain-rules-2026.webp",
      heading: "Federal and Tennessee Rules That Shape the Design",
      placement: 'H2 "Federal and Tennessee Rules That Shape the Design"',
      alt: "Federal and Tennessee rules that shape a blockchain design for nuclear supplier records, checked 10 December 2026: Appendix B to 10 CFR Part 50 requires identification by heat, part or serial number and complete inspection records; 10 CFR Part 21 requires deviations to be evaluated within 60 days and records of purchasers of basic components kept 10 years; DOE's 10 CFR Part 810 means technical data stays off the ledger; Tennessee Code 47-10-202, enacted in 2018, recognizes records and signatures secured through distributed ledger technology and smart contract execution; Tennessee money transmission law matters only if payments are added, and under the Tennessee Information Protection Act, effective 1 July 2025, personal data stays off-chain; not legal or export-control advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Quality records (10 CFR 50 App. B; Part 21)", "Heat or serial ID; evaluate in 60 days; purchasers kept 10 years", "Keyed by heat number"],
          ["Export controls (DOE 10 CFR Part 810)", "Covers technology transfers for nuclear work abroad", "Technical data off-chain"],
          ["Tennessee DLT statute (Tenn. Code 47-10-202)", "2018: ledger records and smart contracts recognized", "Counsel reviews terms"],
          ["Tennessee money law; privacy act", "Payments only; privacy act effective 1 Jul 2025", "Personal data off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against eCFR and the other listed sources. ASME NQA-1 is an industry standard, not law. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and Tennessee rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-knoxville.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Knoxville blockchain development company: remote, US-wide engineering for nuclear supplier quality records, dedication evidence and deviation notice trails",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Knoxville Suppliers", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Nuclear supplier quality records, built remotely", { size: 22, fill: C.muted });
        ["Heat numbers", "Material reports", "Dedication evidence", "Deviation notices", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
