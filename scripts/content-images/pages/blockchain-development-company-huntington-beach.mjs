import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Huntington Beach, California";

export default {
  slug: "blockchain-development-company-huntington-beach",
  contentDir: "blockchain-development-company-huntington-beach-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-huntington-beach-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for the well operators, plugging contractors, environmental consultants, methane testing firms, developers and property owners who deal with Huntington Beach's old oil wells, delivered remotely by a US engineering firm with no local office that is not a well operator, plugging contractor, petroleum engineer, environmental consultant, testing firm, title company or law firm and does no aerospace or defense work: one shared, tamper-evident record per well linking its abandonment history, any site review and re-abandonment, each leak test, the construction that followed and each change of owner; owner details, prices and reports stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per old well", { size: 37, weight: 700 });
        body += text(80, 282, "from plugging to building over it", { size: 37, weight: 700, fill: C.amber });
        body += text(80, 340, "Each re-abandonment signed by the contractor,\neach leak test by the testing firm,\neach site plan by the developer.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Well and history", "Operator, abandonment date"],
          ["Reviewed, re-plugged", "Opinion, work report"],
          ["Tested, built, sold", "Leak tests, plans, handover"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "References, hashes,\ndates and signer\nroles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Owner details, prices, who is responsible", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 11 Dec 2026 · not legal advice · not a well operator, contractor, consultant or testing firm", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "huntington-beach-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Huntington Beach Economy",
      placement: 'H2 "Where Blockchain Fits in the Huntington Beach Economy"',
      alt: "Huntington Beach economy and where a shared well site record fits, from public data checked 11 December 2026: BLS counts 1,708.7 thousand nonfarm jobs in the Anaheim-Santa Ana-Irvine metropolitan division, which is Orange County, in October 2026 (preliminary); in 2025 the county's private mining sector had a location quotient of 0.05, while environmental consulting services had a location quotient of 2.32 and remediation services 1.64; fits are well operators, plugging contractors, environmental consultants and testing firms, and developers and owners; aerospace, medical device and health care records stay off this design; a well file is better when one company holds everything",
      svg: () => {
        let body = "";
        const stats = [
          ["1,708.7k", "metro division nonfarm\njobs, Oct 2026 (BLS, p)"],
          ["0.05", "private mining location\nquotient, Orange Co. 2025"],
          ["2.32", "environmental consulting\nlocation quotient 2025"],
          ["1.64", "remediation services\nlocation quotient 2025"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Well operators", "Plugging and\nre-abandonment"],
          ["Testers, consultants", "Leak tests,\nmethane surveys"],
          ["Developers, owners", "Site plans, permits,\nhandover at sale"],
          ["Aerospace, health", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one company holds everything, wells are few and settled, nobody else will sign, or nobody outside asks.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Orange County and US, 2025. Checked 11 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Who holds the evidence behind an old oil well", body });
      },
    },
    // 3 ─ Flow
    {
      file: "oil-well-plugging-to-building-record-huntington-beach.webp",
      heading: "One Well, One Record From Plugging to Building Permit",
      placement: 'H2 "One Well, One Record From Plugging to Building Permit"',
      alt: "How one shared record follows an old oil well in six steps: the well's identifier, location, operator of record and abandonment date are recorded with fingerprints of the state's file copies; any request for the state's opinion before construction and the opinion received are recorded with dates; a re-abandonment is recorded with the contractor's work report and the operator's filing reference; each leak test or methane survey is recorded with its date and the testing firm's signature; permit references, the site plan and as-built drawings are recorded by the developer; and each sale is recorded as a handover so the buyer receives the whole record; owner details and prices stay off the ledger, and the ledger does not decide who is responsible",
      svg: () => {
        let body = "";
        const steps = [
          ["Identified", "Operator, date,\nstate file copies"],
          ["Reviewed", "State opinion\nbefore building"],
          ["Re-plugged", "Work report,\nfiling reference"],
          ["Tested", "Leak test,\nmethane survey"],
          ["Built", "Permit, site plan,\nas-built"],
          ["Handed over", "Buyer gets\nthe whole record"],
        ];
        const w = 212, gap = 33;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 16, top: true, accent: i === 1 });
          if (i < 5) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "References, dates, locations,\nhashes, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Owner details, prices, contracts,\nwell logs, test readings, drawings", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Well records filed within 60 days of abandonment (Cal. PRC 3215). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One well, one shared record from plugging to building", body });
      },
    },
    // 4 ─ Rules
    {
      file: "huntington-beach-oil-well-blockchain-rules-2026.webp",
      heading: "California and City Rules That Shape the Design",
      placement: 'H2 "California and City Rules That Shape the Design"',
      alt: "California and City rules that shape a blockchain design for old oil well records, checked 11 December 2026: Public Resources Code section 3208 sets when a well is properly abandoned; section 3208.1 lets the state order re-abandonment and shifts responsibility from the plugging operator to owners or developers in three cases, including construction from 1 January 1988 without the state's opinion; section 3215 requires well records filed within 60 days of abandonment; 14 CCR 1723 sets general plugging requirements; CalGEM's construction site well review and the City's oil code tie building permits to well review; privacy and digital asset licensing rows sit last because the record holds no personal data and moves no money; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Cal. PRC 3208, 3208.1", "Proper abandonment; re-abandonment and who is responsible (1 Jan 1988)", "Dated, signed steps"],
          ["Cal. PRC 3215; 14 CCR 1723", "Well records filed within 60 days; cement plugs across intervals", "Fingerprints only"],
          ["CalGEM site review; City oil code", "Well review before building; permits need Fire Department approval", "References as fields"],
          ["CCPA; Digital Financial Assets Law", "Privacy rules (2026); licensing since 1 Jul 2026", "No personal data, no money"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1100, y + 32, fix, { size: 17, w: 390, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 11 Dec 2026 against a published code copy (current to 1 Jan 2026), 14 CCR, the CPPA and indexed state and City text. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "California and City rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-huntington-beach.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Huntington Beach blockchain development company: remote, US-wide engineering for shared old oil well records from plugging to leak tests and construction, for well operators, contractors, consultants, developers and owners",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Huntington Beach Wells", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared old oil well records, built remotely", { size: 22, fill: C.muted });
        ["Plugging", "Re-abandonment", "Leak tests", "Site plans", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
