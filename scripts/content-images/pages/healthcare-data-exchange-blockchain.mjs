import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Healthcare Data Exchange Blockchain";

export default {
  slug: "healthcare-data-exchange-blockchain",
  contentDir: "healthcare-data-exchange-blockchain-seo",
  images: [
    // 1 ─ Hero
    {
      file: "healthcare-data-exchange-blockchain-hub.webp",
      placement: "Hero",
      alt: "Healthcare data exchange blockchain services: consent registries, record locators and access audit anchoring built beside FHIR, HIE and TEFCA exchange, with keyed pseudonyms and a network rulebook; patient records stay in each organization's systems and no PHI goes on-chain",
      svg: () => {
        let body = "";
        body += text(80, 236, "Share the facts.", { size: 48, weight: 700 });
        body += text(80, 296, "Keep the records home.", {
          size: 48,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          352,
          "Consent, record location and access\nhistory on a shared ledger. Records\nstay in your systems and move over FHIR.",
          { size: 20, fill: C.muted, lh: 29 },
        );
        ["Since 2014", "1,000+ projects", "You own code + keys"].forEach(
          (l, i) => {
            body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
          },
        );
        const b = [
          ["Consent registry", "Status, scope, purpose, version"],
          ["Record locator", "Who holds records, no content"],
          ["Audit anchoring", "Merkle roots of access logs"],
          ["FHIR R4 gateways", "Consent check before release"],
          ["Keyed pseudonyms", "No MRNs, no guessable hashes"],
          ["Network rulebook", "Nodes, costs, member exit"],
        ];
        b.forEach(([t, s], i) => {
          const x = 680 + (i % 2) * 430;
          const y = 170 + Math.floor(i / 2) * 165;
          body += box(x, y, 400, 140, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 0,
          });
        });
        body += text(
          680,
          690,
          "No PHI on-chain, encrypted or hashed. Beside TEFCA, never\ninstead of it. Engineers, not an HIE, QHIN or law firm.",
          { size: 16, fill: C.dim, lh: 24 },
        );
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ What a ledger adds beside exchange
    {
      file: "healthcare-ledger-beside-tefca-fhir.webp",
      heading: "How Blockchain Works Alongside FHIR, HIEs and TEFCA",
      placement: 'H2 "How Blockchain Works Alongside FHIR, HIEs and TEFCA"',
      alt: "Where a shared ledger sits in health data exchange: health systems keep records in their EHRs, payers in claims systems behind FHIR payer APIs, digital health apps in their own stores, and HIEs run locators and QHIN links; they exchange records over TEFCA QHINs, HIEs and FHIR APIs, unchanged; beside that, a permissioned ledger holds only consent states, record locator entries and fingerprints of access logs; PHI, encrypted PHI, plain hashes of identifiers and facility types never go on the ledger",
      svg: () => {
        let body = "";
        const members = [
          ["Health system", "EHR · FHIR server\nrecords stay here"],
          ["HIE", "Locator · QHIN link\nrecords stay at members"],
          ["Payer", "Claims · payer APIs\nrecords stay here"],
          ["Health app", "App data · FHIR API\nrecords stay here"],
        ];
        members.forEach(([m, sub], i) => {
          const x = 80 + i * 250;
          body += box(x, 200, 225, 110, {
            title: m,
            sub,
            titleSize: 21,
            subSize: 15,
          });
        });
        // exchange layer
        body += rect(80, 370, 975, 150, {
          r: 16,
          stroke: C.blue,
          fill: "rgba(96,165,250,0.06)",
        });
        body += text(110, 410, "EXCHANGE — UNCHANGED", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += text(
          110,
          452,
          "TEFCA QHINs · HIEs · FHIR R4 APIs · CMS payer APIs (2027)",
          { size: 22, weight: 600 },
        );
        body += text(
          110,
          490,
          "Records move here, with matching and mapping done by existing standards",
          { size: 17, fill: C.muted },
        );
        members.forEach((m, i) => {
          const x = 80 + i * 250 + 112;
          body += arrow(x, 312, x, 366, { color: C.muted, both: true, sw: 2 });
        });
        // ledger
        body += rect(1110, 200, 410, 320, {
          r: 16,
          stroke: C.amber,
          fill: "#1f2033",
          filter: "glow",
        });
        body += text(1140, 240, "SHARED LEDGER — FACTS ONLY", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ["Consent state", "pseudonym · scope · purpose · version"],
          ["Record locator", "which member holds records"],
          ["Audit roots", "fingerprints of access-log batches"],
        ].forEach(([t, s], i) => {
          const y = 270 + i * 80;
          body += text(1140, y + 26, t, { size: 21, weight: 700 });
          body += text(1140, y + 54, s, { size: 15, fill: C.muted });
        });
        body += arrow(1057, 445, 1106, 445, { both: true, sw: 2 });
        // never
        body += rect(80, 570, 1440, 130, {
          r: 16,
          stroke: C.red,
          fill: "rgba(248,113,113,0.06)",
        });
        body += text(110, 610, "NEVER ON THE LEDGER", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        [
          "PHI",
          "Encrypted PHI",
          "Plain hashes of DOB + MRN",
          "Facility type next to a patient",
          "Consumer health data",
        ].forEach((l, i) => {
          body += pill(110 + i * 282, 638, l, {
            size: 15,
            w: 262,
            color: C.red,
            fill: "rgba(248,113,113,0.08)",
          });
        });
        body += text(
          80,
          750,
          "A ledger does not move, map or match records. It helps only when several organizations need one answer no single member should hold.",
          { size: 16, fill: C.dim },
        );
        return frame({
          kicker: K,
          title: "The ledger sits beside exchange, not in it",
          subtitle:
            "Records move over TEFCA, HIEs and FHIR. The ledger holds consent, location and audit facts.",
          body,
        });
      },
    },
    // 3 ─ Consent check and audit anchoring flow
    {
      file: "healthcare-consent-check-audit-flow.webp",
      heading: "Healthcare Blockchain Solutions We Develop",
      placement: 'H2 "Healthcare Blockchain Solutions We Develop"',
      alt: "How a consent check and audit anchoring work in a healthcare data exchange ledger: a requesting member asks over FHIR or its QHIN; the record holder's gateway derives a keyed pseudonym and reads the current consent entry and version from the ledger; it releases records over FHIR or denies with a logged reason; access events go to the holder's own audit log; every few minutes a Merkle root of the latest batch is anchored on the ledger so any later change to the log is detectable",
      svg: () => {
        let body = "";
        const steps = [
          ["Request", "Member asks over\nFHIR or its QHIN"],
          ["Pseudonym", "Holder derives keyed\nnetwork patient ID"],
          ["Consent check", "Read status, scope,\npurpose, version"],
          ["Release or deny", "FHIR response, or\ndenial with reason"],
          ["Log + anchor", "Access logged; batch\nMerkle root anchored"],
        ];
        const w = 262,
          gap = 32,
          y = 250;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + w / 2, y - 8, i + 1, { r: 22 });
          body += box(x, y + 30, w, 150, {
            title: t,
            sub: s,
            titleSize: 22,
            subSize: 16,
            accent: i === 2,
          });
          if (i < steps.length - 1)
            body += arrow(x + w + 2, y + 105, x + w + gap - 2, y + 105, {
              sw: 2,
            });
        });
        // lanes
        const ly = 500;
        body += rect(80, ly, 1440, 90, {
          r: 14,
          stroke: C.amber,
          fill: "#1f2033",
        });
        body += text(110, ly + 38, "ON-CHAIN", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        body += text(
          110,
          ly + 68,
          "Consent entry (status · version · form fingerprint) — read in step 3",
          { size: 18 },
        );
        body += text(
          900,
          ly + 68,
          "Merkle root + member + time — written in step 5",
          { size: 18 },
        );
        body += rect(80, ly + 110, 1440, 90, {
          r: 14,
          stroke: C.stroke,
          fill: C.card,
        });
        body += text(110, ly + 148, "OFF-CHAIN, IN THE HOLDER'S SYSTEMS", {
          size: 14,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(
          110,
          ly + 178,
          "Records · signed consent form · pseudonym key · full access log with user detail",
          { size: 18, fill: C.muted },
        );
        body += text(
          80,
          760,
          "A revocation recorded by any member applies at every member's next check. Deleting the off-chain record and key leaves on-chain entries that reveal nothing.",
          { size: 16, fill: C.dim },
        );
        return frame({
          kicker: K,
          title: "A consent check and an anchored audit trail",
          subtitle: "What each step reads or writes, and where the data stays",
          body,
        });
      },
    },
    // 3b ─ Reference architecture and request flow
    {
      file: "healthcare-data-exchange-reference-architecture.webp",
      heading: "How a Healthcare Data Exchange Blockchain Works",
      placement: 'H2 "How a Healthcare Data Exchange Blockchain Works"',
      alt: "Healthcare data exchange blockchain reference architecture: hospitals, payers, HIEs and digital health platforms keep records in their own EHR, claims and app systems behind FHIR R4 APIs and QHIN connections; a gateway at each member resolves the network pseudonym, checks consent and the member's own access policy, releases records over FHIR and writes the audit log; a permissioned ledger holds only consent states, record locator references, keyed fingerprints and audit anchors; nine steps run from request, pseudonym resolution, record discovery, consent verification and access authorization to FHIR exchange, audit event recording, anchoring and integrity verification; clinical records never pass through or onto the ledger",
      svg: () => {
        let body = "";
        const orgs = [
          ["Hospital", "EHR · FHIR R4 API"],
          ["Payer", "Claims · FHIR payer APIs"],
          ["HIE", "MPI · locator · QHIN link"],
          ["Digital health", "App · FHIR R4 API"],
        ];
        orgs.forEach(([t, sub], i) => {
          body += box(80 + i * 252, 190, 232, 92, {
            title: t,
            sub,
            titleSize: 20,
            subSize: 14,
          });
          body += arrow(80 + i * 252 + 116, 284, 80 + i * 252 + 116, 318, {
            color: C.muted,
            both: true,
            sw: 2,
          });
        });
        // gateway band (off-chain)
        body += rect(80, 322, 988, 118, {
          r: 14,
          stroke: C.blue,
          fill: "rgba(96,165,250,0.06)",
        });
        body += text(104, 352, "GATEWAY AT EACH MEMBER — OFF-CHAIN", {
          size: 13,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        [
          "Pseudonym service",
          "Consent + policy check",
          "FHIR release or deny",
          "Audit log (AuditEvent)",
        ].forEach((l, i) => {
          body += pill(104 + i * 238, 374, l, {
            size: 14,
            w: 222,
            color: C.blue,
            fill: "rgba(96,165,250,0.08)",
          });
        });
        // exchange band
        body += rect(80, 462, 988, 74, {
          r: 14,
          stroke: C.stroke,
          fill: C.card,
        });
        body += text(104, 494, "RECORDS MOVE HERE ONLY", {
          size: 13,
          weight: 700,
          fill: C.muted,
          ls: 2,
        });
        body += text(
          104,
          520,
          "Member to member over FHIR R4, HIEs and TEFCA QHINs — never through the ledger",
          { size: 16 },
        );
        // ledger
        body += rect(1110, 190, 410, 346, {
          r: 16,
          stroke: C.amber,
          fill: "#1f2033",
          filter: "glow",
        });
        body += text(1136, 226, "PERMISSIONED LEDGER — FACTS ONLY", {
          size: 13,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          ["Consent states", "pseudonym · scope · purpose · version"],
          ["Locator references", "holding member · endpoint reference"],
          ["Keyed fingerprints", "consent forms and documents"],
          ["Audit anchors", "Merkle roots · member · time"],
        ].forEach(([t, sub], i) => {
          const y = 250 + i * 70;
          body += text(1136, y + 22, t, { size: 19, weight: 700 });
          body += text(1136, y + 46, sub, { size: 14, fill: C.muted });
        });
        body += arrow(1070, 372, 1106, 372, { both: true, sw: 2 });
        // steps
        const steps = [
          "Request",
          "Resolve\npseudonym",
          "Locate\nholders",
          "Check\nconsent",
          "Authorize\n(own policy)",
          "Exchange\nover FHIR",
          "Log the\nevent",
          "Anchor\nbatch root",
          "Verify\nintegrity",
        ];
        const onChain = new Set([2, 3, 7, 8]);
        const sw = 150,
          sg = 11;
        steps.forEach((l, i) => {
          const x = 80 + i * (sw + sg);
          const hi = onChain.has(i);
          body += rect(x, 580, sw, 104, {
            r: 12,
            stroke: hi ? C.amber : C.stroke,
            fill: hi ? "#1f2033" : C.card,
          });
          body += numCircle(x + 26, 606, i + 1, { r: 15 });
          body += text(x + 50, 612, l, {
            size: 15,
            weight: 600,
            lh: 20,
            fill: hi ? C.amber : C.text,
          });
        });
        body += text(
          80,
          726,
          "Amber steps read or write the ledger. Clinical records stay in source systems; no PHI, encrypted or hashed, is written on-chain.",
          { size: 16, fill: C.dim },
        );
        return frame({
          kicker: K,
          title: "One request, end to end",
          subtitle: "Who holds what, and which steps touch the ledger",
          body,
        });
      },
    },
    // 4 ─ 2025–2026 changes
    {
      file: "healthcare-data-exchange-changes-2025-2026.webp",
      heading: "What Changed in 2025 and 2026",
      placement: 'H3 "What Changed in 2025 and 2026"',
      alt: "Health data exchange changes in 2025 and 2026: HIPAA Security Rule update proposed on 6 January 2025; TEFCA QHIN rules in 45 CFR Part 172 effective 15 January 2025; CMS Interoperability Framework pledge on 30 July 2025; information blocking enforcement alert on 4 September 2025; Oracle becomes the 11th QHIN on 28 November 2025; CMS prior authorization timeframes from 1 January 2026; 42 CFR Part 2 compliance on 16 February 2026; TEFCA passes 1 billion records in June 2026; HTI-5 final rule in October 2026; Privacy Rule 15-day right of access finalized on 19 November 2026; CMS payer APIs due 1 January 2027",
      svg: () => {
        let body = "";
        const ev = [
          [
            "6 Jan 2025",
            "Security Rule NPRM",
            "Encryption, MFA, asset inventory proposed",
          ],
          [
            "15 Jan 2025",
            "45 CFR Part 172",
            "TEFCA QHIN rules become regulation",
          ],
          [
            "30 Jul 2025",
            "CMS Interop Framework",
            "Record locator, consent, audit criteria",
          ],
          ["4 Sep 2025", "Info blocking alert", "ASTP/ONC and OIG enforcement"],
          ["28 Nov 2025", "11th QHIN", "Oracle Health Information Network"],
          ["1 Jan 2026", "CMS-0057-F", "72-hour and 7-day decisions"],
          ["16 Feb 2026", "42 CFR Part 2", "SUD record rule compliance date"],
          [
            "Jun 2026",
            "TEFCA 1B records",
            "HHS reports over 1 billion exchanged",
          ],
          ["Oct 2026", "HTI-5 final", "14 of 60 criteria removed"],
          [
            "19 Nov 2026",
            "Privacy Rule final",
            "15-day right of access, from Jul 2027",
          ],
        ];
        ev.forEach(([d, t, s], i) => {
          const col = i % 5;
          const row = Math.floor(i / 5);
          const x = 80 + col * 292;
          const y = 200 + row * 250;
          const hi = i === 2 || i === 9;
          body += rect(x, y, 272, 220, {
            r: 14,
            stroke: hi ? C.amber : C.stroke,
            fill: hi ? "#1f2033" : C.card,
          });
          body += text(x + 22, y + 44, d, {
            size: 17,
            weight: 700,
            fill: C.amber,
            ls: 1,
          });
          body += text(x + 22, y + 92, t, {
            size: 21,
            weight: 700,
            maxWidth: 232,
            lh: 27,
          });
          body += text(x + 22, y + 160, s, {
            size: 16,
            fill: C.muted,
            maxWidth: 232,
            lh: 22,
          });
        });
        body += text(
          80,
          728,
          "Next: CMS Provider Access, Payer-to-Payer and Prior Authorization APIs due 1 January 2027. Security Rule final action projected July 2027.",
          { size: 17, fill: C.text, weight: 600 },
        );
        return frame({
          kicker: K,
          title: "What changed in 2025 and 2026",
          subtitle: "Sources: HHS, ASTP/ONC, CMS, Federal Register",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-healthcare-data-exchange-blockchain.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Healthcare data exchange blockchain: consent registries, record locators and audit trails beside FHIR and TEFCA, with no PHI on-chain",
      svg: () => {
        let body = text(80, 220, "Healthcare Data", { size: 54, weight: 700 });
        body += text(80, 286, "Exchange Blockchain", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          342,
          "Consent, record locators and audit trails beside TEFCA",
          { size: 22, fill: C.muted },
        );
        [
          "Consent registry",
          "Record locator",
          "Audit anchoring",
          "FHIR R4",
          "No PHI on-chain",
        ].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, {
            size: 15,
            w: 280,
          });
        });
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain",
          body,
        });
      },
    },
  ],
};
