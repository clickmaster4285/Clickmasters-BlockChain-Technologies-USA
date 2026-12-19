import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";
import { company } from "@/config/company";
import { TrackedContactLink } from "@/components/landing/TrackedContactLink";
import { CmsFooterLinks } from "@/components/cms/CmsNavigation";

/**
 * Site-wide footer (used on every page). Every link below is an internal link
 * search engines follow, so keep the lists complete when restyling.
 *
 * The `dark` class stays on <footer>: CmsFooterLinks uses theme tokens
 * (text-foreground, border-border) that resolve to dark-mode colours here.
 *
 * Note: white-alpha colours use bracket values (border-white/[0.08]) on
 * purpose; app/styles.css force-overrides the short forms (border-white/10).
 */

// Footer link columns. Every link is an internal link search engines follow,
// so keep all of them when regrouping. The service links are the 12 core
// service pages — keep in sync with CORE_SERVICES in lib/related-links.ts.
// Hardcoded here because the footer also renders inside client components.
const FOOTER_COLUMNS: {
  title: string;
  links: readonly (readonly [string, string])[];
}[] = [
  {
    title: "Blockchain",
    links: [
      ["Blockchain Development", "/services/blockchain-development-services"],
      ["Smart Contract Development", "/services/smart-contract-development"],
      ["Enterprise Blockchain", "/services/enterprise-blockchain-solutions"],
      ["Blockchain Consulting", "/services/blockchain-consulting"],
      ["DeFi Development", "/services/defi-development-company"],
      ["Web3 Development", "/services/web3-development-company"],
      ["Blockchain Engineering", "/services/blockchain-engineering"],
      ["Advisory & Security", "/services/blockchain-advisory-security"],
    ],
  },
  {
    title: "Digital Assets",
    links: [
      ["NFT Development", "/services/nft-development-company"],
      ["Crypto Wallet Development", "/services/crypto-wallet-development"],
      ["Crypto Exchange Development", "/services/crypto-exchange-development"],
      ["Asset Tokenization", "/services/asset-tokenization-platform"],
      ["GameFi Development", "/services/gamefi-development-company"],
      [
        "Crypto Payment Gateway",
        "/services/crypto-payment-gateway-development",
      ],
      ["Web3 & Digital Assets", "/services/web3-digital-assets"],
    ],
  },
  {
    title: "Explore",
    links: [
      ["All Services", "/services"],
      ["Industries", "/industries"],
      ["Technologies", "/technologies"],
      ["Locations", "/locations"],
      ["Hire Developers", "/hire"],
      ["Partners", "/partners"],
      ["By Business Type", "/services/blockchain-development-for-businesses"],
      ["Project Planning", "/services/blockchain-project-planning"],
    ],
  },
  {
    title: "Learn",
    links: [
      ["How-To Guides", "/howto"],
      ["Comparisons", "/comparison"],
      ["Case Studies", "/case-studies"],
      ["Portfolio", "/portfolio"],
      ["Cost Guides", "/cost"],
      ["Development Process", "/process"],
      ["Glossary", "/glossary"],
      ["Insights", "/resources/blockchain-insights"],
      ["Reference Library", "/resources/blockchain-reference-library"],
    ],
  },
  {
    title: "Resources",
    links: [
      ["Calculators", "/calculators"],
      ["Tools", "/tools"],
      ["Templates", "/templates"],
      ["Resources", "/resources"],
      ["Content Library", "/services/resources/blockchain-content-library"],
      ["Best-Of Lists", "/listicles"],
      ["FAQs", "/faqs"],
      ["News", "/news"],
      ["Decision Toolkit", "/resources/blockchain-decision-toolkit"],
    ],
  },
  {
    title: "Company",
    links: [
      ["Solution", "/solution"],
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Why ClickMasters", "/services/clickmasters-difference"],
      ["Quality & Outcomes", "/services/blockchain-quality-outcomes"],
    ],
  },
];

const EMAIL = siteConfig.email;

// The header's mega-menu panels mount on hover (their markup would add about
// 129 KB to every page), so the pillar hubs its headings point to are linked
// here too, keeping the menu's structure in every page's HTML.
const linkCls = "ft-link";
const headingCls = "text-xs font-bold uppercase tracking-[0.16em] text-white";

export function Footer() {
  return (
    <footer className="dark relative overflow-hidden bg-[#070b16] text-slate-300">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-amber-500/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-40 h-120 w-120 rounded-full bg-amber-500/[0.07] blur-[130px]"
      />

      <div className="site-container relative px-6 pt-16 pb-10 md:pt-20">
        {/* Top: brand + contact */}
        <div className="flex flex-col gap-10 border-b border-white/[0.08] pb-12 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-md">
            <Link
              href="/"
              prefetch={false}
              aria-label="ClickMasters home"
              className="inline-block"
            >
              <Image
                src="/media/logo-blockchain-white-orange.webp"
                alt="ClickMasters"
                width={170}
                height={45}
                className="h-10 w-auto"
              />
            </Link>
            <p className="mt-5 text-[15px] leading-7 text-slate-400">
              Blockchain &amp; Web3 development company. Engineering
              decentralized infrastructure for founders, protocols and
              enterprises.
            </p>
            <TrackedContactLink
              href={`tel:${siteConfig.phone.e164}`}
              event="click_to_call"
              location="footer"
              className="group mt-5 flex w-fit items-center gap-2.5 text-sm font-medium text-slate-200 outline-none transition-colors hover:text-amber-300 focus-visible:text-amber-300"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-amber-400 ring-1 ring-white/[0.1]">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              {siteConfig.phone.display}
            </TrackedContactLink>
            <TrackedContactLink
              href={`mailto:${EMAIL}`}
              event="click_to_email"
              location="footer"
              className="group mt-3 inline-flex items-center gap-2.5 text-sm font-medium text-slate-200 outline-none transition-colors hover:text-amber-300 focus-visible:text-amber-300"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-amber-400 ring-1 ring-white/[0.1]">
                <Mail className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-[13px] sm:text-sm">
                sales@
                <wbr />
                clickmastersblockchaintechnologies.com
              </span>
            </TrackedContactLink>
            <address className="mt-3 flex items-start gap-2.5 text-sm font-medium not-italic text-slate-300">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-amber-400 ring-1 ring-white/[0.1]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="pt-1.5 text-[13px] leading-5 sm:text-sm">
                {company.officeAddress.value.display}
              </span>
            </address>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-amber-base px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(217,119,6,0.8)] outline-none transition-all hover:-translate-y-0.5 hover:bg-amber-dim focus-visible:ring-2 focus-visible:ring-amber-300"
            >
              Start a conversation
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Link columns */}
        <nav
          aria-label="Footer"
          className="grid grid-cols-2 gap-x-8 gap-y-10 pt-12 md:grid-cols-3 lg:grid-cols-6"
        >
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title}>
              <p className={headingCls}>{col.title}</p>
              <ul className="mt-5 space-y-3">
                {col.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className={linkCls}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <CmsFooterLinks />

        {/* Group context (owner-confirmed 19 Dec 2026): this site is the
            blockchain practice of ClickMasters; the sister practices have
            their own sites and services. */}
        <p className="mt-12 max-w-3xl text-xs leading-6 text-slate-500">
          ClickMasters Blockchain Technologies is the blockchain practice of{" "}
          <a
            href={company.parentOrganization.value.url}
            className="text-slate-400 underline-offset-4 hover:text-white hover:underline"
          >
            ClickMasters
          </a>
          . Sister practices:{" "}
          {company.sisterPractices.map((p, i) => (
            <span key={p.url}>
              {i > 0 ? "; " : ""}
              <a
                href={p.url}
                className="text-slate-400 underline-offset-4 hover:text-white hover:underline"
              >
                {p.name}
              </a>{" "}
              ({p.focus})
            </span>
          ))}
          .
        </p>

        {/* Bottom bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-slate-500 md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <p>
              © {new Date().getFullYear()} ClickMasters. All rights reserved.
            </p>
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms of Use
            </Link>
          </div>
          <p className="font-mono uppercase tracking-[0.18em]">
            Beyond the code — beyond the chain
          </p>
        </div>
      </div>
    </footer>
  );
}
