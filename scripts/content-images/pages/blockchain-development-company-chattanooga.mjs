import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Chattanooga, Tennessee";

export default {
  slug: "blockchain-development-company-chattanooga",
  contentDir: "blockchain-development-company-chattanooga-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-chattanooga-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Chattanooga-area carriers, shippers, third-party logistics providers, manufacturers and cargo insurers, delivered remotely by a US engineering firm with no local office that is not a carrier, freight broker, claims adjuster or insurance producer: one shared, tamper-evident record per freight loss and damage claim linking the delivery exception, the written claim, the carrier's acknowledgment and its decision; overlapping claims and salvage of refused goods leave a trail every party can check; claim files, photos and payments stay in your own systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per claim", { size: 46, weight: 700 });
        body += text(80, 282, "from exception to decision", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Delivery exceptions, written claims and\ncarrier decisions that shippers, brokers\nand insurers can all check.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Delivery exception", "Receipt notes and photos"],
          ["Written claim", "Amount and documents sent"],
          ["Carrier decision", "Paid, declined or offer"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, dates,\nclaim numbers and\nsigner roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Claim files, photos, payments, liability", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal or insurance advice · not a carrier, broker or claims adjuster", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "chattanooga-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Chattanooga Economy",
      placement: 'H2 "Where Blockchain Fits in the Chattanooga Economy"',
      alt: "Chattanooga economy and where a shared claim record fits, from public data checked 10 December 2026: BLS counts 295.3 thousand nonfarm jobs in the Chattanooga TN-GA metro area in October 2026 (preliminary), 54.3 thousand of them in trade, transportation and utilities and 38.7 thousand in manufacturing; transportation and material moving occupations were 10.4 percent of local employment in May 2025 against 8.8 percent nationally; fits are carrier claim files, shipper and 3PL OS&D evidence, refused automotive parts and salvage, and cargo insurer recovery; a claims portal is better when one company holds every claim",
      svg: () => {
        let body = "";
        const stats = [
          ["295.3k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["54.3k", "trade, transportation and\nutilities jobs (BLS, p)"],
          ["38.7k", "manufacturing jobs,\nOct 2026 (BLS, p)"],
          ["10.4%", "transport and moving jobs,\nMay 2025; US 8.8% (BLS)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Carriers", "Claim files and\ndecision dates"],
          ["Shippers, 3PLs", "OS&D evidence\nlinked to claims"],
          ["Auto plants", "Refused parts\nand salvage"],
          ["Cargo insurers", "Same file for\nrecovery"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one carrier's claims portal serves everyone, the other parties will not sign, or claims are few.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance, Chattanooga TN-GA (Oct 2026); BLS OEWS release (10 Jul 2026). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Freight, manufacturing and insurance: who must trust each claim", body });
      },
    },
    // 3 ─ Claim flow
    {
      file: "freight-claim-record-ledger-chattanooga.webp",
      heading: "One Claim, One Record From Delivery Exception to Decision",
      placement: 'H2 "One Claim, One Record From Delivery Exception to Decision"',
      alt: "How one shared record follows a freight loss and damage claim in five steps: the receiver records a hash of the signed delivery receipt with exception notes and photos against the bill of lading number; the claimant records a hash of the written claim, the amount and the supporting documents; the carrier records its claim file number, date of receipt and acknowledgment, due within 30 days under 49 CFR 370.5; the carrier records inspection reports and status letters; and the carrier records whether it paid, declined or offered a compromise, due within 120 days under 49 CFR 370.9, with the payment reference; claim letters, photos, invoices and names stay where they are, and a ledger does not decide liability",
      svg: () => {
        let body = "";
        const steps = [
          ["Exception", "Delivery receipt\nnotes: hash"],
          ["Claim", "Written claim,\namount, documents"],
          ["Acknowledge", "File number;\nwithin 30 days"],
          ["Investigate", "Reports and\nstatus letters"],
          ["Decision", "Paid, declined or\noffer; 120 days"],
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
        body += text(110, 548, "Document hashes, bill of lading and\nclaim numbers, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Claim letters, photos, invoices,\npayments and people's names", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Time limits from 49 CFR 370.5 and 370.9 (eCFR, 8 Dec 2026). A ledger does not decide liability. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One freight claim, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "chattanooga-freight-claim-blockchain-rules-2026.webp",
      heading: "Federal and Tennessee Rules That Shape the Design",
      placement: 'H2 "Federal and Tennessee Rules That Shape the Design"',
      alt: "Federal and Tennessee rules that shape a blockchain design for freight claim records, checked 10 December 2026: under the Carmack Amendment, 49 U.S.C. 14706, a carrier may not give less than 9 months to file a claim or 2 years to sue after written disallowance; 49 CFR Part 370 requires acknowledgment within 30 days and a decision within 120 days or status letters every 60 days; 49 CFR Part 379 lets records be kept by any technology that accurately reflects them; Tennessee money transmission law matters only if claims are paid in tokens; Tennessee Code 47-10-202, enacted in 2018, recognizes records and signatures secured through distributed ledger technology and smart contract execution; under the Tennessee Information Protection Act, effective 1 July 2025, personal data stays off-chain; not legal or insurance advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Carmack Amendment (49 U.S.C. 14706); 49 CFR 370", "9 months to claim, 2 years to sue; 30-day and 120-day steps", "One record per claim"],
          ["Record keeping (49 CFR Part 379)", "Any technology that accurately reflects the record", "Your system stays official"],
          ["Tennessee money law; DLT statute (2018)", "Token payouts need counsel; ledger records recognized", "Payment references only"],
          ["Tennessee Information Protection Act", "Effective 1 Jul 2025", "Personal data off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against govinfo, eCFR and the other listed sources. Georgia companies ask their own counsel. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and Tennessee rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-chattanooga.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Chattanooga blockchain development company: remote, US-wide engineering for freight claim records, delivery exceptions and salvage trails",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Chattanooga Freight", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Freight claim records, built remotely", { size: 22, fill: C.muted });
        ["Claim files", "Delivery exceptions", "Overlapping claims", "Salvage trails", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
