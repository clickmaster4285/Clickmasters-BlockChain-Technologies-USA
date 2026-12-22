import {
  C,
  frame,
  box,
  text,
  pill,
  arrow,
  path,
  rect,
  sequence,
} from "../lib.mjs";

// Blog post: /blogs/how-decentralized-identity-works
// Images are written to public/images/blogs/how-decentralized-identity-works/.
// Diagrams only: no vendor logos. The sequence diagram is the article's
// fictional "Calder Engineering" contractor credential example.
const K = "Guide · Decentralized Identity";

export default {
  slug: "blogs/how-decentralized-identity-works",
  contentDir: "blog-how-decentralized-identity-works-seo",
  images: [
    // 1 ─ Hero
    {
      file: "how-decentralized-identity-works-hero.webp",
      placement: "Hero",
      alt: "How decentralized identity works: an issuer signs a verifiable credential, the holder keeps it in a wallet and presents only the claims a verifier asks for, and the verifier checks the issuer's key, the signature, the credential's status and its own trust policy; personal data stays off-chain",
      svg: () => {
        let body = "";
        body += text(80, 200, "How decentralized", { size: 54, weight: 700 });
        body += text(80, 266, "identity works", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          324,
          "DIDs, verifiable credentials and wallet sign-in",
          {
            size: 23,
            fill: C.muted,
          },
        );
        ["Issue", "Hold", "Present", "Verify"].forEach((l, i) => {
          body += pill(80 + i * 172, 384, l, { size: 15, w: 156 });
        });
        body += text(
          80,
          488,
          "A signature proves who issued a claim, not that the claim is true.",
          { size: 19, fill: C.muted },
        );
        body += text(80, 524, "Personal data stays off-chain.", {
          size: 19,
          fill: C.muted,
        });
        // triangle
        body += box(1040, 130, 300, 96, {
          title: "Issuer",
          sub: "Signs the credential",
          titleSize: 22,
          subSize: 15,
        });
        body += box(860, 470, 300, 96, {
          title: "Holder wallet",
          sub: "Stores, selects, presents",
          titleSize: 22,
          subSize: 15,
          accent: true,
        });
        body += box(1220, 470, 300, 96, {
          title: "Verifier",
          sub: "Checks, then decides",
          titleSize: 22,
          subSize: 15,
        });
        body += arrow(1110, 230, 1010, 466, { label: "credential", lx: -40 });
        body += arrow(1164, 518, 1216, 518);
        body += text(1190, 504, "proof", {
          size: 15,
          fill: C.muted,
          anchor: "middle",
          weight: 500,
        });
        body += path(
          [
            [1370, 466],
            [1370, 260],
            [1344, 260],
          ],
          { color: C.muted, dash: "6 6" },
        );
        body += text(1384, 360, "resolve key", {
          size: 14,
          fill: C.muted,
          weight: 500,
        });
        body += text(1384, 380, "check status", {
          size: 14,
          fill: C.muted,
          weight: 500,
        });
        body += box(860, 640, 660, 100, {
          kicker: "SHARED INFRASTRUCTURE",
          title: "DID registry or web domain · status list · trust registry",
          titleSize: 19,
          dash: "6 6",
        });
        return frame({ kicker: K, body });
      },
    },
    // 2 ─ Trust triangle with infrastructure
    {
      file: "decentralized-identity-trust-triangle.webp",
      placement: 'H2 "Issuers, Holders and Verifiers"',
      alt: "Decentralized identity roles: the issuer proofs the person and signs a verifiable credential with a key listed in its DID document; the holder's wallet stores the credential and creates a verifiable presentation bound to the verifier's nonce; the verifier resolves the issuer's DID, verifies signatures, checks the status list and its trust registry, then applies its own access policy. A ledger, if used, holds DID documents, key rotations, status list anchors or a trust registry, never personal data",
      svg: () => {
        let body = "";
        body += box(80, 220, 420, 210, {
          kicker: "ISSUER",
          title: "Proofs the person, signs the claims",
          sub: "Employer, university, government agency, bank. Key listed under assertionMethod in its DID document",
          titleSize: 21,
          subSize: 15,
        });
        body += box(590, 220, 420, 210, {
          kicker: "HOLDER",
          title: "Wallet stores and presents",
          sub: "Chooses which claims to disclose; signs the presentation with its own key, bound to the verifier's nonce",
          titleSize: 21,
          subSize: 15,
          accent: true,
        });
        body += box(1100, 220, 420, 210, {
          kicker: "VERIFIER",
          title: "Checks, then applies policy",
          sub: "Issuer key, signatures, validity dates, status, trusted-issuer list, requested claims, nonce and audience",
          titleSize: 21,
          subSize: 15,
        });
        body += arrow(504, 325, 586, 325, { label: "credential" });
        body += arrow(1014, 325, 1096, 325, { label: "presentation" });
        // infra row
        const infra = [
          ["DID resolution", "Ledger, web domain or self-contained key"],
          ["Status list", "Revoked or suspended bits, fetched by URL"],
          [
            "Trust registry",
            "Which issuers are accepted for which credentials",
          ],
        ];
        infra.forEach(([t, s], i) => {
          const x = 80 + i * 510;
          body += box(x, 560, 420, 110, {
            title: t,
            sub: s,
            titleSize: 20,
            subSize: 15,
            dash: "6 6",
          });
        });
        body += path(
          [
            [1310, 434],
            [1310, 500],
            [290, 500],
            [290, 556],
          ],
          { color: C.muted, dash: "5 5" },
        );
        body += arrow(800, 500, 800, 556, { color: C.muted, dash: "5 5" });
        body += arrow(1310, 500, 1310, 556, { color: C.muted, dash: "5 5" });
        body += text(1322, 490, "verifier looks up", {
          size: 14,
          fill: C.muted,
          weight: 500,
        });
        body += text(
          80,
          740,
          "Where a ledger is used, it holds DID documents, key rotations, status anchors or registry entries. Never personal data.",
          { size: 17, fill: C.muted },
        );
        return frame({
          kicker: K,
          title: "Issuers, holders, verifiers and what they rely on",
          subtitle:
            "The verifier trusts the issuer's process, not the blockchain, for the truth of a claim",
          body,
        });
      },
    },
    // 3 ─ Credential lifecycle
    {
      file: "verifiable-credential-lifecycle.webp",
      placement:
        'H2 "The Credential Lifecycle: Issue, Present, Expire, Revoke"',
      alt: "Verifiable credential lifecycle: identity proofing, issuance with validity dates and a status list index, storage in the holder's wallet, repeated presentations each bound to a fresh nonce, status checks by verifiers, then suspension, revocation or expiry, followed by re-issuance; issuer key rotation keeps old credentials verifiable only if the old key stays resolvable",
      svg: () => {
        let body = "";
        const steps = [
          ["Proof", "Check the person or entity"],
          ["Issue", "Sign claims, dates, status index"],
          ["Store", "Wallet, device-protected"],
          ["Present", "Fresh nonce each time"],
          ["Check status", "Verifier fetches list"],
          ["End", "Expire, suspend, revoke"],
        ];
        steps.forEach(([t, s], i) => {
          const x = 80 + i * 245;
          body += box(x, 250, 215, 130, {
            title: t,
            sub: s,
            titleSize: 21,
            subSize: 15,
            accent: i === 3,
          });
          if (i < steps.length - 1) body += arrow(x + 217, 315, x + 241, 315);
        });
        body += path(
          [
            [1302, 384],
            [1302, 470],
            [187, 470],
            [187, 384],
          ],
          { color: C.muted, dash: "6 6" },
        );
        body += text(745, 460, "Re-issue with new claims or a new key", {
          size: 16,
          fill: C.muted,
          anchor: "middle",
          weight: 500,
        });
        body += path(
          [
            [1042, 214],
            [1042, 180],
            [797, 180],
            [797, 246],
          ],
          { color: C.amberSoft },
        );
        body += text(920, 170, "many presentations, one credential", {
          size: 15,
          fill: C.amber,
          anchor: "middle",
          weight: 600,
        });
        const notes = [
          ["Expiry", "validUntil passes; no network call needed"],
          ["Suspension", "Status bit set; can be cleared later"],
          ["Revocation", "Status bit set permanently"],
          [
            "Issuer key rotation",
            "Old key must stay resolvable for old credentials",
          ],
        ];
        notes.forEach(([t, s], i) => {
          const x = 80 + i * 365;
          body += box(x, 560, 335, 120, {
            title: t,
            sub: s,
            titleSize: 19,
            subSize: 15,
            dash: "6 6",
          });
        });
        body += text(
          80,
          750,
          "Revocation only works if verifiers check status, and if the status list is available when they do.",
          {
            size: 17,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "The verifiable credential lifecycle",
          subtitle:
            "Issuance is one event; verification happens every time the credential is used",
          body,
        });
      },
    },
    // 4 ─ Sequence
    {
      file: "decentralized-identity-hypothetical-sequence.webp",
      placement: 'H2 "A Hypothetical Enterprise Example, Step by Step"',
      alt: "Sequence diagram of the fictional Calder Engineering example: Calder's HR system issues a site-contractor credential to the contractor's wallet; the client's contractor portal requests proof of an active certification with a nonce; the wallet discloses only the requested claims and signs a key-binding proof; the portal resolves Calder's issuer key, verifies signatures, checks the status list and its trusted-issuer list, and grants access by policy; later the credential expires or Calder revokes it and the next check fails",
      svg: () => {
        const parts = [
          { id: "iss", label: "Issuer", sub: "Calder HR system" },
          {
            id: "wal",
            label: "Holder wallet",
            sub: "Contractor's phone",
            accent: true,
          },
          { id: "ver", label: "Verifier", sub: "Client contractor portal" },
          { id: "did", label: "Issuer key", sub: "did:web document" },
          { id: "sl", label: "Status list", sub: "Hosted by Calder" },
        ];
        const msgs = [
          {
            from: "iss",
            to: "wal",
            label: "1–2 · Issue credential → stored in wallet",
          },
          {
            from: "ver",
            to: "wal",
            label: "3 · Request: certification + expiry, nonce",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "wal",
            self: true,
            label: "4 · Disclose 2 claims, sign with holder key",
          },
          {
            from: "wal",
            to: "ver",
            label: "Presentation (selective disclosure)",
          },
          { from: "ver", to: "did", label: "5 · Resolve issuer key" },
          {
            from: "ver",
            to: "sl",
            label: "Check status bit",
            dash: "6 6",
            color: C.muted,
          },
          {
            from: "ver",
            self: true,
            label: "6 · Trusted issuer? Policy met → access",
            color: C.green,
          },
          {
            from: "iss",
            to: "sl",
            label: "7 · Later: revoke (or credential expires)",
            color: C.red,
          },
          {
            from: "ver",
            self: true,
            label: "Next check fails → access refused",
            color: C.red,
          },
        ];
        let body = sequence(parts, msgs, {
          x0: 210,
          x1: 1390,
          y: 190,
          rowH: 52,
          headH: 76,
        });
        body += text(
          80,
          812,
          "Fictional companies · illustrative claims and policy · no personal data on any ledger",
          {
            size: 17,
            fill: C.muted,
          },
        );
        return frame({
          kicker: K,
          title: "Hypothetical flow: a contractor credential",
          body,
        });
      },
    },
    // 5 ─ OG
    {
      file: "og-how-decentralized-identity-works.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "How decentralized identity works: DIDs, verifiable credentials and wallet-based authentication",
      svg: () => {
        let body = text(80, 200, "How decentralized", {
          size: 54,
          weight: 700,
        });
        body += text(80, 266, "identity works", {
          size: 54,
          weight: 700,
          fill: C.amber,
        });
        body += text(
          80,
          326,
          "DIDs, verifiable credentials and wallet sign-in",
          { size: 22, fill: C.muted },
        );
        ["DIDs", "Credentials", "Wallet auth"].forEach((l, i) => {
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
