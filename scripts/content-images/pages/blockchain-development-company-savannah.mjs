import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Savannah, Georgia";

export default {
  slug: "blockchain-development-company-savannah",
  contentDir: "blockchain-development-company-savannah-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-savannah-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Savannah-area importers, exporters, distribution centers and truckers whose containers move through the Port of Savannah, delivered remotely by a US engineering firm with no local office that is not an ocean carrier, terminal operator, forwarder, NVOCC, customs broker or law firm: one shared, tamper-evident record per container linking the free time and rate terms, the availability date and any holds, each gate move and refused empty return, the demurrage or detention invoice with each field federal rules require, and the dispute and outcome; contracts, rates and bank details stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per container", { size: 37, weight: 700 });
        body += text(80, 282, "from free time to invoice dispute", { size: 37, weight: 700, fill: C.amber });
        body += text(80, 340, "Each move signed by the trucker,\neach invoice field checked on arrival,\nevery dispute dated.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Free time and terms", "Rule, free days, rate"],
          ["Available, moved", "Holds, gate moves, returns"],
          ["Invoice and dispute", "Fields checked, clocks"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "References, hashes,\ndates, field checks\nand signer roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Contracts, rates, bank details, whether a charge is owed", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal advice · not a carrier, terminal, forwarder, NVOCC or customs broker", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "savannah-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Savannah Economy",
      placement: 'H2 "Where Blockchain Fits in the Savannah Economy"',
      alt: "Savannah economy and where a shared container charge record fits, from public data checked 10 December 2026: BLS counts 219.2 thousand nonfarm jobs in the Savannah metro area in October 2026 (preliminary); transportation and material moving occupations were 13.1 percent of local employment in May 2025 against 8.8 percent nationally; in 2025 Chatham County's marine cargo handling had 2,386 jobs and a location quotient of 34.92; the Georgia Ports Authority reports 5.67 million TEUs in fiscal year 2026; fits are importers and exporters, distribution centers and truckers, with billing parties invited to join; aircraft, vehicle, tourism and film records stay off this design; a freight audit tool is better when charges are rare",
      svg: () => {
        let body = "";
        const stats = [
          ["219.2k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["13.1%", "transport and material\nmoving jobs (US 8.8%)"],
          ["34.92", "marine cargo handling\nlocation quotient 2025"],
          ["5.67M", "TEUs at Savannah,\nFY2026 (GPA)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Cargo owners", "Terms, invoices,\ndisputes"],
          ["Warehouses", "Empty ready\nfor return"],
          ["Truckers", "Gate moves and\nrefused returns"],
          ["Plants, tourism", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when charges are rare, one party holds all the evidence, nobody else will sign, or disputes already settle.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS OEWS (May 2025); BLS QCEW Chatham 2025; GPA (28 Jul 2026). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A port county: who holds the evidence behind a charge", body });
      },
    },
    // 3 ─ Flow
    {
      file: "container-charge-record-free-time-to-invoice-savannah.webp",
      heading: "One Container, One Record From Free Time to Invoice",
      placement: 'H2 "One Container, One Record From Free Time to Invoice"',
      alt: "How one shared record follows a container in six steps: the free time and rate terms are recorded as a fingerprint of the tariff rule or contract section; the availability date or earliest return date is recorded with any customs or carrier hold and its source; each gate-out, refused empty return and gate-in is signed by the trucker; the demurrage or detention invoice is checked field by field against 46 CFR 541.6 and its date against the 30-day issuing clock; a mitigation, refund or waiver request is recorded inside the at-least-30-day window and the billing party's 30 days to respond are counted; and the outcome is recorded with its reference; contracts, rates and bank details stay off the ledger, and the ledger does not decide whether a charge is owed",
      svg: () => {
        let body = "";
        const steps = [
          ["Terms", "Rule, free days,\nrate references"],
          ["Available", "Date, holds\nand source"],
          ["Moved", "Gate-out, refused\nreturn, gate-in"],
          ["Invoiced", "Required fields,\n30-day clock"],
          ["Disputed", "Request, evidence,\nresponse date"],
          ["Settled", "Paid, waived\nor refunded"],
        ];
        const w = 212, gap = 33;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 16, top: true, accent: i === 3 });
          if (i < 5) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "References, dates, totals, field\nchecks, hashes, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Contracts, negotiated rates, invoices,\nbank details, driver details", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Invoice within 30 days of the last charge; at least 30 days to dispute (46 CFR 541.7, 541.8). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One container, one shared charge record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "savannah-container-charge-blockchain-rules-2026.webp",
      heading: "Federal and Georgia Rules That Shape the Design",
      placement: 'H2 "Federal and Georgia Rules That Shape the Design"',
      alt: "Federal and Georgia rules that shape a blockchain design for container demurrage and detention records, checked 10 December 2026: the Federal Maritime Commission's billing rule, 46 CFR part 541, in effect since 28 May 2024, lists the information every invoice must carry, says a missing item ends the obligation to pay, and sets 30-day clocks for issuing and disputing invoices; section 541.4 on who may be billed was set aside by the D.C. Circuit and removed on 29 December 2025; the interpretive rule at 46 CFR 545.5 and charge complaints under 46 U.S.C. 41310 look at availability, empty returns and inspections; Georgia's electronic transactions act, breach statute, lack of a privacy law and money transmission rules sit last because the record holds no personal data and moves no money; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["46 CFR part 541 (FMC billing rule)", "Required invoice fields; 30-day clocks; 541.4 removed 29 Dec 2025", "Checklist in config"],
          ["46 CFR 545.5; 46 U.S.C. 41310", "Availability, empty return, inspections; charge complaints", "Events with sources"],
          ["GPA schedules; O.C.G.A. 10-12", "Who bills is a field; electronic records by agreement", "Network rules"],
          ["O.C.G.A. 10-1-912; privacy; money", "Agencies and brokers; no privacy law; kiosks", "Records, no money"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1100, y + 32, fix, { size: 17, w: 390, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR, Federal Register, FMC, US Code, GPA and Georgia sources. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and Georgia rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-savannah.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Savannah blockchain development company: remote, US-wide engineering for shared container demurrage and detention records from free time to invoice dispute, for importers, exporters, distribution centers and truckers",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Savannah Port Users", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared container charge records, built remotely", { size: 22, fill: C.muted });
        ["Free time", "Gate moves", "Invoice fields", "Disputes", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
