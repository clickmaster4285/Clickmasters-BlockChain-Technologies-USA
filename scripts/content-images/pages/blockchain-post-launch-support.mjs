import { C, frame, box, text, pill, rect, timeline } from "../lib.mjs";

const K = "Blockchain Maintenance and Support";

export default {
  slug: "blockchain-post-launch-support",
  contentDir: "blockchain-post-launch-support-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-post-launch-support-hub.webp",
      placement: "Hero",
      alt: "Blockchain maintenance and support after launch in four parts: monitoring of contracts, keys and nodes; incident response with a runbook, containment and a report; upgrades and migrations for network, library and tool changes; and new features released through the same gates as launch",
      svg: () => {
        let body = "";
        body += text(80, 236, "After launch,", { size: 50, weight: 700 });
        body += text(80, 296, "the work continues", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Monitoring, incident response, upgrades\nand new features, with the same project\nlead and your keys staying yours.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own the keys"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 260 });
        });
        const b = [
          ["Monitoring", "Contracts, keys, nodes"],
          ["Incident response", "Runbook, contain, report"],
          ["Upgrades + migrations", "Network, libraries, tools"],
          ["New features", "Same gates as launch"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ What we monitor
    {
      file: "smart-contract-monitoring-layers.webp",
      heading: "Smart Contract Monitoring: What We Watch",
      placement: 'H2 "Smart Contract Monitoring: What We Watch"',
      alt: "Smart contract monitoring in five layers: contracts, for unusual transfers, failed transactions and invariant checks; admin and keys, for role changes, ownership transfers, proxy upgrades and multisig activity; dependencies, for oracle prices and bridge status; infrastructure, for node sync, RPC errors and indexer lag; network, for gas prices, hard forks and client releases; every alert goes to a named person",
      svg: () => {
        let body = "";
        const rows = [
          ["Contracts", "Unusual transfers · failed transactions · invariants"],
          ["Admin + keys", "Role changes · ownership · proxy upgrades · multisig"],
          ["Dependencies", "Oracle prices · bridges · external protocols"],
          ["Infrastructure", "Node sync · RPC errors · indexer lag"],
          ["Network", "Gas prices · hard forks · client releases"],
        ];
        rows.forEach(([a, b], i) => {
          const y = 200 + i * 104;
          body += rect(80, y, 1060, 86, { r: 12, stroke: i === 1 ? C.amber : C.stroke });
          body += text(120, y + 54, a, { size: 24, weight: 700, fill: i === 1 ? C.amber : C.text });
          body += text(420, y + 54, b, { size: 19, fill: C.muted });
        });
        body += box(1180, 200, 340, 502, { kicker: "EVERY ALERT", title: "Named person", sub: "A defined next step,\nnot a shared inbox", titleSize: 30, subSize: 19, accent: true });
        return frame({ kicker: K, title: "Five layers to watch after launch", body });
      },
    },
    // 3 ─ Incident response
    {
      file: "blockchain-incident-response-steps.webp",
      heading: "Incident Response: The Plan Before You Need It",
      placement: 'H2 "Incident Response: The Plan Before You Need It"',
      alt: "Six-step blockchain incident response runbook: detect and confirm the alert; triage severity by whether funds are at risk; contain with pause or role controls approved by your signers; communicate to users and partners with drafted messages; fix with independent review of changed contract code; report with a written post-incident timeline and cause",
      svg: () =>
        frame({
          kicker: K,
          title: "Written and rehearsed before launch",
          body:
            timeline(
              [
                { title: "Detect", sub: "Confirm the\nalert is real", accent: true },
                { title: "Triage", sub: "Funds at risk\nnow, later, never?" },
                { title: "Contain", sub: "Pause or revoke;\nyour signers approve" },
                { title: "Communicate", sub: "Users, partners;\ndrafted messages" },
                { title: "Fix", sub: "Independent review\nof changed code" },
                { title: "Report", sub: "Timeline, cause,\nwhat changes" },
              ],
              { y: 330, cardH: 120 },
            ) + text(80, 580, "Containment only works if pause, limits and timelocks were built in at design time.", { size: 18, fill: C.muted }),
        }),
    },
    // 4 ─ Upgrade paths
    {
      file: "blockchain-upgrades-and-migrations.webp",
      heading: "Upgrades and Migrations",
      placement: 'H2 "Upgrades and Migrations"',
      alt: "How blockchain systems change after launch: Pectra on 7 May 2025, Fusaka on 3 December 2025, OpenZeppelin Defender's planned shutdown on 1 July 2026 and a tentative Glamsterdam target of 26 January 2027; upgradeable proxy contracts ship changes behind the same address with multisig approval, timelock and independent review, while immutable contracts need a new deployment and a user migration",
      svg: () => {
        let body = "";
        const ev = [
          ["7 May 2025", "Pectra"],
          ["3 Dec 2025", "Fusaka"],
          ["1 Jul 2026", "Defender shutdown"],
          ["26 Jan 2027", "Glamsterdam (tentative)"],
        ];
        ev.forEach(([d, t], i) => {
          const x = 80 + i * 365;
          body += rect(x, 190, 340, 120, { r: 14, stroke: i === 3 ? C.amber : C.stroke });
          body += text(x + 24, 236, d, { size: 16, weight: 700, fill: C.amber, ls: 1 });
          body += text(x + 24, 280, t, { size: 22, weight: 700 });
        });
        body += box(80, 360, 700, 340, { kicker: "UPGRADEABLE PROXY", title: "Same address, new code", sub: "Multisig approval\nTimelock users can see\nIndependent review of new code", titleSize: 28, subSize: 20, accent: true });
        body += box(820, 360, 700, 340, { kicker: "IMMUTABLE CONTRACT", title: "New contract, migrate", sub: "Migration plan\nUser communication\nTested path for funds", titleSize: 28, subSize: 20 });
        return frame({ kicker: K, title: "The platform keeps moving", subtitle: "Sources: Ethereum Foundation; OpenZeppelin; Bankless", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-post-launch-support.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain maintenance and support: what happens after launch",
      svg: () => {
        let body = text(80, 220, "Blockchain Maintenance", { size: 52, weight: 700 });
        body += text(80, 286, "and Support", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "What happens after launch", { size: 22, fill: C.muted });
        ["Monitoring", "Incidents", "Upgrades", "Migrations", "New features"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 230, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 215 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
