import Link from "next/link";
import { siteConfig } from "@/config/site";
import { createPageMetadata } from "@/lib/cms/page-metadata";
import { LegalPage, type LegalSection } from "@/components/legal/LegalPage";

// Describes what this site actually does (checked against the code, Dec 2026):
// enquiry forms -> app/actions/sendMail.ts (email via the domain's SMTP
// mailbox + the ClickMasters CRM lead endpoint), Google Tag Manager / Google
// Analytics in app/layout.tsx with conversion events from lib/analytics.ts,
// Google Fonts stylesheet, WhatsApp button (localStorage flag). Update this page whenever those change.
export const generateMetadata = () =>
  createPageMetadata({
    title: "Privacy Policy and Cookies",
    description:
      "How ClickMasters handles personal data on this website: enquiry forms, analytics cookies, server logs, who we share data with and how to contact us.",
    path: "/privacy-policy",
  });

const EMAIL = siteConfig.email;
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: (
      <p>
        This website, clickmastersblockchaintechnologies.com, is operated by
        ClickMasters (“ClickMasters”, “we”, “us”). This policy explains what
        personal data we collect through the website, why, and what you can do
        about it. Contact us about privacy at {mail} or on{" "}
        <a href={`tel:${siteConfig.phone.e164}`}>{siteConfig.phone.display}</a>.
      </p>
    ),
  },
  {
    id: "data-we-collect",
    heading: "Personal data we collect",
    body: (
      <>
        <p>
          <strong>When you send an enquiry.</strong> Our contact and enquiry
          forms collect what you type: your name, email address and message and,
          if you choose to give them, your phone number, company, website and
          the service you are interested in. With the form we also receive the
          page you sent it from, the page you first landed on, the referring
          site and any campaign (UTM) tags in the link you followed, so we know
          which page your question is about. Each enquiry is emailed to our
          sales mailbox and recorded in our customer relationship management
          (CRM) system so the right person can follow it up.
        </p>
        <p>
          <strong>When you call or message us.</strong> If you phone us on{" "}
          {siteConfig.phone.display} or start a WhatsApp chat from the button on
          the site, we receive your phone number and what you tell us. WhatsApp
          is run by WhatsApp LLC (Meta) under its own privacy policy.
        </p>
        <p>
          <strong>When you email us or become a client.</strong> We keep the
          correspondence, business contact details, contracts and invoicing
          records needed to work together.
        </p>
        <p>
          <strong>When you browse the website.</strong> The server that hosts
          this site receives technical information with each request, such as
          your IP address, the page requested, the time and your browser type.
          It is used to deliver pages and keep the site secure.
        </p>
        <p>
          <strong>Analytics.</strong> We use Google Tag Manager to load Google
          Analytics, which uses cookies to count visits and see which pages are
          read and which forms are sent. When you send a form or click the
          phone, email or WhatsApp links, the page records that event (for
          example <code>generate_lead</code> or <code>click_to_call</code>) with
          the page address only, never what you typed. See section 5.
        </p>
        <p>We do not buy personal data or sell the data we collect.</p>
      </>
    ),
  },
  {
    id: "how-we-use-it",
    heading: "How we use it",
    body: (
      <ul>
        <li>to reply to your enquiry and discuss or quote for a project;</li>
        <li>to deliver services and manage our relationship with clients;</li>
        <li>to keep business, tax and accounting records;</li>
        <li>to understand how the website is used and improve it;</li>
        <li>to keep the website secure and to prevent spam and abuse.</li>
      </ul>
    ),
  },
  {
    id: "sharing",
    heading: "Who we share it with",
    body: (
      <>
        <p>We share personal data only where needed to run the business:</p>
        <ul>
          <li>
            our email and website hosting providers, who store and deliver
            enquiry emails and run this site on our behalf;
          </li>
          <li>
            our CRM system, run by ClickMasters, where enquiries are recorded
            for follow-up;
          </li>
          <li>WhatsApp (Meta), if you choose to contact us through it;</li>
          <li>Google, which provides Tag Manager, Analytics and web fonts;</li>
          <li>professional advisers, such as accountants and lawyers;</li>
          <li>authorities, where the law requires it.</li>
        </ul>
        <p>
          Our team and some of these providers may process data outside your
          country.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    heading: "Cookies and similar technologies",
    body: (
      <>
        <p>
          The site itself does not need cookies to work. Google Analytics,
          loaded through Google Tag Manager, sets cookies (such as{" "}
          <code>_ga</code>) to tell visits apart and measure how the site is
          used. Your browser also requests our fonts from Google Fonts, which
          means Google receives your IP address. The WhatsApp button stores a
          small counter in your browser’s local storage so it stops showing its
          notification dot after a couple of visits; it holds no personal data.
        </p>
        <p>
          You can block or delete cookies in your browser settings, or install
          Google’s{" "}
          <a
            href="https://tools.google.com/dlpage/gaoptout"
            rel="noopener noreferrer"
          >
            Analytics opt-out browser add-on
          </a>
          . The site keeps working without them.
        </p>
      </>
    ),
  },
  {
    id: "retention",
    heading: "How long we keep it",
    body: (
      <ul>
        <li>
          Enquiries that do not lead to work: as long as needed to deal with the
          enquiry and any follow-up you ask for.
        </li>
        <li>
          Client, contract and invoicing records: for the relationship and then
          as long as tax, accounting and legal obligations require.
        </li>
        <li>Server logs: a short period for security and troubleshooting.</li>
        <li>
          Analytics data: according to the retention setting in Google
          Analytics.
        </li>
      </ul>
    ),
  },
  {
    id: "your-choices",
    heading: "Your choices and rights",
    body: (
      <p>
        You can ask us what personal data we hold about you, ask us to correct
        or delete it, or ask us to stop contacting you, by emailing {mail}.
        Depending on where you live, for example California or the European
        Economic Area, the law may give you further rights; we will respond to
        requests as the law that applies to you requires. We do not sell or
        share personal data for cross-context behavioral advertising.
      </p>
    ),
  },
  {
    id: "security",
    heading: "How we protect it",
    body: (
      <p>
        The site is served over HTTPS, enquiry emails are sent through an
        authenticated mail server, and access to enquiries is limited to the
        people who need it. No method of transmission or storage is completely
        secure, so please do not send private keys, seed phrases or passwords
        through our forms.
      </p>
    ),
  },
  {
    id: "children",
    heading: "Children",
    body: (
      <p>
        This website is for businesses and is not directed at children under 16.
        We do not knowingly collect their personal data.
      </p>
    ),
  },
  {
    id: "changes",
    heading: "Changes to this policy",
    body: (
      <p>
        We will update this page when our practices change and show the date of
        the latest version at the top. See also our{" "}
        <Link href="/terms">Terms of Use</Link>.
      </p>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      kicker="Legal"
      title="Privacy Policy"
      updated="7 December 2026"
      intro={
        <p>
          We collect only what we need to answer enquiries, work with clients
          and understand how the website is used.
        </p>
      }
      sections={sections}
    />
  );
}
