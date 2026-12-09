import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Blockchain Disaster Recovery Planning";

export default {
  slug: "blockchain-disaster-recovery-planning",
  contentDir: "blockchain-disaster-recovery-planning-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-disaster-recovery-planning.webp",
      placement: "Hero",
      alt: "Blockchain disaster recovery planning: a written, tested plan to recover signing keys and signers, pause or replace smart contracts, fail over nodes and RPC providers, respond to chain halts and reorgs, and restore off-chain data, with recovery targets set per component and proved in drills",
      svg: () => {
        let body = "";
        body += text(80, 236, "When something breaks,", { size: 50, weight: 700 });
        body += text(80, 296, "recovery is rehearsed", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "A written, tested plan for keys, contracts,\nnodes, RPC providers, chain halts and the\noff-chain data the chain does not keep.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own keys + backups"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Keys + signers", "Rotate signers,\nrestore shares, no\nsingle person"],
          ["Contracts", "Pause, roles,\nupgrade or migrate"],
          ["Nodes + RPC", "Two independent\npaths, agreement\nchecks"],
          ["Data + drills", "RTO and RPO per\ncomponent, tested\nrestores"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 190 + Math.floor(i / 2) * 210;
          body += box(x, y, 390, 180, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 650, "The chain keeps its history; you keep everything else", { size: 18, fill: C.muted });
        body += text(720, 686, "Sources checked 9 Dec 2026 · no uptime figures", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ RTO / RPO per component
    {
      file: "blockchain-rto-rpo-by-component.webp",
      heading: "Recovery Targets: RTO and RPO for Each Component",
      placement: 'H2 "Recovery Targets: RTO and RPO for Each Component"',
      alt: "Recovery targets set per component using NIST SP 800-34 definitions: on-chain state usually has nothing to restore, only a healthy node to read from; off-chain databases such as orders, accounts and KYC records have a real recovery point set by backups; indexers can be rebuilt from the chain but rebuilding takes time; keys and key shares are either recoverable from backups or lost; nodes and validators resync from peers or snapshots; frontends and APIs redeploy. Targets come from a business impact analysis, inside the maximum tolerable downtime",
      svg: () => {
        let body = "";
        const rows = [
          ["On-chain state", "Nothing to restore: the chain is the record", "Reach a healthy node on the right fork", false],
          ["Off-chain databases", "Real RPO: data since the last backup is lost", "Restore + reconcile with the chain", true],
          ["Indexers", "Rebuildable from the chain", "Re-index time from last checkpoint", false],
          ["Keys + key shares", "Recoverable only if backed up", "Time to reach enough signers", true],
          ["Nodes + validators", "Resync from peers or snapshots", "Resync and safe failover time", false],
          ["Frontend + APIs", "Usually stateless", "Redeploy, DNS, certificates", false],
        ];
        body += text(80, 216, "Component", { size: 17, weight: 700, fill: C.amber, ls: 1 });
        body += text(420, 216, "Recovery point (RPO)", { size: 17, weight: 700, fill: C.amber, ls: 1 });
        body += text(1000, 216, "What drives recovery time (RTO)", { size: 17, weight: 700, fill: C.amber, ls: 1 });
        rows.forEach(([c, rpo, rto, hi], i) => {
          const y = 236 + i * 78;
          body += rect(80, y, 1440, 66, { r: 10, stroke: hi ? C.amber : C.stroke, fill: hi ? "#1f2033" : C.card });
          body += text(104, y + 41, c, { size: 20, weight: 600 });
          body += text(420, y + 41, rpo, { size: 18, fill: C.text });
          body += text(1000, y + 41, rto, { size: 18, fill: C.muted });
        });
        body += text(80, 740, "RTO: how long a component can be down before the impact is unacceptable. RPO: how much data you can lose.", { size: 18, fill: C.muted });
        body += text(80, 774, "Both sit inside the maximum tolerable downtime set from your business impact analysis (NIST SP 800-34).", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Recovery targets belong to components", body });
      },
    },
    // 3 ─ Signer recovery
    {
      file: "multisig-signer-recovery-threshold.webp",
      heading: "Key and Signer Recovery",
      placement: 'H2 "Key and Signer Recovery"',
      alt: "Multisig signer recovery: a 3-of-5 multisig loses one signer's key; the four remaining signers still meet the threshold, approve an owner swap to a new signer on new hardware, and confirm the threshold, while a 3-of-3 setup that loses one signer can no longer move funds; key shares and backups are held by different people, places and accounts, permissions that are no longer used are revoked, and validator keys sign from one machine at a time",
      svg: () => {
        let body = "";
        const signer = (x, y, label, state) => {
          const lost = state === "lost";
          const fresh = state === "new";
          body += rect(x, y, 120, 92, { r: 12, stroke: lost ? C.dim : fresh ? C.amber : C.stroke, fill: fresh ? "#1f2033" : C.card, dash: lost ? "6 5" : undefined });
          body += text(x + 60, y + 40, label, { size: 18, weight: 600, anchor: "middle", fill: lost ? C.dim : C.text });
          body += text(x + 60, y + 70, lost ? "key lost" : fresh ? "new device" : "signs", { size: 15, anchor: "middle", fill: lost ? C.dim : C.muted });
        };
        // Left: 3-of-5 recovers
        body += rect(80, 200, 700, 400, { r: 16, stroke: C.amber, fill: C.bg2 });
        body += text(110, 246, "3-of-5 multisig: recoverable", { size: 24, weight: 700, fill: C.amber });
        ["A", "B", "C", "D", "E"].forEach((l, i) => signer(110 + i * 132, 280, `Signer ${l}`, i === 4 ? "lost" : "ok"));
        body += text(110, 420, "4 signers left ≥ threshold of 3", { size: 19, weight: 600 });
        body += text(110, 454, "They approve swapOwner(E → F) as a multisig", { size: 18, fill: C.muted });
        body += text(110, 484, "transaction, then confirm the threshold.", { size: 18, fill: C.muted });
        signer(110, 500, "Signer F", "new");
        body += text(250, 556, "added on new hardware", { size: 17, fill: C.muted });
        // Right: 3-of-3 stuck
        body += rect(820, 200, 700, 400, { r: 16, stroke: C.stroke, fill: C.bg2 });
        body += text(850, 246, "3-of-3 multisig: stuck", { size: 24, weight: 700 });
        ["A", "B", "C"].forEach((l, i) => signer(850 + i * 132, 280, `Signer ${l}`, i === 2 ? "lost" : "ok"));
        body += text(850, 420, "2 signers left < threshold of 3", { size: 19, weight: 600 });
        body += text(850, 454, "No transaction can pass, including", { size: 18, fill: C.muted });
        body += text(850, 484, "the one that would replace signer C.", { size: 18, fill: C.muted });
        body += text(850, 540, "Leave room to lose a signer.", { size: 19, weight: 600, fill: C.amber });
        body += text(80, 670, "Back up key shares with different people, places and accounts: no single person, laptop or cloud account.", { size: 18, fill: C.muted });
        body += text(80, 704, "Revoke permissions nobody uses. Verify what a transaction does with a second, independent tool.", { size: 18, fill: C.muted });
        body += text(80, 738, "Validator keys sign from one machine at a time: two signers with one key can be slashed.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Signer recovery depends on the threshold you chose", body });
      },
    },
    // 4 ─ Chain halt response
    {
      file: "chain-halt-finality-loss-response.webp",
      heading: "When the Chain Itself Stops: Halts, Finality Loss and Reorgs",
      placement: 'H2 "When the Chain Itself Stops: Halts, Finality Loss and Reorgs"',
      alt: "How a product should respond when the chain halts, loses finality or reorganizes, in five steps: stop trusting new data automatically by holding deposit crediting and price-dependent actions; wait for finality rather than new blocks and raise confirmation requirements; follow the chain's official restart instructions instead of guessing a slot; reconcile balances, orders and indexer data against the chain afterwards; and rehearse network upgrades on test networks. Examples: Ethereum finality loss in May 2023, Arbitrum One outage in December 2023, Solana halt in February 2024 and the Holesky testnet incident in February 2025",
      svg: () => {
        let body = "";
        const steps = [
          ["Stop trusting", "Hold deposit\ncrediting and\nprice-based actions"],
          ["Wait for finality", "Blocks are not\nenough; raise\nconfirmations"],
          ["Follow the restart", "Official slot and\nversion, never\na guess"],
          ["Reconcile", "Balances, orders\nand indexers vs\nthe chain"],
          ["Rehearse", "Test each fork\non test networks\nfirst"],
        ];
        const w = 260, gap = 35;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 300;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 170, { title: t, sub: s, titleSize: 21, subSize: 17, top: true, accent: i === 3 });
          if (i < 4) body += arrow(x + w + 3, y + 85, x + w + gap - 3, y + 85);
        });
        body += rect(80, 580, 1440, 180, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 626, "Dated examples (sources on the page)", { size: 19, weight: 600, fill: C.amber });
        body += text(110, 664, "May 2023: Ethereum mainnet lost finality twice, blocks kept coming.  Dec 2023: Arbitrum One stalled for over an hour.", { size: 17, fill: C.text });
        body += text(110, 698, "Feb 2024: Solana halted about five hours and restarted from an agreed slot.", { size: 17, fill: C.text });
        body += text(110, 732, "Feb 2025: Holesky testnet went about two weeks without finality after an upgrade misconfiguration.", { size: 17, fill: C.text });
        return frame({ kicker: K, title: "When the chain stops, your product follows a script", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-blockchain-disaster-recovery-planning.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain disaster recovery planning: keys, contracts, nodes, RPC failover and tested drills",
      svg: () => {
        let body = text(80, 220, "Blockchain Disaster", { size: 54, weight: 700 });
        body += text(80, 286, "Recovery Planning", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Keys, contracts, nodes and data, with tested drills", { size: 22, fill: C.muted });
        ["Signer recovery", "Pause runbooks", "RPC failover", "RTO + RPO", "Tabletop drills"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
