import { C, frame, box, arrow, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/patient-consent-management-blockchain
// Images are written to public/images/blogs/patient-consent-management-blockchain/ (nested dir).
const K = "Guide · Patient Consent Management on Blockchain";

export default {
  slug: "blogs/patient-consent-management-blockchain",
  contentDir: "blog-patient-consent-management-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "patient-consent-management-blockchain-hero.webp",
      placement: "Hero",
      alt: "Patient consent management on blockchain: several healthcare organizations record each patient's consent decision as a coded, versioned entry in one shared registry and check it before releasing data; the ledger holds a pseudonym, scope, purpose, status, expiry, version and a form fingerprint, while signed forms and clinical records stay with each organization",
      svg: () => {
        let body = "";
        body += text(80, 210, "Patient consent", { size: 50, weight: 700 });
        body += text(80, 272, "management on blockchain", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          328,
          "How a shared consent registry works across organizations",
          {
            size: 22,
            fill: C.muted,
            maxWidth: 680,
            lh: 30,
          },
        );
        [
          "Consent record",
          "Revocation",
          "Emergency access",
          "FHIR Consent",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 420 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          640,
          "The ledger records the decision.\nForms and records stay with each member.",
          {
            size: 18,
            lh: 27,
            fill: C.muted,
          },
        );
        const x = 860;
        body += rect(x, 150, 620, 400, {
          r: 20,
          stroke: C.amber,
          sw: 2,
          fill: "#1a1f33",
          filter: "glow",
        });
        body += text(x + 310, 200, "ONE REGISTRY ENTRY", {
          size: 14,
          weight: 700,
          fill: C.amber,
          anchor: "middle",
          ls: 2,
        });
        const rows = [
          ["Pseudonym", "keyed hash, per network"],
          ["Scope", "part2-sud"],
          ["Purposes", "TREAT · HPAYMT"],
          ["Status", "permit"],
          ["Expires", "31 Dec 2027"],
          ["Version", "3"],
          ["Form", "keyed fingerprint"],
        ];
        rows.forEach(([k, v], i) => {
          const y = 250 + i * 40;
          body += text(x + 50, y, k, { size: 18, fill: C.muted });
          body += text(x + 250, y, v, { size: 19, weight: 600 });
        });
        body += box(x, 590, 300, 110, {
          kicker: "ON THE LEDGER",
          title: "Coded consent state",
          titleSize: 18,
          accent: true,
        });
        body += box(x + 320, 590, 300, 110, {
          kicker: "NEVER ON IT",
          title: "Names, forms, records",
          titleSize: 18,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Registry flow
    {
      file: "shared-consent-registry-flow.webp",
      placement: 'H2 "How a Shared Consent Registry Works"',
      alt: "How a shared consent registry works: a patient gives or changes consent at any member, the member's gateway records a new coded entry version on the permissioned ledger, every member node receives it, and each member's gateway checks the current entry before releasing records over FHIR and logs the decision; signed forms and records never go on the ledger",
      svg: () => {
        let body = "";
        const members = [
          ["CLINIC", "Collects consent"],
          ["TREATMENT PROGRAM", "Part 2 records"],
          ["HIE", "Routes queries"],
          ["HEALTH PLAN", "Payer APIs"],
        ];
        members.forEach(([k, t], i) => {
          const x = 80 + i * 370;
          body += box(x, 170, 340, 110, {
            kicker: k,
            title: t,
            titleSize: 19,
            accent: i === 0,
          });
          body += rect(x, 300, 340, 70, {
            r: 14,
            fill: C.card,
            stroke: C.blue,
            sw: 2,
          });
          body += text(x + 170, 343, "Gateway", {
            size: 20,
            weight: 700,
            fill: C.blue,
            anchor: "middle",
          });
          body += arrow(x + 170, 374, x + 170, 444);
        });
        body += rect(80, 450, 1450, 120, {
          r: 18,
          stroke: C.amber,
          sw: 2,
          fill: "#1a1f33",
          filter: "glow",
        });
        body += text(805, 500, "Permissioned ledger · one consent registry", {
          size: 24,
          weight: 700,
          anchor: "middle",
        });
        body += text(
          805,
          540,
          "pseudonym · scope · purposes · status · expiry · version · form fingerprint",
          {
            size: 18,
            fill: C.muted,
            anchor: "middle",
          },
        );
        const steps = [
          ["Collect", "Patient signs or changes consent at any member"],
          ["Record", "Gateway writes a new, signed entry version"],
          ["Replicate", "Every node has it at the next block"],
          ["Check", "Before any release, the gateway reads the entry"],
          ["Audit", "Decision, reason and version are logged"],
        ];
        steps.forEach(([k, t], i) => {
          const x = 80 + i * 292;
          body += numCircle(x + 22, 640, i + 1);
          body += text(x + 56, 648, k, { size: 20, weight: 700 });
          body += text(x, 696, t, {
            size: 16,
            fill: C.muted,
            maxWidth: 262,
            lh: 22,
          });
        });
        body += text(
          80,
          836,
          "Signed forms and clinical records stay in each member's systems and move over FHIR only after the check.",
          {
            size: 16,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "One consent answer for every member",
          body,
        });
      },
    },
    // 3 ─ Revocation timeline
    {
      file: "consent-revocation-timeline.webp",
      placement:
        'H2 "Revocation: What Happens When a Patient Withdraws Consent"',
      alt: "Consent revocation timeline: version 3 permits Part 2 records for treatment and payment; the patient revokes at a different member, which records version 4 as revoked; every gateway withholds on its next read once its cached read is older than the network's maximum read age; records released before the revocation cannot be recalled",
      svg: () => {
        let body = "";
        body += rect(80, 390, 1450, 6, { r: 3, fill: C.muted });
        const pts = [
          [200, "VERSION 3", "Permit · Part 2", "TREAT, HPAYMT", C.green],
          [
            600,
            "PATIENT REVOKES",
            "At a different member",
            "Portal, form or in person",
            C.amber,
          ],
          [
            1000,
            "VERSION 4",
            "Revoked · committed",
            "Patient told date and time",
            C.amber,
          ],
          [
            1380,
            "NEXT READ",
            "Every gateway withholds",
            "Within the max read age",
            C.blue,
          ],
        ];
        pts.forEach(([x, k, t, s, col]) => {
          body += rect(x - 10, 383, 20, 20, { r: 10, fill: col });
          body += rect(x - 150, 200, 300, 150, {
            r: 14,
            fill: C.card,
            stroke: col,
            sw: 2,
          });
          body += text(x, 240, k, {
            size: 14,
            weight: 700,
            fill: col,
            anchor: "middle",
            ls: 2,
          });
          body += text(x, 284, t, { size: 20, weight: 700, anchor: "middle" });
          body += text(x, 320, s, {
            size: 16,
            fill: C.muted,
            anchor: "middle",
          });
        });
        body += box(80, 470, 700, 260, {
          kicker: "THE LEDGER MAKES BETTER",
          title:
            "Revocation at any member reaches all of them. Version 3 stays visible to auditors, with who recorded it and when.",
          titleSize: 21,
          accent: true,
        });
        body += box(830, 470, 700, 260, {
          kicker: "IT CANNOT",
          title:
            "Recall records released before the revocation, beat a gateway's cache, or reach a release path that skips the check.",
          titleSize: 21,
        });
        body += text(
          80,
          836,
          "Set a maximum read age in the rulebook, and route every release path through the gateway.",
          {
            size: 16,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "What a revocation changes, and what it cannot",
          body,
        });
      },
    },
    // 4 ─ Gateway decision
    {
      file: "consent-gateway-release-decision.webp",
      placement: 'H2 "The Gateway\'s Release Decision, in Code"',
      alt: "The gateway's release decision in order: a documented emergency in an allowed scope releases and is flagged for review; otherwise withhold if the ledger cannot be read or the read is stale; with no entry, the network's opt-in or opt-out rule decides; then withhold on scope mismatch, expiry, deny or revoked, or an unlisted purpose; release only on a current permit for the requested purpose",
      svg: () => {
        let body = "";
        const checks = [
          [
            "Documented emergency in an allowed scope?",
            "Release · flag for review",
            C.amber,
          ],
          ["Ledger unreadable, or read too old?", "Withhold", C.red],
          [
            "No entry for this patient and scope?",
            "Opt-in: withhold · opt-out: release",
            C.blue,
          ],
          ["Scope differs, or consent expired?", "Withhold", C.red],
          ["Status deny or revoked?", "Withhold", C.red],
          ["Purpose not listed in the permit?", "Withhold", C.red],
        ];
        checks.forEach(([q, a, col], i) => {
          const y = 160 + i * 98;
          body += numCircle(112, y + 38, i + 1);
          body += rect(160, y, 880, 78, { r: 14, fill: C.card });
          body += text(190, y + 48, q, { size: 21, weight: 600 });
          body += arrow(1046, y + 39, 1096, y + 39, {
            label: "yes",
            lx: 0,
            ly: -14,
          });
          body += rect(1100, y, 430, 78, {
            r: 14,
            fill: C.card,
            stroke: col,
            sw: 2,
          });
          body += text(1130, y + 48, a, { size: 19, weight: 700, fill: col });
        });
        body += rect(160, 760, 1370, 56, {
          r: 14,
          stroke: C.green,
          sw: 2,
          fill: "#1a1f33",
        });
        body += text(
          845,
          796,
          "All checks pass: release, and log the reason and consent version",
          {
            size: 20,
            weight: 700,
            fill: C.green,
            anchor: "middle",
          },
        );
        body += text(
          80,
          850,
          "Checked in this order by decide() in the article; 14 test cases pass.",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "The gateway's release decision",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-patient-consent-management-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Patient consent management on blockchain: how a shared consent registry handles revocation, emergency access and FHIR Consent",
      svg: () => {
        let body = text(80, 200, "Patient consent", { size: 54, weight: 700 });
        body += text(80, 266, "management on blockchain", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "How a shared consent registry works across organizations",
          { size: 22, fill: C.muted },
        );
        ["Revocation", "Emergency access", "Conflicts", "FHIR Consent"].forEach(
          (l, i) => {
            body += pill(80 + i * 250, 390, l, { size: 15, w: 230 });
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
