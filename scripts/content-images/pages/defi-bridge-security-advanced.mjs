import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Service page: /services/defi-bridge-security-advanced
// Images are written to public/images/defi-bridge-security-advanced/. Diagrams only.
const K = "Cross-Chain Bridge Security";

const heading = (y, size = 54) =>
  text(80, y, "Cross-chain", { size, weight: 700 }) +
  text(80, y + 68, "bridge security", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "defi-bridge-security-advanced",
  contentDir: "defi-bridge-security-advanced-seo",
  images: [
    {
      file: "cross-chain-bridge-security-review-hero.webp",
      placement: "Hero",
      alt: "Cross-chain bridge security review: a message leaves the source chain, passes the verifiers, keys and limits that decide whether it is accepted, and releases assets on the destination chain; the review covers the middle layer as well as the contracts on both sides",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Reviews for bridges and integrations", {
          size: 23,
          fill: C.muted,
        });
        ["Verifiers", "Keys", "Limits"].forEach((l, i) => {
          body += pill(80 + i * 200, 530, l, { size: 15, w: 180 });
        });
        body += card(
          900,
          160,
          600,
          130,
          "Source chain",
          "Assets locked or burned, message sent",
        );
        body += card(
          900,
          370,
          600,
          130,
          "Verification layer",
          "Verifiers, data sources, keys, limits",
          true,
        );
        body += card(
          900,
          580,
          600,
          130,
          "Destination chain",
          "Assets minted or released",
        );
        body += arrow(1200, 290, 1200, 358);
        body += arrow(1200, 500, 1200, 568);
        return frame({ kicker: K, body });
      },
    },
    {
      file: "bridge-hacks-2026-what-failed.webp",
      placement: 'H2 "What the 2026 Bridge Hacks Had in Common"',
      alt: "What failed in three 2026 bridge incidents: at Kelp DAO in April a single verifier approved a transfer that never happened, about 292 million dollars; at the Liquid Network in September the peg paid out unbacked tokens created by a software bug, about 320 million dollars with 3,400 bitcoin returned; at AFX Trade in July five of seven validator keys were taken, 24.15 million dollars; in each case an outflow limit would have capped the loss",
      svg: () => {
        let body = "";
        body += card(
          80,
          250,
          430,
          230,
          "Kelp DAO, April",
          "One verifier approved a transfer that never happened. About $292M",
        );
        body += card(
          585,
          250,
          430,
          230,
          "Liquid Network, September",
          "The peg paid out unbacked tokens. About $320M, 3,400 BTC returned",
        );
        body += card(
          1090,
          250,
          430,
          230,
          "AFX Trade, July",
          "Five of seven validator keys were taken. $24.15M",
        );
        body += card(
          80,
          590,
          1440,
          120,
          "Common to all three",
          "The contracts worked as written. An outflow limit would have capped the loss",
          true,
        );
        return frame({
          kicker: K,
          title: "What failed in the 2026 bridge incidents",
          body,
        });
      },
    },
    {
      file: "bridge-security-review-eight-layers.webp",
      placement: 'H2 "What a Bridge Security Review Covers"',
      alt: "Eight layers of a bridge security review: message verification, the verifier set, the infrastructure under the verifiers, keys and signers, upgrades and admin roles, asset accounting across chains, limits and pause controls, and monitoring and response",
      svg: () => {
        const layers = [
          ["1. Message verification", "Origin, nonce, replay, proofs"],
          ["2. Verifier set", "How many independent parties"],
          ["3. Infrastructure", "RPC sources, failover, deploys"],
          ["4. Keys and signers", "Storage, separation, old access"],
          ["5. Upgrades and roles", "Who can change what, how fast"],
          ["6. Asset accounting", "Released never exceeds locked"],
          ["7. Limits and pause", "Outflow caps, delays, who can stop"],
          ["8. Monitoring", "Alerts, on-call, runbook, drill"],
        ];
        let body = "";
        layers.forEach(([t, s], i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          body += card(
            80 + col * 365,
            250 + row * 250,
            345,
            200,
            t,
            s,
            i === 1 || i === 6,
          );
        });
        return frame({
          kicker: K,
          title: "Eight layers of a bridge security review",
          body,
        });
      },
    },
    {
      file: "og-defi-bridge-security-advanced.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Cross-chain bridge security reviews for DeFi bridges and integrations",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Reviews for bridges and integrations", {
          size: 23,
          fill: C.muted,
        });
        ["Verifier setup", "Keys and roles", "Limits and drills"].forEach(
          (l, i) => {
            body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
          },
        );
        return frame({
          w: 1200,
          h: 630,
          kicker: "ClickMasters Blockchain · Service",
          body,
        });
      },
    },
  ],
};
