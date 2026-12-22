import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/blockchain-electronic-health-records
// Images are written to public/images/blogs/blockchain-electronic-health-records/.
// Diagrams only: no vendor or EHR logos. All examples are illustrative.
const K = "Guide · Blockchain for Electronic Health Records";

export default {
  slug: "blogs/blockchain-electronic-health-records",
  contentDir: "blog-blockchain-electronic-health-records-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-electronic-health-records-hero.webp",
      placement: "Hero",
      alt: "Blockchain for electronic health records: clinical documents, device observations and medication lots stay in hospital, device and pharmacy systems, while a permissioned ledger shared by the organizations holds keyed fingerprints and provenance events that any member can verify",
      svg: () => {
        let body = "";
        body += text(80, 200, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 266, "electronic health records", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 324, "Records stay off-chain. Proofs go on-chain.", {
          size: 23,
          fill: C.muted,
        });
        [
          "Clinical documents",
          "Device observations",
          "Medication lots",
          "FHIR Provenance",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The ledger proves integrity and sequence, not clinical truth.",
          { size: 19, fill: C.muted },
        );
        const sys = [
          ["Hospital EHR", "Discharge summary"],
          ["Device platform", "Observations"],
          ["Pharmacy", "Lot on administration"],
        ];
        sys.forEach(([t, s], i) => {
          const y = 130 + i * 150;
          body += box(880, y, 300, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
          });
          body += arrow(1182, y + 55, 1256, 380, {
            color: C.green,
            dash: "7 6",
          });
        });
        body += box(1262, 300, 260, 160, {
          kicker: "PERMISSIONED LEDGER",
          title: "Fingerprints and events",
          titleSize: 20,
          accent: true,
        });
        body += text(1030, 640, "No PHI on the ledger", {
          size: 18,
          fill: C.green,
          anchor: "middle",
          weight: 600,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Architecture
    {
      file: "ehr-verification-architecture.webp",
      placement: "The Reference Architecture: Records Off-Chain, Proofs On-Chain",
      alt: "Reference architecture: EHRs, laboratory, pharmacy and device systems keep the records; an integration gateway computes keyed fingerprints and FHIR Provenance; an off-chain evidence store keeps encrypted copies; a permissioned ledger run by member organizations records fingerprints and events; a verification service lets a receiving organization check a record against the ledger",
      svg: () => {
        let body = "";
        body += rect(80, 190, 300, 560, {
          fill: "rgba(96,165,250,0.06)",
          stroke: C.blue,
          dash: "6 6",
        });
        body += text(100, 222, "SYSTEMS OF RECORD", {
          size: 13,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        ["EHR", "Laboratory system", "Pharmacy system", "Device platform"].forEach(
          (l, i) => {
            body += box(100, 244 + i * 120, 260, 92, { title: l, titleSize: 19 });
          },
        );
        body += box(460, 360, 300, 200, {
          kicker: "INTEGRATION GATEWAY",
          title: "Canonicalize, fingerprint, sign Provenance",
          titleSize: 19,
          top: true,
        });
        body += arrow(382, 460, 456, 460);
        body += box(860, 210, 330, 170, {
          kicker: "PERMISSIONED LEDGER",
          title: "Keyed fingerprints, versions, events",
          sub: "Run by member organizations",
          titleSize: 19,
          subSize: 15,
          accent: true,
          top: true,
        });
        body += box(860, 560, 330, 150, {
          kicker: "OFF-CHAIN EVIDENCE STORE",
          title: "Encrypted copies, retention, deletion",
          titleSize: 18,
          top: true,
        });
        body += path(
          [
            [762, 420],
            [810, 420],
            [810, 300],
            [856, 300],
          ],
          {},
        );
        body += path(
          [
            [762, 500],
            [810, 500],
            [810, 630],
            [856, 630],
          ],
          {},
        );
        body += box(1270, 360, 250, 200, {
          kicker: "RECEIVING ORG",
          title: "Verification service",
          sub: "Match, mismatch or superseded",
          titleSize: 20,
          subSize: 15,
          stroke: C.green,
          top: true,
        });
        body += path(
          [
            [1192, 300],
            [1230, 300],
            [1230, 420],
            [1266, 420],
          ],
          { color: C.green, dash: "7 6" },
        );
        body += text(
          800,
          800,
          "FHIR still moves the data. The ledger only records evidence about it.",
          { size: 19, fill: C.muted, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "Records off-chain, proofs on-chain",
          body,
        });
      },
    },
    // 3 ─ Document verification flow
    {
      file: "clinical-document-verification-flow.webp",
      placement: "Verifying a Clinical Document Across Organizations",
      alt: "Clinical document verification flow: the hospital finalizes a discharge summary, the gateway canonicalizes it, computes a keyed SHA-256 fingerprint and signs a Provenance record, the ledger records the version; the clinic receives the summary over FHIR, recomputes the fingerprint and gets a match, a mismatch or a superseded-version result",
      svg: () => {
        let body = "";
        const steps = [
          ["Hospital", "Finalize summary"],
          ["Gateway", "Canonicalize + SHA-256 (keyed)"],
          ["Gateway", "Sign FHIR Provenance"],
          ["Ledger", "Record key, version, fingerprint"],
        ];
        const W = 300,
          G = 46;
        steps.forEach(([k, t], i) => {
          const x = 80 + i * (W + G);
          body += box(x, 200, W, 120, {
            kicker: k.toUpperCase(),
            title: t,
            titleSize: 19,
            accent: i === 3,
          });
          if (i < 3) body += arrow(x + W + 2, 260, x + W + G - 4, 260);
        });
        body += box(80, 420, 460, 120, {
          kicker: "CLINIC",
          title: "Receive over FHIR, recompute fingerprint",
          titleSize: 19,
        });
        body += path(
          [
            [1272, 322],
            [1272, 380],
            [310, 380],
            [310, 416],
          ],
          { color: C.muted, dash: "6 6" },
        );
        body += text(790, 370, "verification query", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
        });
        body += box(640, 420, 300, 120, {
          kicker: "DECISION",
          title: "Compare with ledger",
          titleSize: 20,
        });
        body += arrow(542, 480, 636, 480);
        const out = [
          ["Match", "Latest version, signer verified", C.green, 590],
          ["Superseded", "A newer amended version exists", C.amber, 700],
          ["Mismatch", "Changed or re-serialized: investigate", C.red, 810],
        ];
        out.forEach(([t, s, col, y]) => {
          body += path(
            [
              [942, 480],
              [1000, 480],
              [1000, y - 40],
              [1046, y - 40],
            ],
            { color: col === C.amber ? C.amberSoft : col },
          );
          body += box(1050, y - 90, 470, 96, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            stroke: col,
          });
        });
        return frame({
          kicker: K,
          title: "Verifying a discharge summary across two organizations",
          titleSize: 38,
          body,
        });
      },
    },
    // 4 ─ Medication lot
    {
      file: "medication-lot-to-patient-record.webp",
      placement:
        "Medication Provenance: Connecting DSCSA Data to the Patient Record",
      alt: "Medication provenance: manufacturer, distributor and hospital record DSCSA provenance events for a product identifier on the ledger; at the bedside the lot is recorded on the administration record; during a recall the hospital confirms received packages on the ledger and searches its own records by lot, so patient data stays inside the hospital",
      svg: () => {
        let body = "";
        const parties = ["Manufacturer", "Distributor", "Hospital receiving"];
        parties.forEach((p, i) => {
          const x = 80 + i * 300;
          body += box(x, 200, 260, 96, {
            title: p,
            sub: "Provenance event",
            titleSize: 19,
            subSize: 15,
          });
          body += arrow(x + 130, 298, x + 130, 376, { color: C.green });
        });
        body += box(80, 380, 860, 110, {
          kicker: "PERMISSIONED LEDGER · SUPPLY CHANNEL",
          title: "Events per product identifier (NDC + serial, lot, expiry)",
          titleSize: 20,
          accent: true,
        });
        body += rect(1020, 190, 500, 560, {
          fill: "rgba(52,211,153,0.06)",
          stroke: C.green,
          dash: "6 6",
        });
        body += text(1040, 222, "INSIDE THE HOSPITAL", {
          size: 13,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += box(1050, 250, 440, 110, {
          title: "Bedside scan",
          sub: "Lot recorded on the administration record",
          titleSize: 19,
          subSize: 15,
        });
        body += arrow(1270, 362, 1270, 410);
        body += box(1050, 414, 440, 110, {
          title: "Recall for lot X",
          sub: "Search own records by lot",
          titleSize: 19,
          subSize: 15,
          stroke: C.red,
        });
        body += arrow(1270, 526, 1270, 574);
        body += box(1050, 578, 440, 120, {
          title: "Affected patients identified",
          sub: "Patient data never leaves the hospital",
          titleSize: 19,
          subSize: 15,
          stroke: C.green,
        });
        body += path(
          [
            [1046, 469],
            [980, 469],
            [980, 440],
            [944, 440],
          ],
          { color: C.muted, dash: "6 6" },
        );
        body += text(510, 560, "Which packages from lot X did we receive?", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({
          kicker: K,
          title: "Linking medication lots to patient records",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-electronic-health-records.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain for electronic health records: verifying patient, device and medication data across systems",
      svg: () => {
        let body = text(80, 200, "Blockchain for", { size: 54, weight: 700 });
        body += text(80, 266, "electronic health records", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Verifying patient, device and medication data", {
          size: 22,
          fill: C.muted,
        });
        ["Off-chain records", "FHIR Provenance", "Device and lot data"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Guide",
          body,
        });
      },
    },
  ],
};
