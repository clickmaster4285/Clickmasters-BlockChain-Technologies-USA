import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Smart Contract Design Patterns";

export default {
  slug: "smart-contract-design-patterns",
  contentDir: "smart-contract-design-patterns-seo",
  images: [
    // 1 ─ Hero
    {
      file: "smart-contract-design-patterns-overview.webp",
      placement: "Hero",
      alt: "Smart contract design patterns for Solidity grouped by the question each answers: who may change the contract (Ownable2Step, roles, a timelocked admin), how it pays out safely (checks-effects-interactions, reentrancy guards, pull payments), how it is fixed or stopped (pause, UUPS, transparent and beacon proxies with ERC-7201 storage), how it reads prices (guarded oracle feeds, never a pool spot price) and how it deploys copies and handles tokens (ERC-1167 clones, ERC-4626 vaults, permit and Permit2); built with OpenZeppelin Contracts 5.x and independently audited before launch",
      svg: () => {
        let body = "";
        body += text(80, 236, "Patterns that", { size: 50, weight: 700 });
        body += text(80, 296, "hold real value", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Access control, safe payouts, upgrades,\noracles and token patterns in Solidity,\nwith the anti-patterns removed.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "Audited before launch"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Who can change it", "Ownable2Step, roles,\ntimelocked admin"],
          ["How it pays out", "Checks-effects-interactions,\nguards, pull payments"],
          ["How it is fixed or stopped", "Pause, UUPS, transparent\nand beacon proxies"],
          ["How it reads prices", "Guarded feeds; never a\npool's spot price"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 23, subSize: 18, accent: i === 1 });
        });
        body += text(720, 640, "Plus clones (ERC-1167), ERC-4626 vaults, permit and Permit2", { size: 18, fill: C.muted });
        body += text(720, 676, "OpenZeppelin Contracts 5.x · checked 9 Dec 2026", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ CEI and pull payments
    {
      file: "checks-effects-interactions-pull-payments.webp",
      heading: "Checks-Effects-Interactions, Reentrancy Guards and Pull Payments",
      placement: 'H2 "Checks-Effects-Interactions, Reentrancy Guards and Pull Payments"',
      alt: "Checks-effects-interactions in a claim function: first check the amount owed and the caller's permissions, then update the contract's own state by zeroing the balance and reducing the total, and only last make the external token transfer; if the recipient's code calls back in, it finds a zero balance; a reentrancy guard blocks a second entry as the backup; with pull payments the contract records what each address is owed and each recipient claims it, so one reverting recipient only blocks itself instead of the whole payout",
      svg: () => {
        let body = "";
        const steps = [
          ["Checks", "Amount owed > 0;\ncaller allowed;\nnot paused"],
          ["Effects", "owed[caller] = 0;\ntotalOwed -= amount"],
          ["Interactions", "safeTransfer to the\ncaller, last of all"],
        ];
        const w = 400, gap = 60;
        steps.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          const y = 250;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 190, { title: t, sub: s, titleSize: 26, subSize: 19, top: true, accent: i === 1 });
          if (i < 2) body += arrow(x + w + 4, y + 95, x + w + gap - 4, y + 95);
        });
        body += text(80, 500, "A call back into claim() now finds a zero balance. ReentrancyGuard blocks a second entry as the backup.", { size: 19, fill: C.muted });
        body += rect(80, 550, 690, 210, { r: 12, stroke: C.stroke, fill: C.card, dash: "6 5" });
        body += text(110, 600, "Push: pay everyone in one loop", { size: 22, weight: 700 });
        body += text(110, 642, "One reverting or gas-heavy recipient\nblocks the whole payout", { size: 19, fill: C.muted, lh: 28 });
        body += rect(830, 550, 690, 210, { r: 12, stroke: C.amber, fill: "#1f2033" });
        body += text(860, 600, "Pull: record, then each claims", { size: 22, weight: 700, fill: C.amber });
        body += text(860, 642, "The loop only writes balances; a failing\nrecipient only blocks itself", { size: 19, fill: C.text, lh: 28 });
        return frame({ kicker: K, title: "Update state first, call out last, let people pull", body });
      },
    },
    // 3 ─ Upgradeability options
    {
      file: "smart-contract-proxy-vs-immutable-options.webp",
      heading: "Upgradeability: Proxies or Immutable Contracts",
      placement: 'H2 "Upgradeability: Proxies or Immutable Contracts"',
      alt: "Upgradeability options for smart contracts: immutable contracts that cannot change and are replaced by migration; UUPS proxies where the upgrade function lives in the implementation; transparent proxies where the upgrade function lives in the proxy and an OpenZeppelin 5.x ProxyAdmin; beacon proxies where many instances read one beacon and upgrade together; and ERC-2535 diamonds for systems past the contract size limit; every proxy locks its implementation with _disableInitializers, keeps state in ERC-7201 namespaced storage, and puts upgrades behind a timelock and multisig",
      svg: () => {
        let body = "";
        const opts = [
          ["Immutable", "No proxy; new\nversion + migration"],
          ["UUPS", "Upgrade function in\nthe implementation"],
          ["Transparent", "Upgrade in the proxy;\nown ProxyAdmin"],
          ["Beacon", "Many proxies, one\nbeacon, one upgrade"],
          ["Diamond", "Many facets; past\nthe size limit"],
        ];
        const w = 262, gap = 32;
        opts.forEach(([t, s], i) => {
          const x = 80 + i * (w + gap);
          body += box(x, 220, w, 190, { title: t, sub: s, titleSize: 24, subSize: 18, top: true, accent: i === 1 });
        });
        body += text(80, 460, "FOR EVERY PROXY", { size: 15, weight: 700, fill: C.amber, ls: 2 });
        const rules = [
          ["Lock the implementation", "_disableInitializers() in the\nconstructor (the Parity lesson)"],
          ["Namespace the storage", "ERC-7201 structs so versions\ncannot overwrite each other"],
          ["Slow down upgrades", "Timelock + multisig, so users\nsee a change before it runs"],
        ];
        rules.forEach(([t, s], i) => {
          const x = 80 + i * 490;
          body += box(x, 485, 460, 170, { title: t, sub: s, titleSize: 22, subSize: 18, align: "left", top: true });
        });
        body += text(80, 720, "Simple tokens and contracts users must trust as fixed: stay immutable.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Choose upgradeability on purpose", body });
      },
    },
    // 4 ─ Oracle guards
    {
      file: "smart-contract-oracle-price-guards.webp",
      heading: "Oracle Patterns: Push Feeds, Staleness Checks and TWAPs",
      placement: 'H2 "Oracle Patterns: Push Feeds, Staleness Checks and TWAPs"',
      alt: "Oracle guards before a contract uses a price: reject a pool's spot reserves as a price source because a flash loan can move them in one transaction, as in the Harvest Finance exploit of October 2020; read a push feed or signed report instead; check the L2 sequencer uptime feed on rollups; reject zero or negative answers; reject answers older than the feed's own heartbeat; and if any check fails, switch to a safe mode that pauses new borrowing but allows repayments",
      svg: () => {
        let body = "";
        body += rect(80, 210, 420, 470, { r: 12, stroke: C.red, fill: C.card, dash: "6 5" });
        body += text(110, 262, "Never", { size: 26, weight: 700, fill: C.red });
        body += text(110, 310, "A pool's spot reserves\nas the price", { size: 22, weight: 600, lh: 30 });
        body += text(110, 400, "A flash loan moves them\nwithin one transaction.\nHarvest Finance,\n26 October 2020.", { size: 19, fill: C.muted, lh: 28 });
        const checks = [
          ["Source", "Push feed or signed report"],
          ["Sequencer", "L2 sequencer feed says up"],
          ["Value", "Answer > 0"],
          ["Freshness", "Age < the feed's heartbeat"],
        ];
        checks.forEach(([t, s], i) => {
          const y = 210 + i * 100;
          body += numCircle(590, y + 40, i + 1);
          body += box(640, y, 540, 80, { title: t, sub: s, titleSize: 20, subSize: 17, align: "left" });
          if (i < 3) body += arrow(910, y + 82, 910, y + 98);
        });
        body += arrow(1184, 250, 1240, 250);
        body += box(1250, 210, 270, 170, { title: "Use the price", sub: "All checks pass", titleSize: 22, subSize: 17, accent: true });
        body += box(1250, 460, 270, 220, { title: "Safe mode", sub: "Any check fails:\npause new borrowing,\nallow repayments", titleSize: 22, subSize: 17 });
        body += arrow(1184, 550, 1240, 550);
        body += text(80, 750, "Heartbeats differ per feed, so set the age limit per feed, not as one default.", { size: 19, fill: C.muted });
        return frame({ kicker: K, title: "Guard every price before you use it", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-smart-contract-design-patterns.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Smart contract design patterns for Solidity: access control, reentrancy, upgrades and oracles",
      svg: () => {
        let body = text(80, 220, "Smart Contract", { size: 54, weight: 700 });
        body += text(80, 286, "Design Patterns", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Access control, reentrancy, upgrades and oracles in Solidity", { size: 22, fill: C.muted });
        ["Access control", "CEI + pull payments", "Proxies", "Oracle guards", "Anti-patterns"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
