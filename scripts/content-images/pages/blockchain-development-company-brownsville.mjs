import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Brownsville, Texas";

export default {
  slug: "blockchain-development-company-brownsville",
  contentDir: "blockchain-development-company-brownsville-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-brownsville-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Brownsville-area ship recycling yards and the vessel sellers, marine chemists, surveyors, waste haulers and scrap metal buyers who work with them, delivered remotely by a US engineering firm with no local office that is not a ship recycler, marine chemist, surveyor, environmental consultant, waste hauler, scrap dealer or law firm: one shared, tamper-evident record per end-of-life vessel linking its hazardous materials inventory, each removal and waste manifest, each hot work certificate and each scrap steel lot sold; prices, contracts and worker records stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per vessel", { size: 37, weight: 700 });
        body += text(80, 282, "from hazardous materials to scrap", { size: 37, weight: 700, fill: C.amber });
        body += text(80, 340, "Each removal signed by the hauler,\neach hot work certificate fingerprinted,\neach steel lot signed by the buyer.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Vessel and inventory", "Flag, IMO number, plan"],
          ["Removed, cleared", "Manifests, hot work"],
          ["Cut, weighed, sold", "Lots, tickets, receipts"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "References, hashes,\ndates, weights\nand signer roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Prices, worker records, whether a space is safe", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal advice · not a recycler, marine chemist, surveyor or waste hauler", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "brownsville-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Brownsville Economy",
      placement: 'H2 "Where Blockchain Fits in the Brownsville Economy"',
      alt: "Brownsville economy and where a shared ship recycling record fits, from public data checked 10 December 2026: BLS counts 159.7 thousand nonfarm jobs in the Brownsville-Harlingen metro area in October 2026 (preliminary); in 2025 Cameron County's ship and boat building had 749 jobs and a location quotient of 5.09, and recyclable material merchant wholesalers, which include scrap metal dealers, had 519 jobs and a location quotient of 5.21; the Texas Comptroller reports 22.7 billion dollars of trade through the Port of Brownsville in 2024; fits are recycling yards, vessel sellers, marine chemists and surveyors, waste haulers and scrap buyers; health care, space and defense records stay off this design; a yard system is better when vessels are few",
      svg: () => {
        let body = "";
        const stats = [
          ["159.7k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["5.09", "ship and boat building\nlocation quotient 2025"],
          ["5.21", "scrap and recyclable\nwholesalers LQ 2025"],
          ["$22.7B", "Port of Brownsville\ntrade, 2024 (Comptroller)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Recycling yards", "Intake, removals,\ncut lots, sales"],
          ["Testers, haulers", "Certificates,\nmanifests, receipts"],
          ["Scrap buyers", "Lot weights\nsigned on receipt"],
          ["Health, space", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when vessels are few, one organization does everything, nobody else will sign, or nobody outside asks.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Cameron County 2025; Texas Comptroller (2024). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Who holds the evidence behind an end-of-life vessel", body });
      },
    },
    // 3 ─ Flow
    {
      file: "ship-recycling-record-hazardous-materials-to-scrap-brownsville.webp",
      heading: "One Vessel, One Record From Arrival to Last Scrap Load",
      placement: 'H2 "One Vessel, One Record From Arrival to Last Scrap Load"',
      alt: "How one shared record follows an end-of-life vessel in six steps: the vessel's identity, flag, sale reference and any hazardous materials inventory and recycling plan are recorded as fingerprints; survey findings are recorded by location and type and signed by the surveyor's organization; each removal of asbestos, PCBs, fuel or oil is recorded with its weight and manifest reference, signed by the hauler and the disposal facility; each space certified Safe for Hot Work is recorded with the certificate's fingerprint before cutting; steel lots are recorded by grade and scale ticket; and each lot sold is signed by the buyer before the vessel record closes; prices and worker records stay off the ledger, and the ledger does not decide whether a space is safe",
      svg: () => {
        let body = "";
        const steps = [
          ["Received", "Flag, inventory,\nrecycling plan"],
          ["Surveyed", "Materials by\nlocation, type"],
          ["Removed", "Weight, manifest,\nreceipt"],
          ["Cleared", "Hot work\ncertificate hash"],
          ["Cut", "Lots by grade,\nscale tickets"],
          ["Sold", "Buyer receipt,\nrecord closed"],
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
        body += text(110, 548, "References, dates, weights, grades,\nhashes, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Prices, contracts, certificates,\nmanifests, worker names and results", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Hot work certificates posted and kept at least 3 months (29 CFR 1915.14). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One vessel, one shared end-of-life record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "brownsville-ship-recycling-blockchain-rules-2026.webp",
      heading: "Federal, International and Texas Rules That Shape the Design",
      placement: 'H2 "Federal, International and Texas Rules That Shape the Design"',
      alt: "Federal, international and Texas rules that shape a blockchain design for ship recycling records, checked 10 December 2026: OSHA's shipyard standards in 29 CFR part 1915 cover shipbreaking and require Safe for Hot Work certificates kept at least three months, and asbestos exposure records with employee names kept at least 30 years; EPA's PCB rules bar export of PCBs for disposal without an exemption and require manifests with removal dates and weights; the Hong Kong Convention has been in force since 26 June 2025 but the United States is not listed as a Party, and EU-flagged ships use the European List, which has one US facility; Texas metal recycling, privacy and money transmission rows sit last because the record holds no personal data and moves no money; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["29 CFR 1915 (OSHA shipyards)", "Shipbreaking; hot work certificates kept 3+ months; asbestos records 30 years", "Hashes, no names"],
          ["40 CFR 761.97, 761.207 (PCBs)", "No export for disposal without exemption; manifests with dates, kg", "Manifest fields"],
          ["Hong Kong Convention; EU 1257/2013", "In force 26 Jun 2025, US not a listed Party; European List", "Regime per vessel"],
          ["Texas: Occ. Code 1956; TDPSA; ch. 152", "Metal recyclers; privacy; money transmission", "Records, no money"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1100, y + 32, fix, { size: 17, w: 390, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR, IMO, Dutch treaty database, European Commission and Texas sources. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal, international and Texas rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-brownsville.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Brownsville blockchain development company: remote, US-wide engineering for shared ship recycling records from hazardous materials inventory to scrap steel sale, for recycling yards, vessel sellers, testers, haulers and scrap buyers",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Brownsville Ship Recycling", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared end-of-life vessel records, built remotely", { size: 22, fill: C.muted });
        ["Inventories", "Manifests", "Hot work", "Scrap lots", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
