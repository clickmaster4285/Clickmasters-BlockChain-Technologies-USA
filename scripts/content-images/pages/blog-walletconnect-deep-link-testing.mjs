import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/walletconnect-deep-link-testing
// Images are written to public/images/blogs/walletconnect-deep-link-testing/.
// Diagrams only: no wallet logos or brand marks.
const K = "Guide · WalletConnect Deep Link Testing";

export default {
  slug: "blogs/walletconnect-deep-link-testing",
  contentDir: "blog-walletconnect-deep-link-testing-seo",
  images: [
    // 1 ─ Hero
    {
      file: "walletconnect-deep-link-testing-hero.webp",
      placement: "Hero",
      alt: "WalletConnect deep link testing for Web3 mobile apps: a dApp opens a wallet through a deep link or universal link, the user approves or rejects, the wallet returns the user, and the dApp checks the real request status on iOS and Android",
      svg: () => {
        let body = "";
        body += text(80, 200, "WalletConnect", { size: 52, weight: 700 });
        body += text(80, 264, "deep link testing", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "iOS and Android failure scenarios", {
          size: 23,
          fill: C.muted,
        });
        [
          "Cold and warm starts",
          "Universal and App Links",
          "Duplicate callbacks",
          "Pending requests",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 560, "Coming back to the app is not a result.", {
          size: 19,
          fill: C.muted,
        });
        const nodes = [
          ["DApp", "Creates request, opens wallet", ""],
          ["Wallet", "Approve, reject or abandon", ""],
          ["Return to dApp", "Navigation only", "warn"],
          ["Validated result", "Matched request, checked on chain", "on"],
        ];
        nodes.forEach(([t, s, st], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: st === "on",
            ...(st === "warn" ? { stroke: C.red, dash: "6 5" } : {}),
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Handoff lifecycle
    {
      file: "walletconnect-mobile-handoff-lifecycle.webp",
      placement: 'H2 "How the Mobile Wallet Handoff Works"',
      alt: "WalletConnect mobile handoff lifecycle: the dApp persists the pending request and opens the wallet through a deep link or universal link; the user approves, rejects or abandons in the wallet; the wallet returns the user by opening the dApp's redirect link, which carries no result; the wallet's response travels separately over the encrypted WalletConnect relay, or inside universal links in Link Mode; the dApp matches the response to the pending request and session, checks expiry and ignores duplicates, then tracks any transaction on chain before showing confirmed, rejected, expired or still pending",
      svg: () => {
        let body = "";
        const B = (x, y, w, h, t, s, o = {}) =>
          box(x, y, w, h, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            ...o,
          });
        body += text(80, 200, "DAPP", {
          size: 14,
          weight: 700,
          fill: C.blue,
          ls: 2,
        });
        body += B(
          80,
          215,
          330,
          120,
          "1 · Create request",
          "Persist pending request, open wallet link",
        );
        body += text(1190, 200, "WALLET", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += B(
          1190,
          215,
          330,
          120,
          "2 · User decides",
          "Approve, reject or abandon",
        );
        body += arrow(414, 262, 1186, 262, {
          label: "deep link or universal link · OS opens the wallet",
          ly: -14,
        });
        // Return link (navigation only)
        body += path(
          [
            [1355, 339],
            [1355, 420],
            [245, 420],
            [245, 470],
          ],
          { color: C.red, dash: "8 6" },
        );
        body += rect(560, 398, 480, 44, {
          r: 22,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
        });
        body += text(800, 427, "3 · Return link: navigation only, no result", {
          size: 17,
          weight: 700,
          fill: C.red,
          anchor: "middle",
        });
        // Relay response
        body += path(
          [
            [1440, 339],
            [1440, 540],
            [414, 540],
          ],
          { color: C.green },
        );
        body += text(
          927,
          528,
          "4 · Response over the encrypted relay (or inside universal links in Link Mode)",
          {
            size: 15,
            fill: C.muted,
            anchor: "middle",
          },
        );
        body += B(
          80,
          474,
          330,
          150,
          "5 · Validate",
          "Matches request and session, not expired, not a duplicate",
        );
        body += arrow(414, 590, 486, 590);
        body += B(
          490,
          560,
          330,
          120,
          "6 · Reconcile",
          "Signature or hash; track the transaction on chain",
        );
        body += arrow(824, 620, 896, 620);
        body += box(900, 575, 620, 90, {
          title: "7 · Show the real outcome",
          sub: "Confirmed · rejected · expired · still pending",
          titleSize: 20,
          subSize: 15,
          accent: true,
        });
        body += text(
          80,
          760,
          "The app can return to the foreground before, after or without the response. Never show success on the return alone.",
          { size: 19, fill: C.text, maxWidth: 1440 },
        );
        return frame({ kicker: K, title: "The wallet round trip", body });
      },
    },
    // 3 ─ OG
    {
      file: "og-walletconnect-deep-link-testing.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to test WalletConnect deep links in Web3 mobile apps: iOS and Android failure scenarios",
      svg: () => {
        let body = text(80, 200, "WalletConnect", { size: 54, weight: 700 });
        body += text(80, 266, "deep link testing", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 326, "iOS and Android failure scenarios", {
          size: 22,
          fill: C.muted,
        });
        ["Cold starts", "App Links", "Pending requests"].forEach((l, i) => {
          body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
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
