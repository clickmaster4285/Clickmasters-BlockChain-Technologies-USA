import { C, frame, box, text, pill, rect, arrow } from "../lib.mjs";

// Blog post: /blogs/ibc-relayer-troubleshooting
// Images are written to public/images/blogs/ibc-relayer-troubleshooting/.
// Protocol content follows ICS-04 (IBC classic) and the Hermes v1.13.x docs.
const K = "Guide · IBC Relayer Troubleshooting";

export default {
  slug: "blogs/ibc-relayer-troubleshooting",
  contentDir: "blog-ibc-relayer-troubleshooting-seo",
  images: [
    // 1 ─ Hero
    {
      file: "ibc-relayer-troubleshooting-hero.webp",
      placement: "Hero",
      alt: "IBC relayer troubleshooting: a relayer carries packets and proofs between a source chain and a destination chain, each verifying the other with a light client; the four checks are relayer health, client status, channel state and pending packets",
      svg: () => {
        let body = "";
        body += text(80, 200, "IBC relayer", { size: 54, weight: 700 });
        body += text(80, 266, "troubleshooting", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 322, "Stuck packets, timeouts and client errors", {
          size: 23,
          fill: C.muted,
        });
        [
          "Relayer health",
          "Client status",
          "Channel state",
          "Pending packets",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(80, 560, "Hermes v1.13.x · IBC classic", {
          size: 19,
          fill: C.muted,
        });
        body += box(860, 180, 260, 420, {
          title: "Chain A",
          sub: "Light client of B",
          titleSize: 26,
          subSize: 16,
        });
        body += box(1260, 180, 260, 420, {
          title: "Chain B",
          sub: "Light client of A",
          titleSize: 26,
          subSize: 16,
        });
        body += arrow(1124, 330, 1256, 330);
        body += arrow(1256, 450, 1124, 450);
        body += text(1190, 315, "packet + proof", {
          size: 14,
          fill: C.amber,
          anchor: "middle",
        });
        body += text(1190, 480, "ack + proof", {
          size: 14,
          fill: C.amber,
          anchor: "middle",
        });
        body += box(1010, 660, 360, 100, {
          title: "Relayer",
          sub: "Carries proofs; cannot create them",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Packet lifecycle and stall points
    {
      file: "ibc-packet-lifecycle-stall-points.webp",
      placement: 'H2 "How an IBC Packet Moves, and Where It Can Stall"',
      alt: "IBC classic packet lifecycle: the source chain stores a packet commitment; a relayer submits MsgRecvPacket with a commitment proof and the destination writes a receipt and acknowledgement; the relayer returns MsgAcknowledgement and the source deletes the commitment. If the deadline passes first, MsgTimeout with a proof that no receipt exists deletes the commitment instead. Packets stall before receipt (pending-sends) or before the acknowledgement returns (pending-acks)",
      svg: () => {
        let body = "";
        body += rect(80, 170, 430, 620, {
          r: 16,
          fill: C.card,
          stroke: C.blue,
          sw: 2,
        });
        body += text(295, 215, "Source chain", {
          size: 26,
          weight: 700,
          fill: C.blue,
          anchor: "middle",
        });
        body += rect(1090, 170, 430, 620, {
          r: 16,
          fill: C.card,
          stroke: C.green,
          sw: 2,
        });
        body += text(1305, 215, "Destination chain", {
          size: 26,
          weight: 700,
          fill: C.green,
          anchor: "middle",
        });
        // row 1: send -> receive
        body += box(110, 250, 370, 100, {
          kicker: "1 · SEND",
          title: "Packet commitment stored",
          titleSize: 19,
        });
        body += box(1120, 250, 370, 100, {
          kicker: "2 · RECEIVE",
          title: "Proof verified, receipt written",
          titleSize: 19,
        });
        body += arrow(484, 300, 1116, 300);
        body += text(800, 285, "MsgRecvPacket + proof of commitment", {
          size: 17,
          anchor: "middle",
        });
        body += pill(590, 320, "Stall: not received → pending-sends", {
          size: 14,
          w: 420,
        });
        // row 2: ack back
        body += box(1120, 450, 370, 100, {
          kicker: "APP RESULT",
          title: "Acknowledgement written",
          titleSize: 19,
        });
        body += box(110, 450, 370, 100, {
          kicker: "3 · ACKNOWLEDGE",
          title: "Commitment deleted",
          titleSize: 19,
        });
        body += arrow(1116, 500, 484, 500);
        body += text(800, 485, "MsgAcknowledgement + proof of ack", {
          size: 17,
          anchor: "middle",
        });
        body += pill(590, 520, "Stall: ack not returned → pending-acks", {
          size: 14,
          w: 420,
        });
        // row 3: timeout
        body += box(1120, 650, 370, 100, {
          kicker: "NO RECEIPT",
          title: "Deadline passed on destination",
          titleSize: 19,
          dash: "6 6",
        });
        body += box(110, 650, 370, 100, {
          kicker: "OR · TIMEOUT",
          title: "Commitment deleted, app notified",
          titleSize: 18,
          accent: true,
        });
        body += arrow(1116, 700, 484, 700, { color: C.amber });
        body += text(800, 685, "MsgTimeout + proof that no receipt exists", {
          size: 17,
          anchor: "middle",
          fill: C.amber,
        });
        body += text(
          800,
          730,
          "Acknowledgement and timeout are mutually exclusive",
          {
            size: 14,
            anchor: "middle",
            fill: C.muted,
          },
        );
        body += text(
          80,
          835,
          "A relayer carries messages; each chain verifies the proof with its own light client.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "IBC packet lifecycle and where it stalls",
          body,
        });
      },
    },
    // 3 ─ Triage order
    {
      file: "ibc-relayer-triage-order.webp",
      placement: 'H2 "A Triage Order for IBC Relayer Problems"',
      alt: "Triage order for IBC relayer problems: first relayer health (config, logs, fees, wallet, nodes), then client status (active, expired or frozen), then connection and channel state, then pending packets and acknowledgements, then timeouts; only then clear packets, change configuration or start a recovery",
      svg: () => {
        let body = "";
        const steps = [
          ["Relayer health", "Config, logs, fees, wallet, nodes"],
          ["Client status", "Active, expired or frozen"],
          ["Channel state", "Connection and channel open"],
          ["Pending packets", "Sends and acks, both directions"],
          ["Timeouts", "Deadline passed?"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 290;
          body += box(x, 240, 260, 280, {
            kicker: `CHECK ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            top: true,
            accent: i === 1,
          });
          if (i < 4) body += arrow(x + 262, 380, x + 288, 380);
        });
        body += rect(80, 600, 1440, 120, {
          r: 16,
          fill: "#1f2033",
          stroke: C.amber,
          sw: 2,
          dash: "6 6",
        });
        body += text(
          800,
          652,
          "Then act: clear packets, fix configuration or start recovery",
          {
            size: 24,
            weight: 700,
            fill: C.amber,
            anchor: "middle",
          },
        );
        body += text(
          800,
          690,
          "Queries first; they do not change chain state",
          {
            size: 18,
            fill: C.muted,
            anchor: "middle",
          },
        );
        return frame({
          kicker: K,
          title: "Triage order: query before you act",
          body,
        });
      },
    },
    // 4 ─ Expired vs frozen
    {
      file: "ibc-expired-vs-frozen-client.webp",
      placement: 'H2 "Step 2: Check Client Status Before Anything Else"',
      alt: "Expired versus frozen IBC light client: an expired client missed updates for longer than its trusting period, an operational failure; a frozen client received evidence of misbehaviour such as conflicting headers, a possible security event; relayers cannot update either, and both are recovered by a governance proposal with MsgRecoverClient on the host chain",
      svg: () => {
        let body = "";
        body += rect(80, 180, 690, 560, {
          r: 16,
          fill: C.card,
          stroke: C.blue,
          sw: 2,
        });
        body += text(115, 235, "Expired client", {
          size: 28,
          weight: 700,
          fill: C.blue,
        });
        [
          "No update within the trusting period",
          "Relayers stopped, or an upgrade broke updates",
          "Operational failure",
        ].forEach((l, i) => {
          body += text(115, 305 + i * 60, "•  " + l, {
            size: 21,
          });
        });
        body += rect(830, 180, 690, 560, {
          r: 16,
          fill: C.card,
          stroke: C.red,
          sw: 2,
        });
        body += text(865, 235, "Frozen client", {
          size: 28,
          weight: 700,
          fill: C.red,
        });
        [
          "Misbehaviour evidence submitted",
          "Conflicting headers at the same height",
          "Possible security event",
        ].forEach((l, i) => {
          body += text(865, 305 + i * 60, "•  " + l, {
            size: 21,
          });
        });
        [
          [115, "Relayers cannot update it"],
          [865, "Relayers cannot update it"],
        ].forEach(([x, l]) => {
          body += text(x, 560, l, { size: 21, weight: 700 });
          body += text(x, 600, "Recovery: governance + MsgRecoverClient", {
            size: 19,
            fill: C.amber,
          });
        });
        body += text(865, 640, "Investigate the misbehaviour first", {
          size: 19,
          fill: C.muted,
        });
        body += text(
          80,
          800,
          "Do not change trusting periods as a routine fix. Status: hermes query client status",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Expired is not frozen",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-ibc-relayer-troubleshooting.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "IBC relayer troubleshooting: how to diagnose stuck packets, timeouts and client errors on Cosmos chains",
      svg: () => {
        let body = text(80, 210, "IBC relayer", { size: 58, weight: 700 });
        body += text(80, 280, "troubleshooting", {
          size: 58,
          weight: 700,
          fill: C.amber,
        });
        body += text(80, 340, "Stuck packets, timeouts and client errors", {
          size: 22,
          fill: C.muted,
        });
        ["Stuck packets", "Timeouts", "Expired clients"].forEach((l, i) => {
          body += pill(80 + i * 300, 400, l, { size: 15, w: 280 });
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
