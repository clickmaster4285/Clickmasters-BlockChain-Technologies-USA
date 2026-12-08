import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Pharmaceutical Blockchain";

export default {
  slug: "blockchain-development-pharmaceutical",
  contentDir: "blockchain-development-pharmaceutical-seo",
  images: [
    // 1 ─ Hero
    {
      file: "pharmaceutical-blockchain-dscsa-hub.webp",
      placement: "Hero",
      alt: "Pharmaceutical blockchain: a shared, permissioned record used by manufacturers and repackagers, wholesale distributors, dispensers and 3PLs on top of GS1 EPCIS exchange, holding fingerprints of transaction data, signed product verification responses, saleable return links, suspect product investigation timelines, batch release fingerprints and cold chain decisions, while EPCIS documents, batch records and case files stay in each company's own systems",
      svg: () => {
        let body = "";
        body += text(80, 236, "One record every trading", { size: 44, weight: 700 });
        body += text(80, 294, "partner can check.", { size: 44, weight: 700, fill: C.amber });
        body += text(80, 350, "For US manufacturers, distributors, dispensers\nand their software: shared DSCSA and GMP\nevidence on top of GS1 EPCIS exchange.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code, keys, accounts"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 320 });
        });
        const b = [
          ["EPCIS fingerprints", "What each partner sent,\nand when"],
          ["Verification log", "Signed requests and\nmanufacturer answers"],
          ["Saleable returns", "Return linked to its\noriginal shipment event"],
          ["Investigations", "Quarantine to FDA\nnotice on one timeline"],
          ["Batch release", "Fingerprints of released\nrecords and certificates"],
          ["Cold chain", "Logger file fingerprint\nand signed disposition"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, { title: t, sub: s, titleSize: 23, subSize: 17, accent: i === 1 });
        });
        body += text(680, 690, "EPCIS documents, batch records and case files stay in your systems.\nDSCSA does not require blockchain; we test EPCIS exchange alone first.", { size: 16, fill: C.dim, lh: 24 });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ DSCSA timeline
    {
      file: "dscsa-dates-2013-2027.webp",
      heading: "DSCSA Dates and Who They Apply To",
      placement: 'H2 "DSCSA Dates and Who They Apply To"',
      alt: "DSCSA dates from 2013 to 2027: enacted on 27 November 2013; manufacturer product identifiers from 27 November 2017; wholesale distributor saleable return verification from 27 November 2019; enhanced drug distribution security with interoperable, electronic, package-level tracing from 27 November 2023; FDA's stabilization period ended 27 November 2024; exemptions ended 27 May 2025 for manufacturers and repackagers, 27 August 2025 for wholesale distributors and 27 November 2025 for dispensers with 26 or more full-time pharmacists and technicians; on 6 August 2026 FDA extended the small dispenser exemption to 27 November 2027",
      svg: () => {
        let body = "";
        const ev = [
          ["27 Nov 2013", "DSCSA enacted", "Ten-year phase-in\nbegins"],
          ["27 Nov 2017", "Product identifiers", "NDC + serial, lot,\nexpiry on packages\n(manufacturers)"],
          ["27 Nov 2019", "Saleable returns", "Distributors verify\nreturns before resale"],
          ["27 Nov 2023", "Enhanced security", "Electronic, interoperable,\npackage-level tracing"],
          ["27 Nov 2024", "Stabilization ends", "FDA's one-year\nperiod closes"],
          ["27 May 2025", "Manufacturers", "Exemption ends for\nmanufacturers and\nrepackagers"],
          ["Aug / Nov 2025", "Distributors, dispensers", "27 Aug: distributors\n27 Nov: dispensers\nwith 26+ staff"],
          ["27 Nov 2027", "Small dispensers", "Extended on 6 Aug 2026\n(25 or fewer full-time\npharmacists and techs)"],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 80 + col * 366;
          const y = 200 + row * 260;
          const hi = i === 3 || i === 7;
          body += rect(x, y, 342, 232, { r: 14, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(x + 24, y + 46, d, { size: 17, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 24, y + 94, t, { size: 23, weight: 700, maxWidth: 300, lh: 28 });
          body += text(x + 24, y + 146, s, { size: 17, fill: C.muted, lh: 24 });
        });
        body += text(80, 760, "DSCSA names records, not technology. FDA recommends GS1 EPCIS. Status as of 8 December 2026.", { size: 17, fill: C.text, weight: 600 });
        return frame({ kicker: K, title: "DSCSA dates and who they apply to", subtitle: "Sources: 21 U.S.C. 360eee-1; FDA exemption notices of 9 Oct 2024 and 6 Aug 2026. Not legal advice.", body });
      },
    },
    // 3 ─ EPCIS vs ledger
    {
      file: "epcis-exchange-vs-shared-ledger.webp",
      heading: "EPCIS Exchange First: What a Ledger Adds and What It Doesn't",
      placement: 'H2 "EPCIS Exchange First: What a Ledger Adds and What It Doesn\'t"',
      alt: "EPCIS exchange compared with a shared ledger: the baseline is GS1 EPCIS documents sent between each pair of trading partners and stored in each partner's repository, which FDA recommends; a ledger can add proof of what each partner sent and when, one audit trail across many repositories and shared rules for who writes which event; it cannot fix wrong serial numbers, missed aggregation or shipments sent without data, and it adds nothing when partners exchange EPCIS data reliably",
      svg: () => {
        let body = "";
        const steps = [
          ["Manufacturer", "Sends EPCIS\nshipping events"],
          ["Distributor", "Receives, ships on,\nverifies returns"],
          ["Dispenser", "Receives data with\nevery package"],
        ];
        const w = 420, gap = 90, y = 210;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, y, w, 140, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 1 });
          if (i < steps.length - 1) body += arrow(x + w + 8, y + 70, x + w + gap - 8, y + 70, { sw: 2 });
        });
        body += text(80, 400, "BASELINE: EPCIS documents between each pair, stored in each repository (FDA-recommended)", { size: 16, weight: 700, fill: C.amber, ls: 1 });
        body += rect(80, 440, 700, 240, { r: 14, stroke: C.green, fill: C.card });
        body += text(110, 480, "A LEDGER CAN ADD", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 524, "Proof of what each partner sent, and when\nOne audit trail across many repositories\nSigned verification requests and answers\nShared rules for who writes which event", { size: 18, fill: C.text, lh: 32 });
        body += rect(820, 440, 700, 240, { r: 14, stroke: C.red, fill: C.card });
        body += text(850, 480, "IT CANNOT", { size: 15, weight: 700, fill: C.red, ls: 2 });
        body += text(850, 524, "Fix a wrong serial or missed aggregation\nSend data a partner never sent\nReplace your VRS provider or repository\nAdd value if nobody disputes the data", { size: 18, fill: C.text, lh: 32 });
        return frame({ kicker: K, title: "EPCIS exchange first, then decide on a ledger", subtitle: "DSCSA requires interoperable, electronic, package-level tracing, not blockchain", body });
      },
    },
    // 4 ─ Investigation flow
    {
      file: "suspect-product-investigation-timeline.webp",
      heading: "Suspect and Illegitimate Product Investigations",
      placement: 'H2 "Suspect and Illegitimate Product Investigations"',
      alt: "A suspect product investigation on one shared timeline in four steps: the partner holding the product records identifiers, the reason for suspicion and the quarantine; partners add verification responses, transaction history and findings; the responsible party signs the determination, which starts the 24-hour clock for notifying FDA and immediate trading partners if the product is illegitimate; the notices, product disposition and close-out are recorded against the same case, while case files and filings stay in each company's quality system",
      svg: () => {
        let body = "";
        const steps = [
          ["Flag, quarantine", "Identifiers, reason\nfor suspicion,\nquarantine recorded"],
          ["Investigate", "Verification answers,\nhistory and findings\nfrom each partner"],
          ["Determine", "Signed determination;\nillegitimate starts\nthe 24-hour clock"],
          ["Notify, close", "FDA and partner\nnotices, disposition,\nclose-out"],
        ];
        const w = 320, gap = 46, y = 230;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 14, i + 1, { r: 21 });
          body += box(x, y + 22, w, 190, { title: t, sub: s, titleSize: 24, subSize: 17, accent: i === 2 });
          if (i < steps.length - 1) body += arrow(x + w + 4, y + 117, x + w + gap - 4, y + 117, { sw: 2 });
        });
        body += rect(80, 500, 700, 230, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(110, 540, "ON THE SHARED LEDGER", { size: 15, weight: 700, fill: C.green, ls: 2 });
        body += text(110, 582, "Case status, product identifier fingerprints,\nwho did what and when, determination and\nnotice times, visible to partners on the case.", { size: 18, fill: C.text, lh: 29 });
        body += rect(820, 500, 700, 230, { r: 14, stroke: C.stroke, fill: C.card });
        body += text(850, 540, "STAYS IN YOUR QUALITY SYSTEM", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(850, 582, "Case files, test reports, the FDA filing\nand anything confidential to one company.\nThe ledger holds fingerprints only.", { size: 18, fill: C.text, lh: 29 });
        return frame({ kicker: K, title: "Suspect product investigations on one timeline", subtitle: "Illegitimate product: notify FDA and immediate trading partners within 24 hours (21 U.S.C. 360eee-1)", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-development-pharmaceutical.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Pharmaceutical blockchain development: DSCSA tracing evidence, product verification logs, saleable returns, suspect product investigations and GMP batch release records",
      svg: () => {
        let body = text(80, 220, "Pharmaceutical", { size: 54, weight: 700 });
        body += text(80, 286, "Blockchain", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Shared DSCSA and GMP evidence on top of EPCIS exchange", { size: 22, fill: C.muted });
        ["DSCSA tracing evidence", "Verification logs", "Saleable returns", "Investigations", "Batch release records"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 330, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 310 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
