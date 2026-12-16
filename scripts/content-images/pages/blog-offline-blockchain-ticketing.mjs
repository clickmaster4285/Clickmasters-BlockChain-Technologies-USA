import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/offline-blockchain-ticketing
// Images are written to public/images/blogs/offline-blockchain-ticketing/.
// Diagrams only: hypothetical gates and ticket IDs, no stadium photos, no logos.
const K = "Guide · Offline Blockchain Ticketing";

export default {
  slug: "blogs/offline-blockchain-ticketing",
  contentDir: "blog-offline-blockchain-ticketing-seo",
  images: [
    // 1 ─ Hero
    {
      file: "offline-blockchain-ticketing-hero.webp",
      placement: "Hero",
      alt: "Offline blockchain sports ticketing: blockchain holds ticket ownership, a central access-control service prepares admission data, stadium scanners validate locally when the network fails and queue their scans, and the scans are uploaded, checked for duplicates and reconciled after reconnection",
      svg: () => {
        let body = "";
        body += text(80, 200, "Offline blockchain", { size: 52, weight: 700 });
        body += text(80, 264, "sports ticketing", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Keep gates moving without losing control of entry",
          { size: 23, fill: C.muted },
        );
        [
          "Offline validation",
          "Scanner sync",
          "Duplicate detection",
          "Reconciliation",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "Ownership lives on-chain. Admission is decided at the gate.",
          { size: 19, fill: C.muted },
        );
        const nodes = [
          ["Ticket ownership", "On-chain record, transfers"],
          ["Admission service", "Builds gate data, decides online"],
          ["Stadium scanner", "Validates locally, queues scans"],
          ["Reconciliation", "Duplicates, conflicts, attendance"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 2,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Duplicate entry timeline
    {
      file: "offline-duplicate-entry-two-gates.webp",
      placement:
        'H2 "The Duplicate-Entry Problem: When Two Scanners Accept One Ticket"',
      alt: "Hypothetical duplicate entry at two disconnected gates: both scanners sync at 14:05 and show ticket T-4471 as not admitted; the network fails at 14:20; gate 3 accepts the ticket at 14:31:10 and gate 9 accepts a copy at 14:31:40 because neither has seen the other's scan; at 14:48 both reconnect and upload, and the server flags a conflict, but the second entry has already happened",
      svg: () => {
        let body = "";
        const lanes = [
          ["Gate 3 scanner", 250],
          ["Gate 9 scanner", 430],
        ];
        lanes.forEach(([l, y]) => {
          body += text(80, y + 8, l, { size: 20, weight: 700 });
          body += path(
            [
              [300, y],
              [1500, y],
            ],
            { color: C.stroke, noHead: true },
          );
        });
        // Offline band
        body += rect(560, 195, 620, 300, {
          r: 12,
          fill: "rgba(248,113,113,0.07)",
          stroke: C.red,
          sw: 1.5,
        });
        body += text(560, 182, "NETWORK DOWN · BOTH GATES OFFLINE", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        const ev = [
          [330, 250, "14:05 sync", "T-4471: not admitted", C.muted],
          [330, 430, "14:05 sync", "T-4471: not admitted", C.muted],
          [700, 250, "14:31:10 accept", "Cache: not admitted", C.green],
          [960, 430, "14:31:40 accept", "Cache: not admitted", C.green],
          [1220, 250, "14:48 upload", "Scan queued offline", C.amber],
          [1220, 430, "14:48 upload", "Scan queued offline", C.amber],
        ];
        ev.forEach(([x, y, t, s, col]) => {
          body += `<circle cx="${x}" cy="${y}" r="9" fill="${col}"/>`;
          body += text(x - 10, y - 26, t, { size: 17, weight: 700, fill: col });
          body += text(x - 10, y + 36, s, { size: 15, fill: C.muted });
        });
        body += arrow(1235, 470, 1235, 575);
        body += box(80, 580, 1440, 130, {
          title:
            "Server: two accepted scans of a single-entry ticket → conflict flagged",
          sub: "Detection after the fact. The second entry already happened; neither scanner could see the other.",
          titleSize: 22,
          subSize: 17,
          accent: true,
        });
        body += text(
          80,
          780,
          "Hypothetical example. Controls reduce this risk (gate assignment, local server, supervised offline mode); none removes it while gates are disconnected.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Two disconnected gates, one ticket",
          body,
        });
      },
    },
    // 3 ─ Architecture
    {
      file: "offline-ticketing-sync-architecture.webp",
      placement:
        'H2 "Designing a Reliable Scanner Synchronization Architecture"',
      alt: "Offline ticketing architecture in three layers: in the blockchain layer, ticket issuance and ownership records and, after reconciliation, appropriate record updates such as attendance badges; in the central access-control layer, the event ticketing backend, duplicate and conflict detection and central reconciliation; in the local scanner layer, scanner data synchronization, local admission validation, a scan event queue and reconnection with event upload. Scanners never contact the blockchain at the gate",
      svg: () => {
        let body = "";
        const bands = [
          ["BLOCKCHAIN · OWNERSHIP AND TRANSFER RECORDS", 180, C.blue],
          [
            "CENTRAL ACCESS CONTROL · DECISIONS AND RECONCILIATION",
            375,
            C.amber,
          ],
          ["LOCAL SCANNERS · WORK OFFLINE AT THE GATE", 570, C.green],
        ];
        bands.forEach(([l, y, col]) => {
          body += rect(80, y, 1440, 170, {
            r: 14,
            fill: "rgba(255,255,255,0.02)",
            stroke: col,
            sw: 1.5,
          });
          body += text(470, y + 28, l, {
            size: 14,
            weight: 700,
            fill: col,
            ls: 2,
          });
        });
        const W = 300;
        const B = (x, y, t, s, o = {}) =>
          box(x, y, W, 100, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            ...o,
          });
        // Blockchain layer
        body += B(
          120,
          220,
          "Ticket issuance and ownership",
          "Tokens, transfers, rules",
        );
        body += B(
          1180,
          220,
          "Blockchain record updates",
          "Badges, attendance commitment",
        );
        // Central layer
        body += B(
          120,
          415,
          "Event ticketing backend",
          "Sales, refunds, admission data",
        );
        body += B(
          770,
          415,
          "Duplicate / conflict detection",
          "Same ticket, two gates",
        );
        body += B(
          1180,
          415,
          "Central reconciliation",
          "Attendance by agreed rule",
          { accent: true },
        );
        // Local layer
        body += B(
          120,
          610,
          "Scanner data sync",
          "Before doors, when connected",
        );
        body += B(450, 610, "Local admission validation", "Cache, gate, rules");
        body += B(780, 610, "Scan event queue", "Durable, original scan time");
        body += B(
          1180,
          610,
          "Reconnection and upload",
          "Idempotent, with scan IDs",
        );
        // Flows
        body += arrow(270, 324, 270, 411);
        body += arrow(270, 519, 270, 606);
        body += arrow(424, 660, 446, 660);
        body += arrow(754, 660, 776, 660);
        body += arrow(1084, 660, 1176, 660);
        body += path(
          [
            [1330, 606],
            [1330, 560],
            [920, 560],
            [920, 519],
          ],
          {},
        );
        body += arrow(1074, 465, 1176, 465);
        body += arrow(1330, 411, 1330, 324);
        body += text(1345, 372, "after the event", { size: 14, fill: C.muted });
        body += text(
          80,
          800,
          "Scanners never contact the blockchain at the gate. Only reconciled outcomes are written on-chain.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Three layers, one admission path",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-offline-blockchain-ticketing.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Offline blockchain sports ticketing: how to prevent duplicate entry and synchronize stadium scanners",
      svg: () => {
        let body = text(80, 200, "Offline blockchain", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "sports ticketing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Duplicate entry, scanner sync and reconciliation",
          { size: 22, fill: C.muted },
        );
        ["Offline validation", "Scanner sync", "Reconciliation"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
