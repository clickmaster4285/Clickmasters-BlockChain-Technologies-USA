import { C, frame, box, text, pill, rect, arrow, path } from "../lib.mjs";

// Blog post: /blogs/ethereum-validator-disaster-recovery
// Images are written to public/images/blogs/ethereum-validator-disaster-recovery/.
// Diagrams only: no logos, no client branding, no real keys or indices.
const K = "Guide · Ethereum Validator Disaster Recovery";

export default {
  slug: "blogs/ethereum-validator-disaster-recovery",
  contentDir: "blog-ethereum-validator-disaster-recovery-seo",
  images: [
    // 1 ─ Hero
    {
      file: "ethereum-validator-disaster-recovery-hero.webp",
      placement: "Hero",
      alt: "Ethereum validator disaster recovery: the original signer is stopped and isolated, its slashing-protection history is exported and validated in the EIP-3076 format, and a single replacement signer takes over with doppelganger protection and monitoring",
      svg: () => {
        let body = "";
        body += text(80, 200, "Ethereum validator", { size: 52, weight: 700 });
        body += text(80, 264, "disaster recovery", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Safe failover, slashing protection, key recovery",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "One active signer",
          "EIP-3076 history",
          "Doppelganger check",
          "Recovery drills",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 560, "A restored key is not a restored validator.", {
          size: 19,
          fill: C.muted,
        });
        const nodes = [
          ["Original signer", "Stopped, disabled, isolated", "off"],
          ["Signing history", "Exported after stop, validated", ""],
          ["Replacement signer", "History first, then keys", "on"],
          ["Monitoring", "Duties resume, no second signer", ""],
        ];
        nodes.forEach(([t, s, st], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: st === "on",
            ...(st === "off" ? { stroke: C.red, dash: "6 5" } : {}),
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Single-active-signer recovery architecture
    {
      file: "validator-single-signer-recovery.webp",
      placement: 'H2 "How to Safely Recover an Ethereum Validator"',
      alt: "Single-active-signer recovery architecture: host A, the original validator signer, is stopped, disabled and isolated, with its keys and snapshots removed, and the chain must show at least two epochs of missed attestations; its slashing-protection history is exported after the stop and validated as an EIP-3076 file, checking the format version, the genesis validators root, that the public keys match the inventory, that the newest entry matches the stop time and the checksum; history is imported into host B first, then the keys, and host B starts with doppelganger protection as the only active signer; redundant beacon nodes and execution clients hold no keys; post-recovery monitoring watches duties, slashing-protection errors, clock sync and any process on the old host; a direct path that would leave host A and host B signing at the same time is marked as never allowed",
      svg: () => {
        let body = "";
        // Host A (disabled)
        body += text(80, 200, "ORIGINAL SIGNER", {
          size: 14,
          weight: 700,
          fill: C.red,
          ls: 2,
        });
        body += box(80, 215, 400, 150, {
          title: "Host A · stopped",
          sub: "Service disabled, host isolated, keys and snapshots removed",
          titleSize: 22,
          subSize: 16,
          stroke: C.red,
          dash: "6 5",
        });
        body += box(80, 395, 400, 90, {
          title: "Gate: 2+ epochs of on-chain silence",
          titleSize: 18,
        });
        // History validation
        body += rect(560, 215, 440, 360, {
          r: 14,
          fill: "rgba(255,255,255,0.02)",
          stroke: C.stroke,
          sw: 1.5,
        });
        body += text(580, 247, "SIGNING HISTORY · EIP-3076", {
          size: 14,
          weight: 700,
          fill: C.amber,
          ls: 2,
        });
        [
          "Exported after the stop",
          'Format version "5"',
          "genesis_validators_root matches",
          "Pubkeys = validator inventory",
          "Newest entry ≈ stop time",
          "Checksum verified",
        ].forEach((l, i) => {
          body += `<circle cx="592" cy="${292 + i * 46}" r="8" fill="${C.green}"/>`;
          body += text(612, 298 + i * 46, l, { size: 18, fill: C.text });
        });
        body += arrow(484, 290, 556, 290, { label: "export", ly: -12 });
        // Host B (active)
        body += text(1080, 200, "SINGLE ACTIVE SIGNER", {
          size: 14,
          weight: 700,
          fill: C.green,
          ls: 2,
        });
        body += box(1080, 215, 440, 150, {
          title: "Host B · replacement",
          sub: "1. import history  2. import keys  3. start with doppelganger protection",
          titleSize: 22,
          subSize: 16,
          accent: true,
        });
        body += arrow(1004, 290, 1076, 290, { label: "import", ly: -12 });
        body += box(1080, 395, 440, 90, {
          title: "Beacon nodes + execution clients",
          sub: "Redundant · hold no keys",
          titleSize: 18,
          subSize: 15,
        });
        body += arrow(1300, 369, 1300, 391);
        body += box(1080, 515, 440, 90, {
          title: "Post-recovery monitoring",
          sub: "Duties, protection errors, clock, old host",
          titleSize: 18,
          subSize: 15,
        });
        body += arrow(1300, 489, 1300, 511);
        // Forbidden path A -> B
        body += path(
          [
            [280, 489],
            [280, 660],
            [1555, 660],
            [1555, 300],
            [1526, 300],
          ],
          { color: C.red, dash: "8 6" },
        );
        body += rect(560, 638, 440, 44, {
          r: 22,
          fill: C.bg1,
          stroke: C.red,
          sw: 1.5,
        });
        body += text(780, 667, "Never: A and B signing at the same time", {
          size: 17,
          weight: 700,
          fill: C.red,
          anchor: "middle",
        });
        body += text(
          80,
          760,
          "One key, one active signer, one slashing-protection database. Missing or stale history stops the recovery.",
          { size: 19, fill: C.text, maxWidth: 1440 },
        );
        return frame({
          kicker: K,
          title: "Single-active-signer recovery",
          body,
        });
      },
    },
    // 3 ─ OG
    {
      file: "og-ethereum-validator-disaster-recovery.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Ethereum validator disaster recovery: safe failover, slashing protection and key recovery",
      svg: () => {
        let body = text(80, 200, "Ethereum validator", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "disaster recovery", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Safe failover, slashing protection, key recovery",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["One signer", "EIP-3076", "Drills"].forEach((l, i) => {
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
