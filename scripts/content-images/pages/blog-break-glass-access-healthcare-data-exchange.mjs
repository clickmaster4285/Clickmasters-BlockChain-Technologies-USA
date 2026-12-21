import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/break-glass-access-healthcare-data-exchange
// Images are written to public/images/blogs/break-glass-access-healthcare-data-exchange/.
// Diagrams only: no EHR, HIE or vendor logos. All identifiers fictional.
const K = "Guide · Break-Glass Access in Healthcare";

const grid8 = (body, steps, opts = {}) => {
  steps.forEach(([t, s], i) => {
    const row = Math.floor(i / 4);
    const x = 80 + (i % 4) * 365;
    const y = 220 + row * 230;
    body.push(
      box(x, y, 320, 120, {
        title: `${i + 1} · ${t}`,
        sub: s,
        titleSize: 19,
        subSize: 15,
        accent: (opts.accent ?? []).includes(i),
        stroke: (opts.red ?? []).includes(i) ? C.red : undefined,
      }),
    );
    if (i % 4 < 3) body.push(arrow(x + 324, y + 60, x + 361, y + 60));
  });
  body.push(
    path(
      [
        [1335, 344],
        [1335, 392],
        [240, 392],
        [240, 446],
      ],
      {},
    ),
  );
};

export default {
  slug: "blogs/break-glass-access-healthcare-data-exchange",
  contentDir: "blog-break-glass-access-healthcare-data-exchange-seo",
  images: [
    // 1 ─ Hero
    {
      file: "break-glass-access-healthcare-data-exchange-hero.webp",
      placement: "Hero",
      alt: "Break-glass access in healthcare data exchange: a clinician's emergency request is denied by the normal consent check, then evaluated by an emergency policy that grants only selected data categories for a fixed time, records every access as a FHIR AuditEvent and sends the grant for review",
      svg: () => {
        let body = "";
        body += text(80, 200, "Break-glass access", { size: 52, weight: 700 });
        body += text(80, 264, "in healthcare exchange", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Emergency overrides, consent rules, audit trails",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Scoped, not unlimited",
          "Fixed expiry",
          "FHIR AuditEvent",
          "Reviewed every time",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "An immutable record is not proof the access was justified.",
          { size: 19, fill: C.muted },
        );
        body += box(820, 150, 300, 100, {
          title: "Emergency request",
          sub: "Step-up MFA · reason · attestation",
          titleSize: 21,
          subSize: 15,
        });
        body += box(1220, 150, 300, 100, {
          title: "Normal consent check",
          sub: "Denied · version recorded",
          titleSize: 21,
          subSize: 15,
          stroke: C.red,
        });
        body += arrow(1124, 200, 1216, 200);
        body += box(920, 330, 500, 110, {
          title: "Emergency policy decision",
          sub: "Organization · role · reason · categories · expiry",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += arrow(1370, 254, 1300, 326);
        body += box(820, 530, 300, 100, {
          title: "Scoped grant",
          sub: "Medications, allergies · 4 h",
          titleSize: 21,
          subSize: 15,
        });
        body += box(1220, 530, 300, 100, {
          title: "Audit and review",
          sub: "AuditEvent per read · reviewer",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(1040, 444, 970, 526);
        body += arrow(1124, 580, 1216, 580);
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Lifecycle
    {
      file: "break-glass-request-lifecycle.webp",
      placement:
        'H2 "How a Break-Glass Request Moves Through a Health Information Exchange"',
      alt: "Break-glass request lifecycle in a health information exchange: the clinician requests emergency access, identity and organization are verified with step-up authentication, the normal consent check runs, the clinician records a reason and attestation, the policy engine evaluates the override, a scoped and time-limited grant is issued, every access is recorded as an audit event on both sides, the grant is flagged for review, reviewers decide whether it was justified, and suspected misuse goes to incident management",
      svg: () => {
        const body = [];
        grid8(
          body,
          [
            ["Request", "Clinician marks emergency"],
            ["Verify identity", "Step-up MFA, signed claims"],
            ["Normal check", "Consent denies, version kept"],
            ["Reason", "Code, text, attestation"],
            ["Policy decision", "Role, org, scope, repeats"],
            ["Scoped grant", "Categories, fixed expiry"],
            ["Record every read", "AuditEvent, grant ID"],
            ["Alert and review", "Privacy team, deadline"],
          ],
          { accent: [4], red: [2] },
        );
        body.push(
          rect(80, 640, 1440, 150, {
            r: 16,
            fill: C.bg1,
            stroke: C.red,
            sw: 1.5,
            dash: "8 6",
          }),
        );
        body.push(
          text(110, 680, "STEPS 9 AND 10", {
            size: 14,
            weight: 700,
            fill: C.red,
            ls: 2,
          }),
        );
        body.push(
          text(
            110,
            716,
            "Reviewers decide: justified · justified with concern · not justified",
            { size: 17, fill: C.text },
          ),
        );
        body.push(
          text(
            110,
            748,
            "Not justified opens an incident: investigation, sanctions, breach assessment",
            { size: 15, fill: C.muted },
          ),
        );
        return frame({
          kicker: K,
          title: "The break-glass request lifecycle",
          body: body.join(""),
        });
      },
    },
    // 3 ─ FHIR-oriented architecture
    {
      file: "break-glass-fhir-architecture.webp",
      placement: 'H2 "Implementing Break-Glass With FHIR"',
      alt: "FHIR-oriented break-glass architecture: the requesting member's EHR and identity provider send a signed token with the clinician's identity, role, organization and BTG purpose of use; the responding member's authorization server and policy engine check the Consent resource and the versioned emergency policy, issue a category-scoped grant, and the FHIR server writes an AuditEvent per read; both members' audit stores keep PHI off-chain while a permissioned ledger holds only pseudonymous grant events, review outcomes and Merkle roots",
      svg: () => {
        let body = "";
        const col = (x, label, color) =>
          text(x, 196, label, { size: 14, weight: 700, fill: color, ls: 2 });
        body += col(80, "REQUESTING MEMBER", C.blue);
        body += col(560, "RESPONDING MEMBER", C.amber);
        body += col(1040, "RECORDS", C.green);
        body += box(80, 220, 380, 90, {
          title: "EHR / clinician app",
          sub: "Emergency request, reason, attestation",
          titleSize: 18,
          subSize: 14,
          align: "left",
        });
        body += box(80, 340, 380, 110, {
          title: "Identity provider",
          sub: "Step-up MFA · signed token: identity, role, org, purpose BTG",
          titleSize: 18,
          subSize: 14,
          align: "left",
        });
        body += arrow(270, 314, 270, 336);
        body += arrow(464, 395, 556, 300);
        body += box(560, 220, 380, 150, {
          title: "Authorization server + policy engine",
          sub: "Normal check, then emergency policy · issues scoped, expiring grant",
          titleSize: 18,
          subSize: 14,
          accent: true,
        });
        body += box(560, 400, 180, 80, {
          title: "Consent",
          sub: "Not edited",
          titleSize: 17,
          subSize: 13,
        });
        body += box(760, 400, 180, 80, {
          title: "Policy ep-2026-12",
          sub: "Versioned, shared",
          titleSize: 16,
          subSize: 13,
        });
        body += arrow(650, 396, 650, 374);
        body += arrow(850, 396, 850, 374);
        body += box(560, 510, 380, 90, {
          title: "FHIR server",
          sub: "Filters by granted category · writes AuditEvent",
          titleSize: 18,
          subSize: 14,
        });
        body += path(
          [
            [944, 295],
            [970, 295],
            [970, 540],
            [944, 540],
          ],
          {},
        );
        body += box(1040, 220, 380, 110, {
          title: "Audit stores (both members)",
          sub: "Full AuditEvents, free-text reasons · encrypted, off-chain",
          titleSize: 18,
          subSize: 14,
        });
        body += path(
          [
            [944, 580],
            [1005, 580],
            [1005, 275],
            [1036, 275],
          ],
          {},
        );
        body += box(1040, 380, 380, 130, {
          title: "Permissioned ledger",
          sub: "Pseudonymous grant event · review outcome · Merkle roots of audit batches",
          titleSize: 18,
          subSize: 14,
        });
        body += arrow(1230, 334, 1230, 376);
        body += box(1040, 540, 380, 60, {
          title: "Privacy team review queue",
          titleSize: 16,
        });
        body += rect(80, 690, 1440, 110, {
          r: 16,
          fill: C.bg1,
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(110, 728, "THE REQUEST IS NOT THE DECISION", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          764,
          "A BTG label asks · the policy engine decides · AuditEvent records · the ledger proves records were not changed",
          { size: 17, fill: C.text },
        );
        body += text(
          110,
          790,
          "No names, MRNs, free-text reasons or clinical details on the ledger",
          { size: 15, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "A FHIR-oriented break-glass architecture",
          body,
        });
      },
    },
    // 4 ─ Review workflow
    {
      file: "break-glass-review-workflow.webp",
      placement: 'H3 "The review workflow"',
      alt: "Post-access review workflow: every break-glass grant enters a review queue, a reviewer without a conflict of interest is assigned, the justification is compared with the encounter record and the access pattern, the reviewer decides justified, justified with concern or not justified, not justified opens an incident with investigation, sanctions and breach assessment, and the signed review closes the grant",
      svg: () => {
        const body = [];
        // Top row: sequential steps 1–4.
        [
          ["Queue", "Every grant, by priority"],
          ["Assign", "No conflict of interest"],
          ["Compare", "Encounter record, reads"],
          ["Decide", "One of three outcomes"],
        ].forEach(([t, s], i) => {
          const x = 80 + i * 365;
          body.push(
            box(x, 220, 320, 120, {
              title: `${i + 1} · ${t}`,
              sub: s,
              titleSize: 19,
              subSize: 15,
              accent: i === 3,
            }),
          );
          if (i < 3) body.push(arrow(x + 324, 280, x + 361, 280));
        });
        // Bottom row: three alternative outcomes branch from Decide, then Close.
        body.push(
          path(
            [
              [1335, 344],
              [1335, 392],
              [240, 392],
            ],
            { noHead: true },
          ),
        );
        [240, 605, 970].forEach((cx) => body.push(arrow(cx, 392, cx, 446)));
        [
          ["Justified", "Record the decision", undefined],
          ["Justified, with concern", "Scope or duration noted", undefined],
          ["Not justified", "Open an incident", C.red],
        ].forEach(([t, s, stroke], i) =>
          body.push(
            box(80 + i * 365, 450, 320, 120, {
              title: t,
              sub: s,
              titleSize: 19,
              subSize: 15,
              stroke,
            }),
          ),
        );
        body.push(
          box(1175, 450, 320, 120, {
            title: "5 · Close",
            sub: "Signed, linked, retained",
            titleSize: 19,
            subSize: 15,
          }),
        );
        body.push(
          path(
            [
              [240, 574],
              [240, 606],
              [1335, 606],
            ],
            { noHead: true },
          ),
        );
        body.push(
          path(
            [
              [605, 574],
              [605, 606],
            ],
            { noHead: true },
          ),
        );
        body.push(
          path(
            [
              [970, 574],
              [970, 606],
            ],
            { noHead: true },
          ),
        );
        body.push(arrow(1335, 606, 1335, 574));
        body.push(
          rect(80, 640, 1440, 150, {
            r: 16,
            fill: C.bg1,
            stroke: C.stroke,
            sw: 1.5,
            dash: "8 6",
          }),
        );
        body.push(
          text(110, 680, "MEASURE IT", {
            size: 14,
            weight: 700,
            fill: C.amber,
            ls: 2,
          }),
        );
        body.push(
          text(
            110,
            716,
            "Time from grant to closed review · overdue reviews alert every member",
            { size: 17, fill: C.text },
          ),
        );
        body.push(
          text(
            110,
            748,
            "Cross-member access: the data holder reviews the release, the clinician's organization reviews conduct",
            { size: 15, fill: C.muted },
          ),
        );
        return frame({
          kicker: K,
          title: "Reviewing every emergency access",
          body: body.join(""),
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-break-glass-access-healthcare-data-exchange.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Break-glass access in healthcare data exchange: emergency overrides, consent rules and audit trails",
      svg: () => {
        let body = text(80, 200, "Break-glass access", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "in healthcare exchange", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Emergency overrides, consent rules, audit trails",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Scoped grants", "FHIR AuditEvent", "Review"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
        });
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
