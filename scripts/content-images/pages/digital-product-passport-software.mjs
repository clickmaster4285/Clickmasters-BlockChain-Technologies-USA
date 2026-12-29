import { C, frame, box, text, pill, arrow } from "../lib.mjs";

// Service page: /services/digital-product-passport-software
// Images are written to public/images/digital-product-passport-software/. Diagrams only.
const K = "Digital Product Passport Software";

const heading = (y, size = 54) =>
  text(80, y, "Digital Product", { size, weight: 700 }) +
  text(80, y + 68, "Passport software", { size, weight: 700, fill: C.amber });

const card = (x, y, w, h, title, sub, accent) =>
  box(x, y, w, h, { title, sub, titleSize: 24, subSize: 17, accent });

export default {
  slug: "digital-product-passport-software",
  contentDir: "digital-product-passport-software-seo",
  images: [
    {
      file: "digital-product-passport-software-hero.webp",
      placement: "Hero",
      alt: "Digital Product Passport software in three steps: ERP, PLM and supplier data goes in, the passport service checks, versions and signs it, and customers, partners and authorities each see their own view",
      svg: () => {
        let body = heading(230);
        body += text(80, 362, "Build, integrate or buy", {
          size: 23,
          fill: C.muted,
        });
        ["ERP and PLM", "Suppliers", "Factory data"].forEach((l, i) => {
          body += pill(80 + i * 200, 530, l, { size: 15, w: 180 });
        });
        body += card(
          900,
          160,
          600,
          130,
          "Product data in",
          "ERP, PLM, factory and suppliers",
        );
        body += card(
          900,
          370,
          600,
          130,
          "Passport service",
          "Checks, versions and signs",
          true,
        );
        body += card(
          900,
          580,
          600,
          130,
          "The right view out",
          "Customers, partners, authorities",
        );
        body += arrow(1200, 290, 1200, 358);
        body += arrow(1200, 500, 1200, 568);
        return frame({ kicker: K, body });
      },
    },
    {
      file: "passport-software-build-integrate-buy.webp",
      placement: 'H2 "Build, Integrate or Buy?"',
      alt: "Three routes to Digital Product Passport software: buy when one brand sells a standard product, integrate when the data sits in several systems, and build when the passport is part of what you sell or many partners write to it; in every route keep your own domain, signing keys and tested export",
      svg: () => {
        let body = "";
        body += card(
          80,
          250,
          430,
          210,
          "Buy",
          "One brand, one standard product, few data sources",
        );
        body += card(
          585,
          250,
          430,
          210,
          "Integrate",
          "A bought service plus custom links to your own systems",
          true,
        );
        body += card(
          1090,
          250,
          430,
          210,
          "Build",
          "The passport is part of what you sell, or many partners write to it",
        );
        body += card(
          80,
          580,
          1440,
          120,
          "Keep in every route",
          "Your QR code domain, your signing keys and a tested export",
        );
        return frame({
          kicker: K,
          title: "Three routes to passport software",
          body,
        });
      },
    },
    {
      file: "og-digital-product-passport-software.webp",
      og: true,
      placement: "OG / social image (1200×630, not rendered on page)",
      alt: "Digital Product Passport software development: build, integrate or buy",
      svg: () => {
        let body = heading(200, 52);
        body += text(80, 334, "Build, integrate or buy", {
          size: 23,
          fill: C.muted,
        });
        ["Data connectors", "Passport service", "Verification"].forEach(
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
