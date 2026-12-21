import { C, frame, box, text, pill, arrow, rect, timeline } from "../lib.mjs";

// Blog post: /blogs/permissioned-blockchain-governance-hyperledger-fabric
// Images are written to public/images/blogs/permissioned-blockchain-governance-hyperledger-fabric/.
// Diagrams only: no vendor logos. Signature defaults follow the Hyperledger Fabric
// "Updating a channel configuration" documentation.
const K = "Guide · Hyperledger Fabric Governance";
const BLUE = { fill: "rgba(96,165,250,0.14)", color: C.blue };
const GREEN = { fill: "rgba(52,211,153,0.12)", color: C.green };

export default {
  slug: "blogs/permissioned-blockchain-governance-hyperledger-fabric",
  contentDir: "blog-permissioned-blockchain-governance-hyperledger-fabric-seo",
  images: [
    // 1 ─ Hero
    {
      file: "permissioned-blockchain-governance-hero.webp",
      placement: "Hero",
      alt: "Permissioned blockchain governance: a consortium decision recorded in the agreement becomes a channel configuration change, which Fabric accepts only when the required organization admins have signed it",
      svg: () => {
        let body = "";
        body += text(80, 200, "Hyperledger Fabric", {
          size: 50,
          weight: 700,
        });
        body += text(80, 262, "governance", {
          size: 50,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          320,
          "Permissioned membership, identity and change control",
          {
            size: 23,
            fill: C.muted,
          },
        );
        [
          "Who must sign",
          "Onboarding and removal",
          "Certificate revocation",
          "Upgrades and ordering",
        ].forEach((l, i) => {
          body += pill(80 + (i % 2) * 330, 380 + Math.floor(i / 2) * 56, l, {
            size: 15,
            w: 310,
          });
        });
        body += text(
          80,
          560,
          "The agreement decides. The configuration enforces.",
          { size: 19, fill: C.muted },
        );
        body += box(1000, 120, 400, 100, {
          kicker: "CONSORTIUM AGREEMENT",
          title: "Decision approved",
          titleSize: 20,
        });
        body += arrow(1200, 222, 1200, 276);
        body += box(1000, 282, 400, 100, {
          kicker: "CHANNEL CONFIGURATION",
          title: "Config update prepared",
          titleSize: 20,
        });
        body += arrow(1200, 384, 1200, 438);
        body += box(1000, 444, 400, 120, {
          kicker: "POLICY CHECK",
          title: "Required admins have signed?",
          titleSize: 20,
          accent: true,
        });
        body += arrow(1200, 566, 1200, 620, { color: C.green });
        body += pill(1200, 628, "Accepted and recorded on the ledger", {
          size: 15,
          w: 380,
          anchor: "middle",
          ...GREEN,
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Decision rights defaults
    {
      file: "fabric-decision-rights-defaults.webp",
      placement: "Who Must Sign: Mapping Decisions to Fabric Policies",
      alt: "Default Hyperledger Fabric signatures by kind of change: admitting or removing a member, changing access control lists and approving chaincode need a majority of application organization admins; an organization's own admin certificates, anchor peers and revocation list need only that organization's admin; ordering parameters and consenters need a majority of ordering organization admins; channel-wide values need majorities of both",
      svg: () => {
        let body = "";
        const rows = [
          [
            "Admit or remove a member, change ACLs",
            "Majority of application org admins",
            {},
          ],
          [
            "Approve a chaincode definition",
            "Majority of orgs (LifecycleEndorsement)",
            {},
          ],
          [
            "Org's own admin certs, anchor peers, CRL",
            "An admin of that organization only",
            GREEN,
          ],
          [
            "Ordering parameters and consenters",
            "Majority of ordering org admins",
            BLUE,
          ],
          [
            "Orderer addresses, channel-wide values",
            "Majorities of application and ordering admins",
            BLUE,
          ],
        ];
        rows.forEach(([change, signer, col], i) => {
          const y = 200 + i * 112;
          body += box(80, y, 640, 88, {
            title: change,
            titleSize: 19,
            align: "left",
          });
          body += arrow(724, y + 44, 806, y + 44);
          body += pill(812, y + 26, signer, { size: 15, w: 640, ...col });
        });
        body += text(
          80,
          800,
          "Fabric defaults. Replace them with explicit policies wherever the agreement says otherwise.",
          { size: 18, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Who must sign each kind of change, by default",
          body,
        });
      },
    },
    // 3 ─ Governed change procedure
    {
      file: "fabric-governed-change-procedure.webp",
      placement: "Change Control: How a Configuration Update Actually Happens",
      alt: "A governed Fabric configuration change in five steps: request with the configuration diff and the agreement clause that authorizes it, review in a test channel and against the agreement, collect admin signatures, submit and verify the new configuration, and record the request, approvals and configuration block together",
      svg: () => {
        let body = timeline(
          [
            {
              title: "Request",
              sub: "Reason, configuration diff, policy to satisfy, agreement clause",
            },
            {
              title: "Review",
              sub: "Test channel for the diff; governance check against the agreement",
            },
            {
              title: "Collect signatures",
              sub: "Send to every admin and combine, or pass it along",
              accent: true,
            },
            {
              title: "Submit and verify",
              sub: "Pull the new config back and check it",
            },
            {
              title: "Record",
              sub: "Request, approvals and config block kept together",
            },
          ],
          { y: 300, cardH: 200 },
        );
        body += rect(80, 610, 1440, 84, {
          fill: "rgba(96,165,250,0.08)",
          stroke: C.blue,
        });
        body += text(
          800,
          661,
          "Config elements are versioned: an update built from an old config is rejected, so prepare it close to submission.",
          { size: 19, weight: 600, anchor: "middle" },
        );
        return frame({
          kicker: K,
          title: "One governed configuration change",
          body,
        });
      },
    },
    // 4 ─ Membership lifecycle
    {
      file: "fabric-membership-lifecycle.webp",
      placement: "Membership Lifecycle: Onboarding, Revocation and Removal",
      alt: "Membership lifecycle on a Fabric channel: onboarding adds the member's MSP after its agreement and checks are complete; revocation needs the member's CA to publish a revocation list to its nodes' local MSPs and to every channel MSP; removal first updates endorsement policies, settles data retention and removes ordering nodes one at a time, then takes the organization out of the channel",
      svg: () => {
        let body = "";
        const cols = [
          [
            "ONBOARD",
            [
              "Agreement signed, checks passed",
              "Existing admin fetches config",
              "Add MSP to the application group",
              "Majority of admins sign",
              "Peers join; duties go live",
            ],
            GREEN,
          ],
          [
            "REVOKE AN IDENTITY",
            [
              "Member's CA revokes the cert",
              "CA generates the CRL",
              "CRL into its nodes' local MSPs",
              "CRL into every channel MSP",
              "Until then, still accepted there",
            ],
            {},
          ],
          [
            "REMOVE A MEMBER",
            [
              "Update endorsement policies first",
              "Settle data retention",
              "Remove its orderers one at a time",
              "Majority of admins sign removal",
              "Already-held blocks stay with it",
            ],
            { fill: "rgba(248,113,113,0.12)", color: C.red },
          ],
        ];
        cols.forEach(([head, steps, col], c) => {
          const x = 80 + c * 490;
          body += pill(x, 190, head, { size: 15, w: 440, ...col });
          steps.forEach((s, i) => {
            const y = 250 + i * 104;
            body += box(x, y, 440, 80, {
              title: s,
              titleSize: 18,
              accent: i === 3,
            });
            if (i < steps.length - 1)
              body += arrow(x + 220, y + 82, x + 220, y + 100);
          });
        });
        return frame({
          kicker: K,
          title: "Onboarding, revocation and removal",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-permissioned-blockchain-governance-hyperledger-fabric.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Hyperledger Fabric governance: permissioned membership, identity and change control",
      svg: () => {
        let body = text(80, 200, "Hyperledger Fabric", {
          size: 52,
          weight: 700,
        });
        body += text(80, 264, "governance", {
          size: 52,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "Permissioned membership, identity and change control",
          {
            size: 22,
            fill: C.muted,
          },
        );
        ["Who must sign", "Revocation", "Upgrades"].forEach((l, i) => {
          body += pill(80 + i * 320, 390, l, { size: 15, w: 300 });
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
