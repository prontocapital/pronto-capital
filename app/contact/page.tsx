import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryForm } from "@/components/enquiry-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteCopy } from "@/lib/site-copy";
import { pageMetadata } from "@/lib/seo";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  OFFICE_HOURS_DISPLAY,
  WHATSAPP_NUMBER_DISPLAY,
  WHATSAPP_URL
} from "@/lib/contact";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Contact Us — Kampala Office and Loan Enquiries",
  description:
    "Contact Pronto Capital in Kampala for logbook-secured loan enquiries. Visit us at Forest Mall, Lugogo Bypass, call the office line, or send a short enquiry online.",
  path: "/contact"
});

const contactSteps = [
  "Choose the loan type that best matches your need.",
  "Work out an estimate and repayment direction using the calculator.",
  "Prepare your logbook details and the supporting documents required for review.",
  "Send an enquiry so the team can guide the next step."
];

type ContactNote = {
  title: string;
  body: string;
  href?: string;
  external?: boolean;
  analyticsEvent?: string;
  analyticsPlacement?: string;
};

export default async function ContactPage() {
  const copy = await getSiteCopy();
  const contactNotes: ContactNote[] = [
    {
      title: "Email",
      body: copy.contactEmail,
      href: `mailto:${copy.contactEmail}?subject=Pronto%20Capital%20loan%20enquiry`
    },
    {
      title: "Office line (calls only)",
      body: CONTACT_PHONE_DISPLAY,
      href: `tel:${CONTACT_PHONE_TEL}`
    },
    {
      title: "WhatsApp (chat only)",
      body: WHATSAPP_NUMBER_DISPLAY,
      href: WHATSAPP_URL,
      external: true,
      analyticsEvent: "click_whatsapp",
      analyticsPlacement: "contact-page"
    },
    {
      title: "Working hours",
      body: OFFICE_HOURS_DISPLAY.join(" · ")
    },
    {
      title: "Physical address",
      body: "Block B, 3rd Floor, Forest Mall, Lugogo Bypass, Kampala"
    },
    {
      title: "Best first step",
      body: "Start with the calculator so your enquiry already includes a likely amount and repayment period."
    },
    {
      title: "What to remember",
      body: "All estimates are indicative. Final terms depend on review, affordability, valuation, documentation, and approval."
    }
  ];

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media contact-hero-media">
          <div className="shell page-hero-content">
            <Breadcrumbs
              tone="light"
              items={[
                { name: "Home", path: "/" },
                { name: "Contact", path: "/contact" }
              ]}
            />
            <p className="eyebrow eyebrow-light">Contact Pronto Capital</p>
            <h1 className="section-title">{copy.contactHeroHeadline}</h1>
            <p className="lede">{copy.contactHeroBody}</p>
            <div className="hero-actions">
              <Link className="button" href="/#calculator">
                Start with a repayment estimate
              </Link>
              <a className="button-ghost" href="#enquiry-form">
                Send Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell split-panel">
          <div className="panel panel-brand guided-steps-panel">
            <p className="eyebrow">How to prepare</p>
            <h2 className="section-title">A better enquiry starts with a little context.</h2>
            <ol className="process-list guided-steps-list">
              {contactSteps.map((step, index) => (
                <li key={step}>
                  <span className="guided-step-number">{String(index + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="contact-checklist">
            {contactNotes.map((item) => (
              <div key={item.title} className="panel contact-item contact-text-item">
                <span className="trust-label">{item.title}</span>
                {item.href ? (
                  <a
                    href={item.href}
                    {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                    {...(item.analyticsEvent
                      ? {
                          "data-analytics-event": item.analyticsEvent,
                          "data-analytics-placement": item.analyticsPlacement
                        }
                      : {})}
                  >
                    {item.body}
                  </a>
                ) : (
                  <strong>{item.body}</strong>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-tight" id="enquiry-form">
        <div className="shell">
          <EnquiryForm
            context="contact-page"
            title="Send your enquiry to Pronto Capital"
            intro="Complete this short form and the Pronto team can follow up with the right next step for your lending need."
          />
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="panel contact-panel">
            <div className="contact-layout">
              <div>
                <p className="eyebrow">Before approval</p>
                <h2 className="section-title">Estimates help you plan. Review determines the final answer.</h2>
                <p className="lede">
                  Pronto Capital aims to keep the first interaction easy to understand, but every
                  facility still moves through review, valuation, affordability checks, and
                  documentation before final approval can be confirmed.
                </p>
              </div>
              <div className="contact-checklist">
                <div className="contact-item contact-text-item">
                  <span className="trust-label">Common security</span>
                  <strong>Most published products are supported by a motor vehicle logbook.</strong>
                </div>
                <div className="contact-item contact-text-item">
                  <span className="trust-label">Urgent timeline</span>
                  <strong>Emergency requests can move within 12 hours on a complete file.</strong>
                </div>
                <div className="contact-item contact-text-item">
                  <span className="trust-label">Ongoing clarity</span>
                  <strong>Indicative figures, charges, and repayment direction are shown early to support planning.</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
