"use server";

import { createRequire } from "node:module";

type NodemailerModule = {
  createTransport: (
    options:
      | { direct: boolean; host: string; port: number }
      | {
          host: string;
          port: number;
          secure: boolean;
          auth: { user: string; pass: string };
        },
  ) => {
    sendMail: (message: {
      from: string;
      to: string;
      replyTo: string;
      subject: string;
      text: string;
    }) => Promise<unknown>;
  };
};

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  message?: unknown;
  website?: unknown;
  service?: unknown;
  landingPage?: unknown;
  referrer?: unknown;
  utm_source?: unknown;
  utm_medium?: unknown;
  utm_campaign?: unknown;
  utm_term?: unknown;
  utm_content?: unknown;
  /** Hidden honeypot field. Real visitors never fill it in. */
  honeypot?: unknown;
  /** Optional context, added to the lead message on the server. */
  company?: unknown;
  enquiryType?: unknown;
  sourcePage?: unknown;
};

type SendMailResult = {
  ok: boolean;
  error?: string;
};

const require = createRequire(import.meta.url);
const nodemailer = require("nodemailer") as NodemailerModule;

function clean(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function textLine(label: string, value: string) {
  return value ? `${label}: ${value}` : null;
}

/**
 * Every enquiry form on the site is emailed here. CONTACT_RECEIVER_EMAIL can
 * override it (e.g. for testing), but the default is the sales inbox.
 */
const DEFAULT_RECEIVER = "sales@clickmastersblockchaintechnologies.com";

/**
 * Mail is sent through the domain's own authenticated SMTP server (the
 * mailbox is hosted on Hostinger, see the domain's MX records). Authenticated
 * sending is what makes mail actually arrive: direct port-25 delivery is
 * blocked by most hosts and fails SPF/DKIM checks.
 *
 * Required env: SMTP_PASS (the mailbox password).
 * Optional env: SMTP_HOST, SMTP_PORT, SMTP_SECURE, SMTP_USER, SMTP_FROM.
 */
function createMailTransport(receiverEmail: string) {
  const pass = process.env.SMTP_PASS;
  if (!pass) {
    console.error(
      "SMTP_PASS is not set: falling back to direct MX delivery, which is often blocked or marked as spam. Set SMTP_PASS (and SMTP_USER if it isn't the receiver mailbox).",
    );
    return {
      transporter: nodemailer.createTransport({
        direct: true,
        host: "localhost",
        port: 25,
      }),
      from: receiverEmail,
    };
  }
  const port = Number(process.env.SMTP_PORT || 465);
  const user = process.env.SMTP_USER || receiverEmail;
  return {
    transporter: nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.hostinger.com",
      port,
      // 465 = implicit TLS; 587 = STARTTLS (secure: false)
      secure: process.env.SMTP_SECURE
        ? process.env.SMTP_SECURE === "true"
        : port === 465,
      auth: { user, pass },
    }),
    // The From address must be the authenticated mailbox or the server rejects it.
    from: process.env.SMTP_FROM || `ClickMasters Website <${user}>`,
  };
}

const CRM_LEAD_ENDPOINT =
  process.env.CRM_LEAD_ENDPOINT ||
  "https://apierp.clickmasters.pk/public/web-leads";

type CrmLead = {
  name: string;
  email: string;
  phone: string;
  company: string;
  message: string;
  website: string;
  service: string;
  landingPage: string;
  referrer: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
};

/** Site domain sent with every lead (the ERP's web-lead website config). */
const LEAD_WEBSITE = "clickmastersblockchaintechnologies.com";

/**
 * Web-lead key for this website in the ERP ("Website configurations").
 * Server-only: read from `Email_Configuration` in the environment and never
 * sent to the browser.
 */
function websiteKey() {
  return (process.env.Email_Configuration || "").trim();
}

/** Fills a missing UTM value from the landing page's query string. */
function utmFrom(landingPage: string, key: string, value: string) {
  if (value) return value;
  try {
    return new URL(landingPage).searchParams.get(key)?.trim() ?? "";
  } catch {
    return "";
  }
}

async function submitLeadToCrm(lead: CrmLead): Promise<boolean> {
  const key = websiteKey();
  if (!key) {
    console.error(
      "Email_Configuration (web-lead key) is not set: lead not sent to the ERP.",
    );
    return false;
  }
  try {
    const response = await fetch(CRM_LEAD_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Website-Key": key,
      },
      body: JSON.stringify(lead),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");

      console.error(
        `CRM lead submission failed (${response.status}): ${detail}`,
      );

      return false;
    }

    return true;
  } catch (error) {
    console.error("CRM lead submission failed:", error);

    return false;
  }
}

export async function sendContactMail(
  payload: ContactPayload,
): Promise<SendMailResult> {
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL || DEFAULT_RECEIVER;

  // Spam control: automated submissions that fill the hidden field are
  // rejected without creating a lead. It never reports success.
  if (clean(payload.honeypot)) {
    return {
      ok: false,
      error: "Unable to submit your message.",
    };
  }

  const name = clean(payload.name);
  const email = clean(payload.email);
  const phone = clean(payload.phone);
  const rawMessage = clean(payload.message);
  const company = clean(payload.company);
  const enquiryType = clean(payload.enquiryType);
  const sourcePage = clean(payload.sourcePage);
  const website = clean(payload.website);
  const service = clean(payload.service);
  const landingPage = clean(payload.landingPage);
  const referrer = clean(payload.referrer);
  const utmSource = clean(payload.utm_source);
  const utmMedium = clean(payload.utm_medium);
  const utmCampaign = clean(payload.utm_campaign);
  const utmTerm = clean(payload.utm_term);
  const utmContent = clean(payload.utm_content);

  if (!name || !email || !rawMessage) {
    return {
      ok: false,
      error: "Name, email, and message are required.",
    };
  }

  // Context is added after validation so an empty message is still rejected.
  const contextLines = [
    textLine("Enquiry type", enquiryType),
    textLine("Source page", sourcePage),
    textLine("Company", company),
  ].filter((line): line is string => line !== null);

  const message = contextLines.length
    ? `${contextLines.join("\n")}\n\n${rawMessage}`
    : rawMessage;

  if (!isValidEmail(email)) {
    return {
      ok: false,
      error: "Please enter a valid email address.",
    };
  }

  try {
    const crmSubmitted = await submitLeadToCrm({
      name,
      email,
      phone,
      company,
      message,
      website: website || LEAD_WEBSITE,
      // Forms without a service (cost estimate, resource signup) fall back to
      // their enquiry type, so the ERP still knows what the lead asked for.
      service: service || enquiryType || "Blockchain Development",
      landingPage,
      referrer,
      utm_source: utmFrom(landingPage, "utm_source", utmSource),
      utm_medium: utmFrom(landingPage, "utm_medium", utmMedium),
      utm_campaign: utmFrom(landingPage, "utm_campaign", utmCampaign),
      utm_term: utmFrom(landingPage, "utm_term", utmTerm),
      utm_content: utmFrom(landingPage, "utm_content", utmContent),
    });

    let emailSent = false;
    try {
      const { transporter, from } = createMailTransport(receiverEmail);

      const text = [
        "New contact form submission",
        "",
        textLine("Name", name),
        textLine("Email", email),
        textLine("Phone", phone),
        textLine("Service", service),
        textLine("Website", website),
        "",
        "Message:",
        message,
        "",
        "Submission context:",
        textLine("Landing Page", landingPage),
        textLine("Referrer", referrer),
        textLine("UTM Source", utmSource),
        textLine("UTM Medium", utmMedium),
        textLine("UTM Campaign", utmCampaign),
        textLine("UTM Term", utmTerm),
        textLine("UTM Content", utmContent),
      ]
        .filter((line) => line !== null)
        .join("\n");

      await transporter.sendMail({
        from,
        to: receiverEmail,
        replyTo: email,
        subject: `New ${enquiryType ? `${enquiryType} ` : ""}enquiry from ${name}${
          sourcePage ? ` (${sourcePage})` : ""
        }`,
        text,
      });
      emailSent = true;
    } catch (error) {
      console.error("Contact email failed to send:", error);
    }

    // The visitor sees success if the lead reached the inbox or the CRM.
    if (!emailSent && !crmSubmitted) {
      return {
        ok: false,
        error: "Unable to submit your message.",
      };
    }

    return { ok: true };
  } catch (error) {
    console.error("Contact form submission failed:", error);

    return {
      ok: false,
      error: "Unable to submit your message.",
    };
  }
}
