import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Shreveport, Louisiana";

export default {
  slug: "blockchain-development-company-shreveport",
  contentDir: "blockchain-development-company-shreveport-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-shreveport-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Shreveport-Bossier organizations, delivered remotely by a US engineering firm with no local office, no clearances and no defense work: shared, tamper-evident records for natural gas measurement, allocation and royalty statements, healthcare credential and consent records, and equipment and freight custody; owner, patient and personal data stay in your own systems and the ledger holds only approved fields, hashes and signatures",
      svg: () => {
        let body = "";
        body += text(80, 226, "Shared records for", { size: 46, weight: 700 });
        body += text(80, 282, "Shreveport-Bossier", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Numbers that operators, purchasers,\nproviders and carriers must agree on,\nwith personal data kept in your systems.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Natural gas", "Volumes, allocation, royalties"],
          ["Healthcare", "Credentials and consent events"],
          ["Builds + freight", "Equipment and load custody"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Approved fields,\nhashes and\nsignatures only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Never on the ledger", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Patient data, owner names and tax IDs, contract prices", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal, tax or medical advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "shreveport-bossier-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Shreveport-Bossier Economy",
      placement: 'H2 "Where Blockchain Fits in the Shreveport-Bossier Economy"',
      alt: "Shreveport-Bossier economy and where a shared ledger fits, from public data checked 10 December 2026: the Shreveport-Bossier City metro had 171.5 thousand nonfarm jobs in October 2026 (BLS, preliminary), with 34.4 thousand in trade, transportation and utilities and 34.1 thousand in education and health services; the Haynesville region, which spans Louisiana and Texas, averaged 14.9 billion cubic feet of gas per day in 2025 (EIA); Louisiana Economic Development reports 18 billion dollars of planned Amazon data center investment across three campuses in Caddo and Bossier parishes; fits are gas royalty records, healthcare credentials and consent, equipment hand-offs on large builds and freight custody; an owner portal or a database is better when one company issues the record",
      svg: () => {
        let body = "";
        const stats = [
          ["171.5k", "nonfarm jobs, metro,\nOct 2026 (BLS, p)"],
          ["34.4k / 34.1k", "trade + transport and\neducation + health"],
          ["14.9 Bcf/d", "Haynesville region gas,\n2025 average (EIA)"],
          ["$18B", "planned data centers,\nCaddo + Bossier (LED)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: i === 1 ? 34 : 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Natural gas", "Volumes, allocation\nand royalty inputs"],
          ["Healthcare", "Credentials and\nconsent events"],
          ["Large builds", "Equipment and\ncommissioning sign-offs"],
          ["Freight", "Load custody\nbetween carriers"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one company issues the record, the others will not join, or the data cannot leave one system.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance; EIA (13 Mar 2026); Louisiana Economic Development (18 Aug 2026). Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Gas, care and freight: who must agree on the numbers", body });
      },
    },
    // 3 ─ Royalty flow
    {
      file: "natural-gas-royalty-record-ledger.webp",
      heading: "Natural Gas Allocation and Royalty Records",
      placement: 'H2 "Natural Gas Allocation and Royalty Records"',
      alt: "How a shared natural gas royalty record works in five steps: the meter owner records the meter, period, volume and a hash of the measurement statement; the operator records allocation factors and the method version; the sale price and each deduction are recorded with a reference to the contract or lease clause; each owner statement is fingerprinted and linked to those inputs while payment still goes through the bank; and when an owner asks about a payment, the owner view shows how the figure was built and the dates of any written notice and response are recorded, reflecting the Louisiana Mineral Code notice rule in R.S. 31:137 and 31:138",
      svg: () => {
        let body = "";
        const steps = [
          ["Measure", "Meter, period,\nvolume, hash"],
          ["Allocate", "Factors and\nmethod version"],
          ["Price + deduct", "Each linked to a\ncontract clause"],
          ["State + pay", "Statement hash;\nbank still pays"],
          ["Question", "Owner view; notice\nand reply dates"],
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
        body += text(110, 548, "Inputs, factors and statement figures\nas hashes, signatures and timestamps", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays with you", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Owner names, addresses and tax IDs,\nlease decisions, payment approval", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Notice rule: La. R.S. 31:137 and 31:138. Your counsel confirms how it applies. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One royalty record from meter to statement", body });
      },
    },
    // 4 ─ Louisiana rules
    {
      file: "louisiana-blockchain-rules-2026.webp",
      heading: "Louisiana Rules That Shape the Design",
      placement: 'H2 "Louisiana Rules That Shape the Design"',
      alt: "Louisiana rules that shape a blockchain design, checked 10 December 2026: under the Virtual Currency Businesses Act, a license from the Office of Financial Institutions has been required since 1 July 2023, so custody of funds and keys decides licensing; Act 923 of 2026, effective 1 August 2026, repealed the 1 July 2027 sunset; the Louisiana Data Privacy Act takes effect 1 January 2027 with rights to correct and delete, so personal data stays off-chain; the Mineral Code requires written royalty notice and gives the lessee thirty days to respond; token offers are analysed under state and federal securities law; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Virtual Currency Businesses Act", "OFI license required since 1 Jul 2023", "Custody of funds and keys decides"],
          ["Act 923 of 2026 (SB 163)", "Effective 1 Aug 2026; 2027 sunset repealed", "Plan for state licensing"],
          ["Louisiana Data Privacy Act", "SB 386; effective 1 Jan 2027", "Personal data off-chain"],
          ["Mineral Code royalty notice", "R.S. 31:137-141; 30 days to respond", "Ledger timestamps; rights unchanged"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1030, y + 32, fix, { size: 17, w: 460, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the Office of Financial Institutions and other listed sources. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Louisiana rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-shreveport.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Shreveport blockchain development company: remote, US-wide engineering for gas royalty records, healthcare credentials and freight custody",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Shreveport-Bossier", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Gas royalty and healthcare records, built remotely", { size: 22, fill: C.muted });
        ["Royalty records", "Credentials", "PHI off-chain", "Louisiana rules", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
