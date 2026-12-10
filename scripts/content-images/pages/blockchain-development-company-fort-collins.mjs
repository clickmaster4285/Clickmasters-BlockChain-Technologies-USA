import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Fort Collins, Colorado";

export default {
  slug: "blockchain-development-company-fort-collins",
  contentDir: "blockchain-development-company-fort-collins-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-fort-collins-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Fort Collins organizations, delivered remotely by a US engineering firm with no local office: shared, tamper-evident records for university research partners, manufacturers' part and test records, food lots moving between farms and buyers, and energy and environmental data that others must verify; data stays off-chain and only hashes and signatures go on the ledger",
      svg: () => {
        let body = "";
        body += text(80, 226, "Shared records for", { size: 46, weight: 700 });
        body += text(80, 282, "Fort Collins work", { size: 46, weight: 700, fill: C.amber });
        body += text(80, 340, "Research, manufacturing, food and energy\nrecords that several organizations must\ntrust, built remotely, owned by you.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["University research", "Which data a result came from"],
          ["Manufacturing", "Parts, tests and firmware"],
          ["Agriculture and food", "Lots shared between partners"],
          ["Clean energy", "Data a verifier must trust"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(800, 150 + i * 120, 420, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1226, 198 + i * 120, 1290, 198 + i * 120);
        });
        body += box(1296, 150, 224, 456, { title: "Ledger", sub: "Hashes and\nsignatures only;\ndata stays\noff-chain", titleSize: 24, subSize: 17, top: true, accent: true });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy map
    {
      file: "fort-collins-economy-blockchain-fit.webp",
      heading: "The Fort Collins Economy and Where Blockchain Fits",
      placement: 'H2 "The Fort Collins Economy and Where Blockchain Fits"',
      alt: "Fort Collins economy and where a shared ledger fits, from public data checked 10 December 2026: the Fort Collins-Loveland metro area had 187.7 thousand nonfarm jobs in October 2026 (BLS, preliminary), including 46.6 thousand in government and 14.5 thousand in manufacturing; Colorado State University reported 622 million dollars in research spending in fiscal 2025; fits are research data provenance, part and test records, food lot traceability and energy data that a verifier must trust; a database is better when one organization owns all the data",
      svg: () => {
        let body = "";
        const stats = [
          ["187.7k", "nonfarm jobs, Fort Collins-\nLoveland metro, Oct 2026 (BLS, p)"],
          ["46.6k", "government jobs, incl.\npublic universities and schools"],
          ["14.5k", "manufacturing jobs\n(BLS, Oct 2026, p)"],
          ["$622M", "CSU research spending,\nFY2025 ($439.0M federal)"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Research", "Data provenance\nacross partners"],
          ["Manufacturing", "Part, test and\nfirmware records"],
          ["Agriculture + food", "Lots shared by\nseparate companies"],
          ["Clean energy", "Data a verifier\nmust trust"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one organization owns all the data, or no one outside will ever verify it.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance; CSU Institutional Profile 2024–2025. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A university-anchored economy with a manufacturing base", body });
      },
    },
    // 3 ─ Research provenance
    {
      file: "research-data-provenance-ledger.webp",
      heading: "Research Data Provenance for University and Lab Partners",
      placement: 'H2 "Research Data Provenance for University and Lab Partners"',
      alt: "How a research data provenance record works in four steps: a partner registers a dataset, model or instrument file by recording its hash, signature, time and data-use terms on a permissioned ledger; the files stay in the partner's own storage so controlled or personal data is never published; each derived result records the hashes of its inputs; later a reviewer or sponsor rehashes a file and checks it against the ledger, where a match proves it is unchanged",
      svg: () => {
        let body = "";
        const steps = [
          ["Register", "Hash, signature,\ntime, data-use terms"],
          ["Keep data in place", "Files stay in the\npartner's storage"],
          ["Record results", "Derived data lists\nits input hashes"],
          ["Verify later", "Rehash and compare;\nmatch = unchanged"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 0 });
          if (i < 3) body += arrow(x + w + 4, 330, x + w + gap - 4, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Hashes, signatures, timestamps\nand data-use terms", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Never on the ledger", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Research data, personal data,\nexport-controlled information", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Contracting runs through the institution's sponsored programs or procurement office.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Proving which data a result came from", body });
      },
    },
    // 4 ─ Colorado rules
    {
      file: "colorado-blockchain-rules-2026.webp",
      heading: "Colorado Rules That Shape the Design",
      placement: 'H2 "Colorado Rules That Shape the Design"',
      alt: "Colorado rules that shape a blockchain design, checked 10 December 2026: the Colorado Digital Token Act was repealed by SB24-180, effective 7 August 2024, so token offers fall under the Colorado Securities Act and federal law; the Money Transmission Modernization Act, HB25-1201, took effect 6 August 2025, so custody of funds and keys decides licensing; the Colorado Privacy Act, SB21-190, effective 1 July 2023, gives rights to correct and delete, so personal data stays off-chain; the FDA Food Traceability Rule compliance date is 20 July 2028; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["Digital Token Act", "Repealed: SB24-180, effective 7 Aug 2024", "Securities Act + federal law apply"],
          ["Money transmission", "HB25-1201, effective 6 Aug 2025", "Custody of funds and keys decides"],
          ["Colorado Privacy Act", "SB21-190, effective 1 Jul 2023", "Personal data off-chain"],
          ["FDA Food Traceability", "Compliance date 20 Jul 2028", "24-hour sortable spreadsheet"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the Colorado General Assembly and FDA. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Colorado and federal rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-fort-collins.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Fort Collins blockchain development company: remote, US-wide engineering for research, manufacturing and agtech records",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Fort Collins", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Research, manufacturing and agtech records, built remotely", { size: 22, fill: C.muted });
        ["Research provenance", "Part + test records", "Food lots", "Colorado rules", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
