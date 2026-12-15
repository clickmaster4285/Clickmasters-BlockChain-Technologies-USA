import { C, frame, box, text, pill, rect, numCircle } from "../lib.mjs";

// Blog post: /blogs/gamefi-security
// Images are written to public/images/blogs/gamefi-security/.
const K = "Guide · GameFi Security";

const LAYERS = [
  ["Player client and wallet", "Off-chain", "Trusted client scores, phishing, malicious approvals"],
  ["Game server and APIs", "Off-chain", "Replayable reward requests, keys in app config"],
  ["Keys and admin roles", "Bridge", "One party holds a threshold, dormant roles"],
  ["Smart contracts", "On-chain", "Access control, upgrades, logic, randomness"],
  ["Bridges, marketplaces, oracles", "On-chain", "Small validator sets, unchecked inputs"],
];

export default {
  slug: "blogs/gamefi-security",
  contentDir: "blog-gamefi-security-seo",
  images: [
    // 1 ─ Hero
    {
      file: "gamefi-security-hero.webp",
      placement: "Hero",
      alt: "GameFi security covers five layers of a blockchain game: the player client and wallet, the game server and APIs, keys and admin roles, smart contracts, and bridges, marketplaces and oracles; the largest losses came from keys and roles",
      svg: () => {
        let body = "";
        body += text(80, 220, "GameFi security", { size: 56, weight: 700 });
        body += text(80, 290, "Risks, real exploits and", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 342, "how to protect blockchain games", { size: 40, weight: 700, fill: C.amber });
        ["Threat surface", "Incidents", "Mitigations", "Checklist"].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 420 + Math.floor(i / 2) * 56, l, { size: 15, w: 280 });
        });
        body += text(80, 660, "Most large losses came from keys and roles,\nnot from gameplay bugs.", { size: 19, lh: 28, fill: C.muted });
        LAYERS.forEach(([t, zone], i) => {
          const y = 150 + i * 116;
          body += numCircle(900, y + 44, i + 1);
          body += rect(950, y, 550, 92, { r: 14, fill: C.card, stroke: i === 2 ? C.amber : undefined, sw: 2 });
          body += text(978, y + 42, t, { size: 21, weight: 700 });
          body += text(978, y + 72, zone === "Bridge" ? "Connects off-chain and on-chain" : zone, { size: 16, fill: zone === "On-chain" ? C.blue : zone === "Off-chain" ? C.green : C.amber });
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Threat surface layers
    {
      file: "gamefi-threat-surface-layers.webp",
      placement: 'H2 "The GameFi Threat Surface: On-Chain and Off-Chain"',
      alt: "The GameFi threat surface in five layers: off-chain, the player client and wallet (trusted client scores, phishing, malicious approvals) and the game server and APIs (replayable reward requests, keys in app config); in between, keys and admin roles (one party holding a threshold, dormant roles); on-chain, smart contracts (access control, upgrades, logic, randomness) and bridges, marketplaces and oracles (small validator sets, unchecked inputs). The most damaging failures happen where one layer trusts another",
      svg: () => {
        let body = "";
        LAYERS.forEach(([t, zone, weak], i) => {
          const y = 190 + i * 118;
          const col = zone === "On-chain" ? C.blue : zone === "Off-chain" ? C.green : C.amber;
          body += rect(80, y, 1440, 96, { r: 14, fill: C.card, stroke: col, sw: 2 });
          body += text(112, y + 40, t, { size: 24, weight: 700 });
          body += text(112, y + 74, zone === "Bridge" ? "Connects both sides" : zone, { size: 16, weight: 700, fill: col });
          body += text(640, y + 58, weak, { size: 20, fill: C.muted });
          if (i < LAYERS.length - 1)
            body += `<path d="M 380 ${y + 98} l 0 18" stroke="${C.amber}" stroke-width="3"/>`;
        });
        body += text(80, 820, "Contracts accept instructions from the layers above them. A contract is only as safe as the keys it trusts.", { size: 18, fill: C.amber, weight: 700 });
        return frame({ kicker: K, title: "Where blockchain games are attacked", body });
      },
    },
    // 3 ─ Incidents by root cause
    {
      file: "gamefi-incidents-by-root-cause.webp",
      placement: 'H2 "What Went Wrong: Verified GameFi Incident Lessons"',
      alt: "Verified GameFi incidents grouped by root cause: keys, roles and access (Ronin bridge 2022, PlayDapp 2024, Gala Games 2024, GAMEE 2024); upgrades and privileged developers (Ronin bridge 2024, Munchables 2024); contract logic (TreasureDAO marketplace 2022, Super Sushi Samurai 2024); and predictable randomness (Meebits 2021). Limits such as withdrawal caps and blocklists reduced the damage where they existed",
      svg: () => {
        let body = "";
        const groups = [
          ["Keys, roles and access", ["Ronin bridge · 2022", "PlayDapp · 2024", "Gala Games · 2024", "GAMEE · 2024"], true],
          ["Upgrades and insiders", ["Ronin bridge · 2024", "Munchables · 2024"], false],
          ["Contract logic", ["TreasureDAO · 2022", "Super Sushi Samurai · 2024"], false],
          ["Predictable randomness", ["Meebits · 2021"], false],
        ];
        groups.forEach(([t, items, hi], i) => {
          const x = 80 + i * 365;
          body += box(x, 200, 340, 470, { kicker: `CAUSE ${i + 1}`, title: t, titleSize: 24, top: true, accent: hi });
          items.forEach((it, j) => {
            body += rect(x + 20, 330 + j * 78, 300, 60, { r: 10, fill: C.card2 });
            body += text(x + 40, 368 + j * 78, it, { size: 18, weight: 600 });
          });
        });
        body += rect(80, 710, 1440, 100, { r: 14, fill: C.card });
        body += text(110, 752, "The largest losses came from keys, roles and access, not complex contract bugs.", { size: 20, weight: 700 });
        body += text(110, 788, "Where limits existed (withdrawal caps, blocklists, pause), the damage was bounded.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Verified incidents, grouped by root cause", body });
      },
    },
    // 4 ─ Pre-launch checklist
    {
      file: "gamefi-pre-launch-security-checklist.webp",
      placement: 'H2 "GameFi Security Checklist Before Launch"',
      alt: "GameFi pre-launch security checklist in four groups: contracts (roles listed and held by a multisig, mint caps per epoch and player, vouchers with nonce, expiry and chain ID, verifiable randomness, fuzz and invariant tests, independent audit); keys and upgrades (separate keys, none in repositories, timelocked upgrades tested on a fork, unused roles revoked); game backend and players (server-calculated results, authenticated and rate-limited reward APIs, scoped session keys, bot detection before payouts); operations (alerts on mints and outflows, rehearsed pause and recovery, published bug bounty)",
      svg: () => {
        let body = "";
        const cols = [
          ["Contracts", ["Roles held by multisig", "Mint caps per epoch", "Nonce, expiry, chain ID", "Verifiable randomness", "Fuzz + invariant tests", "Independent audit"]],
          ["Keys and upgrades", ["Separate keys", "No keys in repos or CI", "Timelocked upgrades", "Fork-tested upgrades", "Unused roles revoked"]],
          ["Backend and players", ["Server-calculated results", "Authenticated reward APIs", "Rate limits per account", "Scoped session keys", "Bot checks before payout"]],
          ["Operations", ["Mint and outflow alerts", "On-call person who can pause", "Rehearsed recovery", "Bug bounty published"]],
        ];
        cols.forEach(([t, items], i) => {
          const x = 80 + i * 365;
          body += box(x, 190, 340, 620, { kicker: `GROUP ${i + 1}`, title: t, titleSize: 24, top: true, accent: i === 0 });
          items.forEach((it, j) => {
            const y = 316 + j * 78;
            body += `<rect x="${x + 22}" y="${y - 20}" width="26" height="26" rx="6" fill="none" stroke="${C.green}" stroke-width="2.5"/>`;
            body += `<path d="M ${x + 28} ${y - 7} l 6 7 l 10 -13" fill="none" stroke="${C.green}" stroke-width="3"/>`;
            body += text(x + 62, y, it, { size: 18, maxWidth: 260 });
          });
        });
        return frame({ kicker: K, title: "Pre-launch GameFi security checklist", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-gamefi-security.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "GameFi security: common risks, real exploits and how to protect blockchain games",
      svg: () => {
        let body = text(80, 210, "GameFi security", { size: 60, weight: 700 });
        body += text(80, 280, "Risks, real exploits and", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 330, "how to protect blockchain games", { size: 40, weight: 700, fill: C.amber });
        body += text(80, 400, "Contracts · Keys · Game servers · Wallets · Bridges · Bots", { size: 22, fill: C.muted });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain · Guide", body });
      },
    },
  ],
};
