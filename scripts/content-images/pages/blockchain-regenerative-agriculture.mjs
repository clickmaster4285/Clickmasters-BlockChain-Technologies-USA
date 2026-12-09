import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain for Regenerative Agriculture";

export default {
  slug: "blockchain-regenerative-agriculture",
  contentDir: "blockchain-regenerative-agriculture-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-for-regenerative-agriculture-evidence.webp",
      placement: "Hero",
      alt: "Blockchain for regenerative agriculture: a shared evidence record behind regenerative and soil carbon claims, holding scheme credentials signed by the certifier, practice records from the farm, soil sampling plans and lab results, verifier sign-offs, and the registry credits or supply chain insets that rely on them; the ledger proves who recorded what and when, but does not measure carbon",
      svg: () => {
        let body = "";
        body += text(80, 236, "Evidence behind", { size: 50, weight: 700 });
        body += text(80, 296, "regenerative claims", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Practice records, soil carbon MRV and credit\nrecords that farms, buyers and verifiers can all\ncheck. The ledger does not measure carbon.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + farm data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Scheme credential", "Signed by the certifier;\nscope, level, expiry"],
          ["Practice records", "Farm entries checked\nby the program"],
          ["Soil carbon MRV", "Sampling plan, lab\nresults, verifier review"],
          ["Credit or inset", "One use per tonne,\nregistry serials kept"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 2 });
        });
        body += text(720, 640, "Farmers use a normal app; farm data stays off-chain", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules checked 9 Dec 2026 · not legal advice", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Practice verification records
    {
      file: "regenerative-practice-verification-records.webp",
      heading: "Regenerative Practice Verification",
      placement: 'H2 "Regenerative Practice Verification"',
      alt: "Four records behind a regenerative claim and who signs each: the scheme credential, signed by the certifier or program owner, with scheme and version, scope, level, dates and suspension; the practice record, entered by the farm and checked by the program, with practices, fields, dates and evidence by hash; the outcome measurement, signed by the sampler and lab or the model run; and the claim, made by the food company or project developer, linking the product or credit to the records and to a credential that was valid on the sale date; volume checks compare claimed regenerative output with what enrolled acres could produce",
      svg: () => {
        let body = "";
        const rows = [
          ["Scheme credential", "Certifier or program owner", "Scheme + version, scope, level, expiry, suspension"],
          ["Practice record", "Farm, checked by program", "Practice, field, dates, evidence by hash"],
          ["Outcome measurement", "Sampler and lab, or model", "Soil tests, sampling plan, method, model version"],
          ["Claim", "Food company or developer", "Product or credit, supporting records, wording"],
        ];
        body += text(80, 232, "RECORD", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(470, 232, "WHO SIGNS IT", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        body += text(900, 232, "WHAT IT HOLDS", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        rows.forEach(([r, who, what], i) => {
          const y = 255 + i * 100;
          body += rect(80, y, 360, 80, { r: 12, stroke: i === 3 ? C.amber : C.stroke, fill: i === 3 ? "#1f2033" : C.card });
          body += text(104, y + 50, r, { size: 21, weight: 700 });
          body += text(470, y + 50, who, { size: 19, fill: C.text });
          body += text(900, y + 50, what, { size: 18, fill: C.muted });
        });
        body += rect(80, 670, 1440, 100, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 712, "The claim points to a credential that was valid on the date of sale.", { size: 19, weight: 600 });
        body += text(110, 746, "Volume checks compare regenerative output with what the enrolled acres could produce.", { size: 17, fill: C.muted });
        return frame({ kicker: K, title: "Four records behind a regenerative claim", body });
      },
    },
    // 3 ─ MRV evidence trail
    {
      file: "soil-carbon-mrv-evidence-trail.webp",
      heading: "Soil Carbon MRV Evidence Trails",
      placement: 'H2 "Soil Carbon MRV Evidence Trails"',
      alt: "Soil carbon MRV evidence trail for one field and monitoring period in five steps: the sampling plan is hashed and recorded before fieldwork so points cannot be moved; chain of custody records who took each core and when the lab received it; lab results and the measurement technique are recorded by hash; practice data, remote sensing inputs and the model version and outputs are recorded by hash; and an accredited verifier accepts or rejects each evidence bundle and signs its report; corrections add a new entry pointing to the one they replace and nothing is deleted",
      svg: () => {
        let body = "";
        const steps = [
          ["Sampling plan", "Hashed before\nfieldwork; points\ncannot move"],
          ["Chain of custody", "Who took each core;\nwhen the lab\nreceived it"],
          ["Lab results", "Report by hash,\nwith the\nmeasurement method"],
          ["Practice + model", "Farm data, remote\nsensing, model\nversion, outputs"],
          ["Verifier review", "VVB accepts or\nrejects; signs\nits report"],
        ];
        const w = 262, gap = 32;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 220, { title: t, sub: s, titleSize: 22, subSize: 17, top: true, accent: i === 0 });
          if (i < 4) body += arrow(x + w + 3, y + 110, x + w + gap - 3, y + 110);
        });
        body += rect(80, 600, 1440, 150, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 650, "Corrections add a new entry that points to the one it replaces; nothing is deleted.", { size: 19, weight: 600 });
        body += text(110, 690, "Field references are salted hashes; names, boundaries and yields stay off-chain.", { size: 18, fill: C.muted });
        body += text(110, 726, "The ledger records the evidence. Sampling, models and the verifier establish the carbon.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "One field, one monitoring period, one evidence trail", body });
      },
    },
    // 4 ─ Credit vs inset
    {
      file: "farm-carbon-credit-or-inset-one-use.webp",
      heading: "Farm Carbon Credits and Insets Without Double Counting",
      placement: 'H2 "Farm Carbon Credits and Insets Without Double Counting"',
      alt: "One verified tonne of soil carbon, one use: either a registry credit, where the crediting program issues a serialized credit after verification and a buyer retires it, with any token needing the registry's written consent, one token per serial, immobilization first and retirement and burn in one step; or an inset, where a food or beverage company counts the reduction inside its own supply chain toward its own targets and no credit is sold; claiming the same tonne both ways is double counting and the record refuses a second use",
      svg: () => {
        let body = "";
        body += box(80, 380, 320, 160, { title: "Verified tonne", sub: "One field,\none monitoring period", titleSize: 24, subSize: 18, accent: true });
        body += arrow(404, 430, 560, 300);
        body += arrow(404, 490, 560, 620);
        body += rect(570, 200, 950, 220, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(600, 248, "Registry credit", { size: 24, weight: 700 });
        body += text(600, 288, "Registry issues a serialized credit after verification; a buyer retires it.", { size: 18, fill: C.muted });
        body += text(600, 324, "Token only with the registry's written consent: one serial, one token,", { size: 18, fill: C.muted });
        body += text(600, 356, "immobilized first, retired and burned in one step.", { size: 18, fill: C.muted });
        body += rect(570, 520, 950, 200, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(600, 568, "Inset", { size: 24, weight: 700 });
        body += text(600, 608, "A food company counts it inside its own supply chain toward its own targets.", { size: 18, fill: C.muted });
        body += text(600, 644, "No credit is sold.", { size: 18, fill: C.muted });
        body += rect(80, 760, 1440, 60, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(110, 798, "The same tonne cannot be both. The record ties each field and period to one use and refuses a second.", { size: 18, weight: 600 });
        return frame({ kicker: K, title: "One tonne, one use", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-regenerative-agriculture.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for regenerative agriculture: practice verification, soil carbon MRV evidence and farm credit records",
      svg: () => {
        let body = text(80, 220, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 286, "Regenerative Agriculture", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Practice verification, soil carbon MRV and credit records", { size: 22, fill: C.muted });
        ["Practice records", "Soil carbon MRV", "Verifier sign-off", "Credits or insets", "2026 US rules"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
