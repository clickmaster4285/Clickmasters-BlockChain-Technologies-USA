import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Development · Greensboro, North Carolina";

export default {
  slug: "blockchain-development-company-greensboro",
  contentDir: "blockchain-development-company-greensboro-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-development-greensboro-overview.webp",
      placement: "Hero",
      alt: "Blockchain development for Greensboro-area yarn spinners, textile mills, finishers and apparel brands, delivered remotely by a US engineering firm with no local office that is not a testing lab, certification body or customs broker: one shared, tamper-evident record per fiber claim linking the yarn lot's fiber content declaration and recycled content evidence, the supplier's guaranty, the fabric and cut lots built from it and the label and marketing wording; documents, test reports and prices stay in your systems",
      svg: () => {
        let body = "";
        body += text(80, 226, "One record per fiber claim", { size: 40, weight: 700 });
        body += text(80, 282, "from yarn lot to garment label", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 340, "Declarations signed by spinners,\nlot links signed by mills, wording\nsigned by the brand.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Remote, US-wide, no local office"].forEach((l, i) => {
          body += pill(80, 470 + i * 56, l, { size: 15, w: 360 });
        });
        const rows = [
          ["Yarn lot", "Fiber content, recycled evidence"],
          ["Fabric lot", "Yarn lots used, test reports"],
          ["Label and claim", "Exact wording, linked lots"],
        ];
        rows.forEach(([t, s], i) => {
          body += box(760, 150 + i * 120, 400, 96, { title: t, sub: s, titleSize: 22, subSize: 17 });
          body += arrow(1166, 198 + i * 120, 1226, 198 + i * 120);
        });
        body += box(1232, 150, 288, 336, { title: "Ledger", sub: "Hashes, dates,\nlot references and\nsigner roles only", titleSize: 24, subSize: 17, top: true, accent: true });
        body += rect(760, 520, 760, 110, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(790, 562, "Not on the ledger, not decided by it", { size: 21, weight: 700, fill: C.red });
        body += text(790, 598, "Prices, volumes, reports, whether a fiber is recycled", { size: 18, fill: C.text });
        body += text(80, 760, "Facts checked 10 Dec 2026 · not legal advice · not a testing lab, certification body or customs broker", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Economy
    {
      file: "greensboro-economy-blockchain-fit.webp",
      heading: "Where Blockchain Fits in the Greensboro Economy",
      placement: 'H2 "Where Blockchain Fits in the Greensboro Economy"',
      alt: "Greensboro economy and where a shared fiber claim record fits, from public data checked 10 December 2026: BLS counts 378.7 thousand nonfarm jobs in the Greensboro-High Point metro area in October 2026 (preliminary), 83.8 thousand of them in trade, transportation and utilities, the largest supersector; in 2025 Guilford County's textile mills had a location quotient of 7.23 and Rockingham County's fiber, yarn and thread mills a location quotient of 261; fits are yarn spinners, mills and finishers, and apparel brands; aviation, parcel and furniture records stay off this design; a supplier portal is better when suppliers will not sign",
      svg: () => {
        let body = "";
        const stats = [
          ["378.7k", "metro nonfarm jobs,\nOct 2026 (BLS, p)"],
          ["83.8k", "trade, transportation and\nutilities jobs (BLS, p)"],
          ["7.23", "textile mills location\nquotient, Guilford 2025"],
          ["261", "fiber, yarn and thread mills\nLQ, Rockingham 2025"],
        ];
        stats.forEach(([n, s], i) => {
          const x = 80 + i * 366;
          body += rect(x, 190, 340, 170, { r: 12, stroke: C.stroke, fill: C.card });
          body += text(x + 26, 250, n, { size: 40, weight: 700, fill: C.amber });
          body += text(x + 26, 296, s, { size: 17, fill: C.muted, lh: 25 });
        });
        const fits = [
          ["Spinners", "Fiber content and\nrecycled evidence"],
          ["Mills, finishers", "Yarn lots into\nfabric lots"],
          ["Apparel brands", "Label and claim\nwording"],
          ["Aviation, parcels", "Not this design:\nsee other pages"],
        ];
        fits.forEach(([t, s], i) => {
          const x = 80 + i * 366;
          body += box(x, 410, 340, 140, { title: t, sub: s, titleSize: 23, subSize: 18, top: true, accent: i === 0 });
        });
        body += rect(80, 600, 1438, 100, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 642, "Not worth it", { size: 21, weight: 700, fill: C.red });
        body += text(110, 676, "when one company owns every step, suppliers will not sign, or there is no content claim to defend.", { size: 19, fill: C.text });
        body += text(80, 770, "Sources: BLS Economy at a Glance (Oct 2026); BLS QCEW Guilford and Rockingham counties 2025. Checked 10 Dec 2026.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "A textile economy: who stands behind each claim", body });
      },
    },
    // 3 ─ Fiber claim flow
    {
      file: "fiber-claim-record-yarn-lot-to-label-greensboro.webp",
      heading: "One Fiber Claim, One Record From Yarn Lot to Garment Label",
      placement: 'H2 "One Fiber Claim, One Record From Yarn Lot to Garment Label"',
      alt: "How one shared record follows a textile fiber claim in six steps: the yarn spinner records each lot's fiber content declaration and, for recycled fiber, fingerprints of the feedstock evidence; the supplier's Textile Act guaranty is linked to the lots it covers; the mill or finisher records which yarn lots went into each fabric lot, so a claim the inputs cannot support shows before shipping; the garment maker and brand tie the label text to the lots; the brand records the exact marketing claim; and the chain is exported when a retailer, certifier or regulator asks, with records kept at least three years; prices and reports stay off the ledger, and a ledger does not decide whether a fiber is recycled",
      svg: () => {
        let body = "";
        const steps = [
          ["Yarn lot", "Fiber content and\nrecycled evidence"],
          ["Guaranty", "Linked to the\nlots it covers"],
          ["Fabric lot", "Yarn lots used,\nshares by weight"],
          ["Label", "Text tied to\ncut and fabric lots"],
          ["Claim", "Exact wording,\nlinked chain"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 254, w, 150, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 2 });
          if (i < 4) body += arrow(x + w + 3, 330, x + w + gap - 3, 330);
        });
        body += rect(80, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 506, "On the ledger", { size: 22, weight: 700, fill: C.green });
        body += text(110, 548, "Declaration and report hashes, lot\nreferences, dates, signer roles", { size: 19, fill: C.text, lh: 30 });
        body += rect(840, 460, 680, 230, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(870, 506, "Stays where it is", { size: 22, weight: 700, fill: C.red });
        body += text(870, 548, "Prices, volumes, customers, the\ndocuments and test figures", { size: 19, fill: C.text, lh: 30 });
        body += text(80, 770, "Step 6 exports the chain when a claim is questioned; FTC records kept at least 3 years (16 CFR 303.39). Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One fiber claim, one shared record", body });
      },
    },
    // 4 ─ Rules
    {
      file: "greensboro-textile-claim-blockchain-rules-2026.webp",
      heading: "Federal and North Carolina Rules That Shape the Design",
      placement: 'H2 "Federal and North Carolina Rules That Shape the Design"',
      alt: "Federal and North Carolina rules that shape a blockchain design for textile fiber claim records, checked 10 December 2026: the FTC's Textile Act rules, 16 CFR part 303, require fiber content, maker and country of origin records kept at least three years and allow supplier guaranties; the FTC Green Guides, 16 CFR part 260, cover business-to-business recycled content claims and ask for qualified partial claims; North Carolina's G.S. 75-1.1 makes unfair or deceptive practices unlawful, and good faith is not a defense; North Carolina's Money Transmitters Act covers virtual currency, which a fiber claim record does not use; not legal advice",
      svg: () => {
        let body = "";
        const rows = [
          ["FTC Textile Act rules (16 CFR part 303)", "Fiber, maker, origin records kept 3 years; guaranties", "Lot chain signed by each firm"],
          ["FTC Green Guides (16 CFR part 260)", "B2B claims covered; partial claims qualified by weight", "Exact wording plus evidence"],
          ["North Carolina G.S. 75-1.1", "Unfair or deceptive practices unlawful; good faith no defense", "Evidence before the claim"],
          ["NC Money Transmitters Act; G.S. 75-65", "Virtual currency covered; breach notice to the AG", "No money; names off-chain"],
        ];
        rows.forEach(([who, st, fix], i) => {
          const y = 190 + i * 128;
          body += rect(80, y, 1440, 106, { r: 12, stroke: i === 0 ? C.amber : C.stroke, fill: i === 0 ? "#1f2033" : C.card });
          body += text(110, y + 46, who, { size: 25, weight: 700 });
          body += text(110, y + 84, st, { size: 19, fill: C.muted });
          body += pill(1060, y + 32, fix, { size: 17, w: 430, color: C.green, fill: "rgba(255,255,255,0.04)" });
        });
        body += text(80, 750, "Checked 10 Dec 2026 against the eCFR (current to 8 Dec 2026), NC DOJ, the NC Commissioner of Banks and UNC SOG. Not legal advice.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Federal and North Carolina rules behind the design", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-company-greensboro.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Greensboro blockchain development company: remote, US-wide engineering for shared textile fiber claim records from yarn lot to garment label, for spinners, mills, finishers and apparel brands",
      svg: () => {
        let body = text(80, 220, "Blockchain Development", { size: 54, weight: 700 });
        body += text(80, 286, "for Greensboro Textiles", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared fiber claim records, built remotely", { size: 22, fill: C.muted });
        ["Yarn lot declarations", "Recycled evidence", "Supplier guaranties", "Label wording", "No local office"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
