import { C, frame, box, text, pill, rect, arrow, numCircle } from "../lib.mjs";

const K = "Crypto Exchange KYC";

export default {
  slug: "crypto-exchange-kyc-aml",
  contentDir: "crypto-exchange-kyc-aml-seo",
  images: [
    // 1 ─ Hero
    {
      file: "crypto-exchange-kyc-onboarding-hub.webp",
      placement: "Hero",
      alt: "Crypto exchange KYC onboarding in four parts: identity verification with an ID document, selfie and liveness check; KYB for business accounts with owners and controllers verified; verification tiers and limits set by the exchange's compliance officer; and an evidence store with retention set per data class; verified customers are then handed to transaction monitoring",
      svg: () => {
        let body = "";
        body += text(80, 236, "Know who is on", { size: 50, weight: 700 });
        body += text(80, 296, "your exchange", { size: 50, weight: 700, fill: C.amber });
        body += text(80, 352, "Identity checks, KYB, risk tiers and evidence,\nbuilt into onboarding. Your compliance officer\nowns every decision on a customer.", { size: 20, fill: C.muted, lh: 29 });
        ["Since 2014", "1,000+ projects", "You own code + data"].forEach((l, i) => {
          body += pill(80, 480 + i * 56, l, { size: 15, w: 280 });
        });
        const b = [
          ["Identity verification", "ID document · selfie · liveness"],
          ["KYB", "Owners, controllers, users"],
          ["Risk tiers", "Limits your officer sets"],
          ["Evidence store", "Retention per data class"],
        ];
        b.forEach(([t, s], i) => {
          const x = 720 + (i % 2) * 420;
          const y = 200 + Math.floor(i / 2) * 200;
          body += box(x, y, 390, 170, { title: t, sub: s, titleSize: 24, subSize: 18, accent: i === 0 });
        });
        body += text(720, 640, "Then: hand-off to transaction monitoring (AML)", { size: 18, fill: C.muted });
        body += text(720, 676, "Rules: 31 CFR 1022.210, 1010.430 · 23 NYCRR 200.15", { size: 16, fill: C.dim });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Onboarding flow
    {
      file: "crypto-exchange-kyc-onboarding-flow.webp",
      heading: "The Onboarding Flow, Step by Step",
      placement: 'H2 "The Onboarding Flow, Step by Step"',
      alt: "Crypto exchange onboarding flow in eight stages: account and consent including consent before face data is captured; identity data; ID document check; selfie and liveness with presentation attack and injected video detection; database checks; sanctions and PEP name screening where a fuzzy match goes to an analyst; risk rating and decision, with automatic approval only inside rules the compliance officer approved and everything else in a review queue; hand-off of the approved profile to transaction monitoring; profile changes, expired documents and alerts send the customer back for re-verification",
      svg: () => {
        let body = "";
        const steps = [
          ["Account + consent", "Device signals,\nnotices, consent\nbefore face data"],
          ["Identity data", "Name, date of birth,\naddress, ID number"],
          ["Document check", "Authenticity,\nMRZ, chip read\nwhere supported"],
          ["Selfie + liveness", "Face match, replay\nand injection\ndetection"],
          ["Data checks", "Databases and\nregistries, if your\nprogram uses them"],
          ["Name screening", "OFAC and PEP lists;\nfuzzy match goes\nto an analyst"],
          ["Risk + decision", "Auto-approve only\ninside approved rules;\nelse review queue"],
          ["Hand-off", "Profile + risk rating\nto transaction\nmonitoring"],
        ];
        const w = 320, gap = 46;
        steps.forEach(([t, s], i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 80 + col * (w + gap);
          const y = 250 + row * 270;
          body += numCircle(x + 30, y - 30, i + 1);
          body += box(x, y, w, 190, { title: t, sub: s, titleSize: 23, subSize: 17, top: true, accent: i === 6 });
          if (col < 3) body += arrow(x + w + 4, y + 95, x + w + gap - 4, y + 95);
        });
        body += text(80, 800, "Re-verification: name or address change, expired document, new withdrawal method or a monitoring alert sends the customer back.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Eight stages, in order, every result recorded", body });
      },
    },
    // 3 ─ Tiers
    {
      file: "crypto-exchange-kyc-verification-tiers.webp",
      heading: "Verification Tiers Your Compliance Officer Sets",
      placement: 'H2 "Verification Tiers Your Compliance Officer Sets"',
      alt: "Example verification tier pattern for a crypto exchange: registered users with email or phone and device signals can explore but not deposit; verified individuals with identity data, document, selfie, liveness and name screening can deposit, trade and withdraw within limits the compliance officer sets; enhanced customers add proof of address, source of funds and expected activity for higher limits and fiat rails; business accounts go through KYB on owners, controllers and authorized users; limits are configuration owned by compliance with a change history, and a step-up check pauses the action that triggered it",
      svg: () => {
        let body = "";
        const tiers = [
          ["Registered", "Email or phone,\ndevice signals", "Explore only;\nno deposits"],
          ["Verified", "ID, selfie, liveness,\nname screening", "Deposit, trade,\nwithdraw within limits"],
          ["Enhanced", "Address, source of\nfunds, expected activity", "Higher limits,\nfiat rails"],
          ["Business (KYB)", "Entity, owners,\ncontrollers, users", "Business account\nfeatures"],
        ];
        const w = 330, gap = 30;
        tiers.forEach(([t, ev, un], i) => {
          const x = 80 + i * (w + gap);
          const y = 220 + (3 - Math.min(i, 2)) * 0;
          body += rect(x, y, w, 400, { r: 14, stroke: i === 1 ? C.amber : C.stroke, fill: i === 1 ? "#1f2033" : C.card });
          body += text(x + 24, y + 50, t, { size: 26, weight: 700, fill: i === 1 ? C.amber : C.text });
          body += text(x + 24, y + 104, "EVIDENCE", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 24, y + 136, ev, { size: 18, fill: C.text, lh: 26 });
          body += text(x + 24, y + 236, "MIGHT UNLOCK", { size: 13, weight: 700, fill: C.amber, ls: 2 });
          body += text(x + 24, y + 268, un, { size: 18, fill: C.text, lh: 26 });
          if (i < 2) body += arrow(x + w + 2, y + 200, x + w + gap - 2, y + 200);
        });
        body += rect(80, 660, 1440, 120, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 706, "No federal rule sets standard tier limits. Your compliance officer sets them; we ship no defaults.", { size: 19, weight: 600, fill: C.text });
        body += text(110, 746, "Limits are configuration with a change history. A step-up check pauses the action that triggered it.", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Verification tiers: an example pattern", body });
      },
    },
    // 4 ─ Architecture
    {
      file: "crypto-exchange-kyc-integration-architecture.webp",
      heading: "How the KYC Integration Is Built",
      placement: 'H2 "How the KYC Integration Is Built"',
      alt: "Crypto exchange KYC integration architecture: the exchange app starts a verification session in a provider-neutral orchestrator; provider adapters connect to one or more identity verification providers whose callbacks arrive at a webhook receiver that verifies signatures, rejects replays, processes each event once and confirms results through the provider's API; decision rules approved by the compliance officer approve, decline or send cases to a review console where overrides need a reason; an evidence store keeps documents, results and decisions with retention per data class; the customer profile service passes the verified profile and risk rating to transaction monitoring; if a provider is down, applications queue and nothing is approved by default",
      svg: () => {
        let body = "";
        body += box(80, 330, 230, 120, { title: "Exchange app", sub: "Sign-up, step-up", titleSize: 21, subSize: 16 });
        body += arrow(310, 390, 370, 390);
        body += box(380, 290, 300, 200, { kicker: "YOUR RULES", title: "Verification orchestrator", sub: "Provider-neutral\nstate machine", titleSize: 22, subSize: 16, accent: true });
        // Providers
        body += arrow(530, 290, 530, 240, { color: C.muted });
        body += box(380, 150, 300, 90, { title: "Provider adapters", sub: "One internal format", titleSize: 20, subSize: 15 });
        body += arrow(680, 195, 740, 195);
        body += box(750, 150, 330, 90, { title: "Identity providers", sub: "Your contracts, your accounts", titleSize: 20, subSize: 15, dash: "6 5" });
        body += arrow(915, 240, 915, 290);
        body += box(750, 290, 330, 200, { title: "Webhook receiver", sub: "Verify signature\nReject replays\nProcess each event once\nConfirm via provider API", titleSize: 21, subSize: 15 });
        body += arrow(750, 420, 690, 420, { color: C.muted });
        // Decision and review
        body += arrow(530, 490, 530, 550);
        body += box(380, 560, 300, 110, { title: "Decision rules", sub: "Versioned, approved by compliance", titleSize: 20, subSize: 15 });
        body += arrow(680, 615, 740, 615);
        body += box(750, 560, 330, 110, { title: "Review console", sub: "Overrides need a reason", titleSize: 20, subSize: 15 });
        // Outputs
        body += arrow(1080, 390, 1150, 390, { color: C.muted });
        body += box(1160, 290, 360, 200, { title: "Evidence store", sub: "Documents, results, decisions\nAppend-only logs\nRetention per data class", titleSize: 22, subSize: 15 });
        body += arrow(1080, 615, 1150, 615);
        body += box(1160, 560, 360, 110, { title: "Customer profile", sub: "Risk rating → monitoring (AML)", titleSize: 20, subSize: 15, accent: true });
        body += rect(80, 720, 1440, 64, { r: 12, stroke: C.stroke, fill: C.bg2 });
        body += text(110, 760, "Provider down: applications queue, nothing is approved by default · Switch providers without re-onboarding everyone", { size: 18, fill: C.muted });
        return frame({ kicker: K, title: "Your state machine, providers behind adapters", body });
      },
    },
    // 5 ─ OG
    {
      file: "og-crypto-exchange-kyc-aml.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Crypto exchange KYC integration: identity verification, liveness, KYB and verification tiers",
      svg: () => {
        let body = text(80, 220, "Crypto Exchange", { size: 54, weight: 700 });
        body += text(80, 286, "KYC Integration", { size: 54, weight: 700, fill: C.amber });
        body += text(80, 342, "Identity verification and onboarding systems", { size: 22, fill: C.muted });
        ["ID + liveness", "Deepfake checks", "KYB owners", "Risk tiers", "Evidence trail"].forEach((l, i) => {
          body += pill(80 + (i % 3) * 300, 400 + Math.floor(i / 3) * 52, l, { size: 15, w: 280 });
        });
        return frame({ w: 1200, h: 630, kicker: "ClickMasters Blockchain", body });
      },
    },
  ],
};
