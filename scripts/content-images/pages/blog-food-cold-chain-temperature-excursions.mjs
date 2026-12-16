import { C, frame, box, text, pill, rect, arrow } from "../lib.mjs";

// Blog post: /blogs/food-cold-chain-temperature-excursions
// Images are written to public/images/blogs/food-cold-chain-temperature-excursions/.
// No temperatures, readings or dashboards are shown: limits are product-specific.
const K = "Guide · Food Cold Chain Temperature Excursions";

export default {
  slug: "blogs/food-cold-chain-temperature-excursions",
  contentDir: "blog-food-cold-chain-temperature-excursions-seo",
  images: [
    // 1 ─ Hero
    {
      file: "food-cold-chain-temperature-excursions-hero.webp",
      placement: "Hero",
      alt: "Food cold chain temperature excursion handling: a refrigerated shipment's sensor raises an alert, the affected lots are identified and held, the readings and product temperatures are checked, a qualified individual decides, and the decision and corrective actions are recorded",
      svg: () => {
        let body = "";
        body += text(80, 200, "Food cold chain", { size: 52, weight: 700 });
        body += text(80, 264, "temperature excursions", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          322,
          "Monitoring, investigation and corrective actions",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Hold the lots",
          "Check the readings",
          "Qualified decision",
          "Record it",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 300, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 280,
          });
        });
        body += text(
          80,
          560,
          "An alert starts an investigation; it is not the verdict",
          {
            size: 19,
            fill: C.muted,
          },
        );
        const nodes = [
          ["Sensor alert", "Device, time, reading"],
          ["Lots identified", "Shipment, pallets, lot codes"],
          ["Product on hold", "Not sold or shipped"],
          ["Qualified decision", "Documented outcome"],
        ];
        nodes.forEach(([t, s], i) => {
          const y = 150 + i * 165;
          body += box(1010, y, 420, 120, {
            title: t,
            sub: s,
            titleSize: 24,
            subSize: 17,
            accent: i === 3,
          });
          if (i < 3) body += arrow(1220, y + 124, 1220, y + 161);
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Air vs product temperature
    {
      file: "food-cold-chain-air-vs-product-temperature.webp",
      placement: 'H2 "Air Temperature Is Not Product Temperature"',
      alt: "Where temperature is measured in a refrigerated trailer: the refrigeration unit's return air sensor reads air near the unit and floor, a logger near the doors reacts to door openings, while product temperature is measured with a probe in the product, a thermometer between cases or an infrared reading of sealed packaging at loading and receiving",
      svg: () => {
        let body = "";
        // trailer outline
        body += rect(80, 230, 1180, 420, {
          r: 18,
          fill: C.card,
          stroke: C.stroke,
          sw: 2,
        });
        body += rect(80, 230, 150, 420, {
          r: 18,
          fill: "#1f2033",
          stroke: C.blue,
          sw: 2,
        });
        body += text(155, 420, "Refrigeration", {
          size: 17,
          weight: 700,
          fill: C.blue,
          anchor: "middle",
        });
        body += text(155, 445, "unit", {
          size: 17,
          weight: 700,
          fill: C.blue,
          anchor: "middle",
        });
        // pallets
        for (let i = 0; i < 4; i++) {
          body += rect(280 + i * 220, 330, 180, 280, {
            r: 8,
            fill: C.card2,
            stroke: C.stroke,
          });
          body += text(370 + i * 220, 370, "Pallet", {
            size: 17,
            fill: C.muted,
            anchor: "middle",
          });
        }
        body += text(1240, 445, "Doors", {
          size: 16,
          fill: C.muted,
          anchor: "end",
        });
        // sensor markers
        const mark = (x, y, n, col) => {
          body += `<circle cx="${x}" cy="${y}" r="17" fill="${col}"/>`;
          body += text(x, y + 6, String(n), {
            size: 17,
            weight: 700,
            fill: "#0a1020",
            anchor: "middle",
          });
        };
        mark(245, 625, 1, C.blue);
        mark(1215, 280, 2, C.amber);
        mark(590, 470, 3, C.green);
        // legend
        const legend = [
          [
            1,
            C.blue,
            "Return air sensor",
            "Air near the unit and floor, not product",
          ],
          [2, C.amber, "Logger near the doors", "Reacts fast to door openings"],
          [
            3,
            C.green,
            "Product temperature",
            "Probe, between cases or infrared",
          ],
        ];
        legend.forEach(([n, col, t, s], i) => {
          const y = 270 + i * 130;
          mark(1320, y, n, col);
          body += text(1350, y - 4, t, { size: 19, weight: 700 });
          body += text(1350, y + 24, s, {
            size: 15,
            fill: C.muted,
            maxWidth: 210,
          });
        });
        body += text(
          80,
          720,
          "Product has thermal mass: short air spikes may not reach it, and warm product can stay warm in cold air.",
          { size: 19, fill: C.muted },
        );
        body += text(
          80,
          760,
          "21 CFR 1.908(d): receivers assess food temperature, vehicle ambient temperature and setting, and sensory signs.",
          { size: 17, fill: C.dim },
        );
        return frame({
          kicker: K,
          title: "Where the temperature is measured matters",
          body,
        });
      },
    },
    // 3 ─ Response workflow
    {
      file: "food-temperature-excursion-response-workflow.webp",
      placement: 'H2 "What to Do When a Temperature Excursion Occurs"',
      alt: "Temperature excursion response workflow for food: detect and record the alert, identify the shipment and lot codes, place product on hold, preserve raw readings and check the sensor, establish magnitude and duration and measure product temperature, have a qualified individual assess the food, then document the decision and corrective actions and update the traceability record",
      svg: () => {
        let body = "";
        const steps = [
          ["Detect", "Alert, device, time"],
          ["Identify", "Shipment, pallets, lot codes"],
          ["Hold", "Stop sale and shipment"],
          ["Check data", "Raw readings, sensor, calibration"],
          ["Measure", "Duration, magnitude, product temp"],
          ["Assess", "Qualified individual decides"],
          ["Record", "Decision, cause, corrective action"],
        ];
        steps.forEach(([t, s], i) => {
          const row = i < 4 ? 0 : 1;
          const col = row === 0 ? i : i - 4;
          const x = row === 0 ? 80 + col * 365 : 262 + col * 365;
          const y = row === 0 ? 210 : 520;
          body += box(x, y, 320, 200, {
            kicker: `STEP ${i + 1}`,
            title: t,
            sub: s,
            titleSize: 25,
            subSize: 17,
            top: true,
            accent: i === 5,
          });
          if (row === 0 && col < 3)
            body += arrow(x + 322, y + 100, x + 363, y + 100);
          if (row === 1 && col < 2)
            body += arrow(x + 322, y + 100, x + 363, y + 100);
        });
        body += `<path d="M 1340 414 C 1340 470, 422 460, 422 516" fill="none" stroke="${C.amberSoft}" stroke-width="2.5"/>`;
        body += text(
          80,
          790,
          "A reading that returns to range does not release the product. The qualified assessment does.",
          { size: 19, fill: C.amber },
        );
        return frame({
          kicker: K,
          title: "Excursion response, from alert to record",
          body,
        });
      },
    },
    // 4 ─ Layers
    {
      file: "food-cold-chain-iot-epcis-ledger-layers.webp",
      placement: 'H2 "Where IoT, EPCIS and a Shared Ledger Fit"',
      alt: "Four layers of cold chain temperature evidence: sensors and loggers measure at a point and time; a monitoring platform stores raw readings and routes alerts; EPCIS 2.0 events share temperature summaries tied to lots and locations with a link to raw data; a permissioned ledger keeps tamper-evident fingerprints and signatures across companies. None of them decides whether the food is safe",
      svg: () => {
        let body = "";
        const layers = [
          [
            "Sensor or logger",
            "Measures air or product at a point and time",
            "Cannot measure what it is not near",
          ],
          [
            "Monitoring platform",
            "Stores raw readings, raises and routes alerts",
            "Does not decide whether food is safe",
          ],
          [
            "EPCIS 2.0 events",
            "Temperature summaries tied to lots, with a rawData link",
            "Cannot prove the summary matches reality",
          ],
          [
            "Shared ledger",
            "Fingerprints, signatures and order across companies",
            "Cannot make a wrong reading right",
          ],
        ];
        layers.forEach(([t, does, cant], i) => {
          const y = 180 + i * 140;
          body += rect(80, y, 1440, 115, {
            r: 14,
            fill: i === 3 ? "#1f2033" : C.card,
            stroke: i === 3 ? C.amber : C.stroke,
            sw: i === 3 ? 2 : 1.5,
          });
          body += text(115, y + 66, t, {
            size: 24,
            weight: 700,
            fill: i === 3 ? C.amber : C.text,
          });
          body += text(470, y + 50, "✓  " + does, { size: 19, fill: C.green });
          body += text(470, y + 84, "✕  " + cant, { size: 19, fill: C.red });
        });
        body += text(
          80,
          780,
          "Raw readings, calibration records and the safety assessment stay off-chain.",
          { size: 19, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "What each layer does, and what it cannot do",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-food-cold-chain-temperature-excursions.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How to handle food cold chain temperature excursions: monitoring, investigation and corrective actions",
      svg: () => {
        let body = text(80, 200, "Food cold chain", { size: 54, weight: 700 });
        body += text(80, 266, "temperature excursions", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "Monitoring, investigation and corrective actions",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Hold the lots", "Check the readings", "Qualified decision"].forEach(
          (l, i) => {
            body += pill(80 + i * 300, 390, l, { size: 15, w: 280 });
          },
        );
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
