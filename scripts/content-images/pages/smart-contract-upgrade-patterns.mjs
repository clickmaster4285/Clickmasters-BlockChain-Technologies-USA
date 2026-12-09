import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Smart Contract Upgrade Patterns";

export default {
  slug: "smart-contract-upgrade-patterns",
  contentDir: "smart-contract-upgrade-patterns-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-upgrade-patterns-overview.webp",
      placement: "Hero",
      alt: "Smart contract upgrade patterns side by side: immutable contracts replaced by migration; UUPS proxies where the upgrade function lives in the implementation; transparent proxies upgraded through their own ProxyAdmin in OpenZeppelin 5.x; beacon proxies where many instances follow one beacon; and ERC-2535 diamonds for systems past the contract size limit; every proxy locks its implementation, keeps state in ERC-7201 namespaces and is upgraded only through a multisig and a timelock",
      svg: () => {
        let body = "";
        body += text(80, 236, "Change the code,", { size: 50, weight: 700 });
        body += text(80, 296, "keep the trust", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "UUPS, transparent, beacon and diamond\nproxies, or immutable and migrate,\nwith safe storage and governance.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Audited before launch"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["UUPS", "Upgrade function in the\nimplementation"],
          ["Transparent", "Upgrade in the proxy,\nvia its own ProxyAdmin"],
          ["Beacon", "Many proxies follow\none beacon"],
          ["Immutable", "No proxy; a new\nversion means migration"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 640, "Diamonds (ERC-2535) only past the contract size limit", { size: 18, fill: C.muted });
        body += text(720, 676, "OpenZeppelin Contracts 5.x · checked 9 Dec 2026", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Decision
    {
      file: "choosing-a-smart-contract-upgrade-pattern.webp",
      heading: "Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond",
      placement: 'H2 "Choosing a Pattern: Immutable, UUPS, Transparent, Beacon or Diamond"',
      alt: "Decision path for a smart contract upgrade pattern: if the logic never needs to change after launch, stay immutable and plan a migration; if many identical instances must upgrade together, use a beacon proxy; for a single upgradeable contract use UUPS by default, or a transparent proxy when upgrade code should live outside every implementation; use an ERC-2535 diamond only when the contract cannot fit under the 24KB size limit; then decide who can upgrade, the timelock delay and how users are told",
      svg: () => {
        let body = "";
        const qs = [
          ["Must the logic change after launch?", "No", "Immutable + migration plan"],
          ["Many identical instances?", "Yes", "Beacon proxy"],
          ["Past the 24KB size limit?", "Yes", "Diamond (ERC-2535)"],
          ["Upgrade code outside the implementation?", "Yes", "Transparent proxy"],
        ];
        qs.forEach(([q, a, r], i) => {
          const y = 200 + i * 118;
          body += numCircle(110, y + 45, i + 1);
          body += box(160, y, 660, 90, { title: q, titleSize: 22, align: "left" });
          body += arrow(824, y + 45, 940, y + 45);
          body += text(850, y + 34, a, { size: 17, weight: 700, fill: C.amber });
          body += box(950, y, 570, 90, { title: r, titleSize: 22, accent: i === 0 });
        });
        body += rect(160, 680, 1360, 80, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(190, 730, "Otherwise: UUPS. Then decide who upgrades, the delay and how users are told.", { size: 22, weight: 700, fill: C.amber });
        return frame({ kicker: K, title: "Pick the simplest pattern that fits", body });
      },
    },
    // 3 ─ Storage layout
    {
      file: "upgradeable-storage-layout-erc7201.webp",
      heading: "Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It",
      placement: 'H2 "Storage Layout: Why Upgrades Corrupt State and How ERC-7201 Prevents It"',
      alt: "Why upgrades corrupt state: with sequential storage, version 1 keeps feeBps in slot 0 and balances in slot 1; a version 2 that inserts a treasury address above them moves every later variable, so balances are read from the wrong slot; with ERC-7201 each module keeps a struct at a slot derived from its name, version 2 adds its withdrawal cap in a new namespace, and the OpenZeppelin validator rejects an inserted variable before deployment",
      svg: () => {
        let body = "";
        body += rect(80, 200, 690, 500, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 250, "Sequential slots: insert = corrupt", { size: 23, weight: 700, fill: C.red });
        const rows = [
          ["slot 0", "V1: feeBps", "V2: treasury"],
          ["slot 1", "V1: balances", "V2: feeBps"],
          ["slot 2", "—", "V2: balances"],
        ];
        body += text(110, 300, "Slot", { size: 16, fill: C.dim });
        body += text(250, 300, "Version 1", { size: 16, fill: C.dim });
        body += text(500, 300, "Bad version 2", { size: 16, fill: C.dim });
        rows.forEach(([s, a, b], i) => {
          const y = 320 + i * 90;
          body += box(110, y, 120, 70, { title: s, titleSize: 18 });
          body += box(250, y, 220, 70, { title: a, titleSize: 18 });
          body += box(490, y, 250, 70, { title: b, titleSize: 18, accent: i < 2 });
        });
        body += text(110, 650, "Every field after the insert reads the wrong data.", { size: 18, fill: C.muted });
        body += rect(830, 200, 690, 500, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(860, 250, "ERC-7201 namespaces", { size: 23, weight: 700, fill: C.amber });
        body += box(860, 290, 630, 90, { title: "erc7201:example.feevault.main", sub: "feeBps, balances (V1)", titleSize: 19, subSize: 17, align: "left" });
        body += box(860, 400, 630, 90, { title: "erc7201:example.feevault.limits", sub: "withdrawCap (new in V2)", titleSize: 19, subSize: 17, align: "left", accent: true });
        body += text(860, 540, "Slots derived from names: modules\nand versions cannot collide.", { size: 19, fill: C.text, lh: 28 });
        body += text(860, 640, "Validator: inserted field → upgrade rejected", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Append or namespace; never insert", body });
      },
    },
    // 4 ─ Governance
    {
      file: "smart-contract-upgrade-governance-timelock.webp",
      heading: "Upgrade Governance: Multisig, Timelock and an Exit Window",
      placement: 'H2 "Upgrade Governance: Multisig, Timelock and an Exit Window"',
      alt: "Upgrade governance flow: a multisig proposes the upgrade to a TimelockController; the proposal is announced with the verified new implementation, the diff, the storage-layout validation result and the earliest execution time; during the delay users who disagree can withdraw, so the delay is set longer than the exit time rather than to a fixed 48 hours; after the delay the upgrade executes and is monitored; emergencies use a guardian pause, not a fast upgrade; and an executor of address(0) would let anyone execute once the delay has passed",
      svg: () => {
        let body = "";
        const steps = [
          ["Propose", "Multisig submits\nthe upgrade"],
          ["Announce", "Verified source, diff,\nvalidator, ETA"],
          ["Wait", "Delay > time users\nneed to exit"],
          ["Execute", "After the delay;\nthen monitor"],
        ];
        const w = 320, gap = 60;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += numCircle(x + 30, 220, i + 1);
          body += box(x, 250, w, 180, { title: t, sub: s, titleSize: 26, subSize: 19, top: true, accent: i === 2 });
          if (i < 3) body += arrow(x + w + 4, 340, x + w + gap - 4, 340);
        });
        body += rect(80, 490, 670, 250, { r: 12, stroke: C.stroke, fill: C.card });
        body += text(110, 540, "Users can leave", { size: 22, weight: 700 });
        body += text(110, 582, "Withdrawals stay open during the delay,\nso anyone who disagrees exits first.\n48 hours is a choice, not a rule.", { size: 19, fill: C.muted, lh: 28 });
        body += rect(790, 490, 730, 250, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(820, 540, "Two settings to decide, not copy", { size: 22, weight: 700, fill: C.amber });
        body += text(820, 582, "Executor address(0): anyone may execute\nafter the delay.\nEmergencies: a guardian pauses; the fix\nstill goes through the timelock.", { size: 19, fill: C.text, lh: 28 });
        return frame({ kicker: K, title: "Slow, visible upgrades users can exit", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-smart-contract-upgrade-patterns.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract upgrade patterns: UUPS, transparent, beacon and diamond proxies, immutable contracts and timelocked upgrades",
      svg: () => {
        let body = text(80, 220, "Smart Contract", { size: 54, weight: 700 });
        body += text(80, 286, "Upgrade Patterns", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "UUPS, transparent, beacon and diamond proxies, or immutable", { size: 22, fill: C.muted });
        ["UUPS", "Transparent", "Beacon", "ERC-7201 storage", "Timelock"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
