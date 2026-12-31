import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Blog post: /blogs/blockchain-renewable-energy-trading-certificates
// Images are written to public/images/blogs/blockchain-renewable-energy-trading-certificates/.
// Diagrams only. Figures match the tested market engine and contract in the package's code/ folder.
const K = "Guide · Renewable energy trading";

const heading = (y, size = 54) =>
  text(80, y, "Blockchain Energy", { size, weight: 700 }) +
  text(80, y + 68, "Trading Platform", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "blogs/blockchain-renewable-energy-trading-certificates",
  contentDir: "blog-blockchain-renewable-energy-trading-certificates-seo",
  images: [
    // 1 ─ Hero
    {
      file: "blockchain-energy-trading-platform-architecture.webp",
      placement: "Hero",
      alt: "Blockchain energy trading platform in seven layers: meters and gateways, data validation, market engine, settlement service, certificate service, ledger and contracts, and portals and connectors",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "From meter reading to retired certificate", {
          size: 23,
          fill: C.muted,
        });
        ["Measure", "Match", "Settle", "Certify"].forEach((l, i) => {
          body += pill(80 + i * 180, 530, l, { size: 15, w: 160 });
        });
        [
          ["Meters and gateways", "Signed readings"],
          ["Data validation", "Gaps, estimates, corrections"],
          ["Market engine", "Offers and bids"],
          ["Settlement service", "Energy, fees and payments"],
          ["Certificate service", "One count per MWh"],
          ["Ledger and contracts", "Shared results and approvals"],
          ["Portals and connectors", "Billing and registries"],
        ].forEach(([t, s], i) => {
          body += card(900, 118 + i * 93, 600, 82, t, s, i === 5);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ One interval
    {
      file: "peer-to-peer-energy-trade-settlement.webp",
      placement: 'H2 "Peer-to-Peer Energy Market: A Worked Interval"',
      alt: "Peer-to-peer energy trade in one 15-minute interval: 3.5 kWh is matched at 13.5 cents, clouds cut measured local supply to 2.7 kWh, buyers share that supply, the utility adds 0.6 kWh, and one balanced result is recorded",
      svg: () => {
        let body = "";
        [
          ["1 · Offers and bids", "Before the interval"],
          ["2 · Matched", "3.5 kWh at 13.5¢"],
          ["3 · Measured", "Only 2.7 kWh supplied"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 550, 230, 340, 130, t, s);
          if (i < 2) body += arrow(420 + i * 550, 295, 618 + i * 550, 295);
        });
        body += card(1180, 530, 340, 130, "4 · Shared", "2.7 kWh to buyers");
        body += arrow(1350, 360, 1350, 518);
        body += card(
          630,
          530,
          340,
          130,
          "5 · Topped up",
          "0.6 kWh from utility",
        );
        body += arrow(1180, 595, 982, 595);
        body += card(
          80,
          530,
          340,
          130,
          "6 · Recorded",
          "Energy and money balance",
          true,
        );
        body += arrow(630, 595, 432, 595);
        return frame({
          kicker: K,
          title: "Trade on forecasts. Settle on meters.",
          body,
        });
      },
    },
    // 3 ─ Correction after retirement
    {
      file: "renewable-energy-certificate-correction.webp",
      placement: 'H2 "Renewable Energy Certificate Lifecycle"',
      alt: "Renewable energy certificate correction after retirement: 1,000 kWh is measured, one certificate is issued and retired, a correction removes 50 kWh, the retired certificate stays retired, and the next certificate waits until 1,050 kWh of new output is measured",
      svg: () => {
        let body = "";
        [
          ["Measured", "1,000 kWh"],
          ["Issued", "One certificate"],
          ["Retired", "Claim recorded"],
        ].forEach(([t, s], i) => {
          body += card(80 + i * 550, 230, 340, 130, t, s);
          if (i < 2) body += arrow(420 + i * 550, 295, 618 + i * 550, 295);
        });
        body += card(1180, 530, 340, 130, "Correction", "50 kWh removed");
        body += arrow(1350, 360, 1350, 518);
        body += card(630, 530, 340, 130, "Shortfall", "50 kWh owed", true);
        body += arrow(1180, 595, 982, 595);
        body += card(
          80,
          530,
          340,
          130,
          "Next certificate",
          "After 1,050 kWh more",
        );
        body += arrow(630, 595, 432, 595);
        return frame({
          kicker: K,
          title: "When a reading changes after retirement",
          body,
        });
      },
    },
    // 4 ─ OG
    {
      file: "og-blockchain-renewable-energy-trading-certificates.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Blockchain energy trading platform: architecture, meter data and renewable certificates",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Architecture, meter data and certificates", {
          size: 23,
          fill: C.muted,
        });
        ["Meter data", "Settlement", "Certificates"].forEach((l, i) => {
          body += pill(80 + i * 320, 400, l, { size: 15, w: 300 });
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
