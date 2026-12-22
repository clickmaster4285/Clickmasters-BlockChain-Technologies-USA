import { C, frame, box, text, pill, arrow, path, rect } from "../lib.mjs";

// Blog post: /blogs/defi-protocol-upgrades
// Images are written to public/images/blogs/defi-protocol-upgrades/.
// Diagrams only: no protocol logos. The timeline is the article's fictional
// "Harbor Lend" scenario.
const K = "Guide · DeFi Protocol Upgrades";

export default {
  slug: "blogs/defi-protocol-upgrades",
  contentDir: "blog-defi-protocol-upgrades-seo",
  images: [
    // 1 ─ Hero
    {
      file: "defi-protocol-upgrades-hero.webp",
      placement: "Hero",
      alt: "DeFi protocol upgrades: a proxy keeps the address and stored state while governance points it at a new implementation after validation, fork simulation and a timelock; integrators, indexers and oracles around the protocol are part of the upgrade's blast radius",
      svg: () => {
        let body = "";
        body += text(80, 200, "DeFi protocol", { size: 52, weight: 700 });
        body += text(80, 264, "upgrades", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Upgrade, migrate or fork, and ship it safely", {
          size: 23,
          fill: C.muted,
        });
        [
          "Storage validation",
          "Fork simulation",
          "Timelock + re-simulate",
          "Pause, then fix forward",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "Rolling back the code is not rolling back the outcome.",
          { size: 19, fill: C.muted },
        );
        body += box(900, 150, 560, 110, {
          title: "Governance + timelock",
          sub: "Schedules upgradeToAndCall",
          titleSize: 22,
          subSize: 16,
        });
        body += arrow(1180, 264, 1180, 316);
        body += box(900, 320, 560, 120, {
          title: "Proxy",
          sub: "Same address · same storage",
          titleSize: 24,
          subSize: 16,
          accent: true,
        });
        body += box(900, 490, 260, 100, {
          title: "v2.3",
          sub: "Old implementation",
          titleSize: 20,
          subSize: 15,
          stroke: C.stroke,
        });
        body += box(1200, 490, 260, 100, {
          title: "v2.4",
          sub: "New implementation",
          titleSize: 20,
          subSize: 15,
        });
        body += arrow(1030, 444, 1030, 486, { color: C.muted, dash: "6 6" });
        body += arrow(1330, 444, 1330, 486, { color: C.green });
        body += text(1180, 640, "Integrators · indexers · oracles · keepers", {
          size: 17,
          fill: C.muted,
          anchor: "middle",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Upgrade, migrate or fork
    {
      file: "upgrade-migrate-or-fork.webp",
      placement: 'H2 "Upgrade, Migrate or Fork?"',
      alt: "Decision diagram for changing a live DeFi protocol: a parameter change uses a governed setter, a change that fits existing storage and behaviour is an in-place upgrade, a new accounting model or storage design is a migration to new contracts, and building your own protocol from existing code is a fork",
      svg: () => {
        let body = "";
        const qs = [
          [
            "Only parameters change?",
            "Governed setter",
            "No new code; still review and timelock",
            C.green,
          ],
          [
            "Fits existing storage and behaviour?",
            "In-place upgrade",
            "Same address and state; integrators must be checked",
            C.amber,
          ],
          [
            "New accounting model or storage?",
            "Migration",
            "New contracts; users and integrators move",
            C.blue,
          ],
          [
            "Building your own protocol?",
            "Fork",
            "New protocol from existing code; re-audit changes",
            C.red,
          ],
        ];
        qs.forEach(([q, a, s, col], i) => {
          const y = 200 + i * 150;
          body += box(80, y, 560, 110, {
            title: q,
            titleSize: 21,
          });
          body += arrow(644, y + 55, 736, y + 55, { label: "yes", ly: -12 });
          body += rect(740, y, 780, 110, {
            r: 14,
            fill: C.card,
            stroke: col,
            sw: 2,
          });
          body += text(772, y + 48, a, { size: 24, weight: 700, fill: col });
          body += text(772, y + 82, s, { size: 17, fill: C.muted });
          if (i < 3)
            body += arrow(360, y + 114, 360, y + 146, {
              color: C.muted,
              label: "no",
              lx: 24,
              ly: 6,
            });
        });
        return frame({
          kicker: K,
          title: "Upgrade, migrate or fork?",
          body,
        });
      },
    },
    // 3 ─ Blast radius
    {
      file: "defi-upgrade-blast-radius.webp",
      placement: 'H2 "The Blast Radius of a DeFi Upgrade"',
      alt: "Blast radius of a DeFi upgrade: the upgraded pool sits among other protocol modules such as the configurator, oracle adapter and rate models, and outside integrators such as vaults, aggregators, liquidation bots, indexers and front-ends, each of which can break on removed functions, changed return values, new reverts or changed events",
      svg: () => {
        let body = "";
        body += rect(330, 200, 940, 640, {
          r: 24,
          fill: "none",
          stroke: C.stroke,
          sw: 1.5,
          dash: "8 6",
        });
        body += text(800, 236, "OUTSIDE INTEGRATORS", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
          anchor: "middle",
        });
        body += rect(520, 300, 560, 360, {
          r: 20,
          fill: C.bg2,
          stroke: C.stroke,
          sw: 1.5,
        });
        body += text(800, 336, "PROTOCOL MODULES", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
          anchor: "middle",
        });
        body += box(660, 420, 280, 110, {
          title: "Upgraded pool",
          sub: "New implementation",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        [
          [545, 360, "Configurator"],
          [855, 360, "Oracle adapter"],
          [545, 560, "Rate models"],
          [855, 560, "Executor"],
        ].forEach(([x, y, t]) => {
          body += box(x, y, 200, 56, { title: t, titleSize: 16 });
        });
        [
          [360, 290, "Vaults"],
          [360, 470, "Aggregators"],
          [360, 650, "Liquidation bots"],
          [1100, 290, "Indexers"],
          [1100, 470, "Front-ends"],
          [1100, 650, "Accounting"],
        ].forEach(([x, y, t]) => {
          body += box(x, y, 150, 60, { title: t, titleSize: 15 });
        });
        [
          ["Removed or changed functions", C.red],
          ["Return values change meaning", C.red],
          ["New reverts", C.amber],
          ["Changed events", C.amber],
        ].forEach(([l, col], i) => {
          body += pill(80 + i * 360, 790, l, {
            size: 14,
            w: 340,
            color: col,
            fill: "rgba(0,0,0,0)",
          });
        });
        return frame({
          kicker: K,
          title: "The blast radius of one upgrade",
          body,
        });
      },
    },
    // 4 ─ Testing layers
    {
      file: "upgrade-testing-layers.webp",
      placement: 'H2 "Testing an Upgrade Before It Ships"',
      alt: "Eight testing layers for a smart contract upgrade: storage and safety validation, upgrade-path unit tests, mainnet fork tests, state diff review, differential testing, integration tests, testnet rehearsal of the governance path, and re-simulation against current state before execution",
      svg: () => {
        let body = "";
        const layers = [
          ["Storage and safety validation", "Layout vs the deployed version"],
          ["Upgrade-path unit tests", "V1 → state → governed upgrade"],
          ["Mainnet fork tests", "Real balances and positions"],
          ["State diff review", "Every slot the payload touches"],
          ["Differential testing", "Old vs new behaviour"],
          ["Integration tests", "Largest integrators and keepers"],
          ["Testnet rehearsal", "Propose · vote · queue · execute"],
          ["Re-simulate before execution", "State moved during the vote"],
        ];
        layers.forEach(([t, s], i) => {
          const col = i % 2;
          const row = Math.floor(i / 2);
          const x = 80 + col * 730;
          const y = 200 + row * 150;
          body += box(x, y, 690, 120, {
            title: `${i + 1} · ${t}`,
            sub: s,
            titleSize: 22,
            subSize: 16,
            align: "left",
            accent: i === 7,
          });
        });
        return frame({
          kicker: K,
          title: "Eight layers of upgrade testing",
          body,
        });
      },
    },
    // 5 ─ Hypothetical timeline
    {
      file: "hypothetical-upgrade-timeline.webp",
      placement: 'H2 "A Hypothetical Upgrade, From Proposal to Verification"',
      alt: "Hypothetical 17-day upgrade timeline for a fictional lending protocol: specification, code freeze and storage validation, review and audit, a fork-test finding about a changed event, deployment and payload simulation, proposal, a 3-day vote, a 2-day timelock with daily re-simulation, execution with on-chain checks, and a week of heightened monitoring",
      svg: () => {
        let body = "";
        const x0 = 110,
          x1 = 1490,
          y = 470;
        const dx = (d) => x0 + ((x1 - x0) * d) / 24;
        body += path(
          [
            [x0, y],
            [x1, y],
          ],
          { color: C.stroke, noHead: true, sw: 4 },
        );
        // phases as bands
        [
          [0, 3, "Spec", C.blue],
          [3, 11, "Freeze, review, audit", C.blue],
          [11, 12, "Deploy", C.amber],
          [12, 15, "Vote", C.amber],
          [15, 17, "Timelock", C.amber],
          [17, 24, "Watch", C.green],
        ].forEach(([a, b, l, col], i) => {
          body += rect(dx(a), y - 14, dx(b) - dx(a) - 4, 28, {
            r: 6,
            fill: col,
            stroke: col,
            sw: 0,
          });
          body += text((dx(a) + dx(b)) / 2, i % 2 ? y + 62 : y - 36, l, {
            size: 17,
            weight: 700,
            anchor: "middle",
            fill: col,
          });
        });
        [
          [3, "Storage check passes"],
          [8, "Fork test: changed event"],
          [11, "Payload simulated"],
          [17, "Execute + verify"],
        ].forEach(([d, l], i) => {
          const yy = i % 2 ? 640 : 300;
          body += path(
            [
              [dx(d), y + (i % 2 ? 80 : -16)],
              [dx(d), yy + (i % 2 ? -30 : 42)],
            ],
            { color: C.muted, noHead: true, dash: "4 4" },
          );
          body += text(dx(d), yy + (i % 2 ? 0 : 0), `Day ${d}`, {
            size: 15,
            fill: C.amber,
            weight: 700,
            anchor: "middle",
          });
          body += text(dx(d), yy + 26, l, {
            size: 17,
            anchor: "middle",
          });
        });
        body += text(
          80,
          800,
          "Fictional lending protocol · in-place upgrade v2.3 → v2.4 · daily re-simulation during the timelock",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Hypothetical upgrade: proposal to verification",
          body,
        });
      },
    },
    // 6 ─ OG
    {
      file: "og-defi-protocol-upgrades.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "DeFi protocol upgrades: how to ship a smart contract upgrade, migration or fork safely",
      svg: () => {
        let body = text(80, 200, "DeFi protocol", { size: 54, weight: 700 });
        body += text(80, 266, "upgrades", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "Upgrade, migrate or fork, and ship it safely", {
          size: 22,
          fill: C.muted,
        });
        ["Fork simulation", "Timelocks", "Rollback limits"].forEach((l, i) => {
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
