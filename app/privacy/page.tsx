import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteCopy } from "@/lib/site-copy";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Pronto Capital collects, uses, stores, shares and protects personal data submitted through this website, calculators and enquiry forms.",
  path: "/privacy"
});

const effectiveDate = "18 May 2026";

const privacySections = [
  {
    title: "1. Who we are",
    body: [
      "This Privacy Policy explains how Pronto Capital collects, uses, stores, shares, and protects personal data obtained through this website, online forms, calculators, customer-support channels, and any linked digital application process.",
      // TODO(P0-05): insert verified legal entity name, registration/licence number,
      // Data Protection Officer contact and confirmed customer-care hours.
      "Our current office address and contact details are published on the Contact page of this website."
    ]
  },
  {
    title: "2. Scope",
    body: [
      "This Privacy Policy applies to website visitors, prospective borrowers, customers, guarantors, referees, business representatives, service providers, and any other individuals whose personal data is collected or received through the website or in connection with a digital application journey.",
      "This Privacy Policy should be read together with the Website Terms and Conditions, product pages, key facts documents, application forms, loan contracts, consent notices, and any cookie notice published on the site."
    ]
  },
  {
    title: "3. Personal data we collect",
    body: [
      "Depending on the interaction, Pronto Capital may collect identity data, contact data, demographic data, employment data, business data, financial information, transaction information, collateral information, guarantor information, complaint information, communications data, device and browser data, cookie identifiers, location data, and any documents or images submitted by or on behalf of a user.",
      "Where calculators, contact forms, application forms, live chat, or customer-care channels are used, Pronto Capital may collect the information chosen for submission through those channels."
    ]
  },
  {
    title: "4. How we collect personal data",
    body: [
      "Personal data may be collected directly from users, from forms and uploads on the website, from telephone or messaging interactions, from branch or field interactions linked to a web-generated lead, from credit reference and fraud-prevention sources where lawful, from valuers or other service providers where relevant, and from publicly available or legally accessible sources where permitted.",
      "If cookies, analytics, pixels, or similar technologies are used, those details should also be disclosed in a cookie notice or in the relevant privacy section."
    ]
  },
  {
    title: "5. Purposes of processing",
    body: [
      "Pronto Capital processes personal data to respond to enquiries, assess product suitability, onboard applicants, verify identity, assess affordability, evaluate collateral, prevent fraud, comply with legal and regulatory obligations, manage customer relationships, issue contracts and receipts, collect payments, handle complaints, conduct recoveries, maintain records, improve the website, and protect rights and systems.",
      "Personal data may also be processed for marketing only where an appropriate legal basis exists and users are given the ability to opt out where required."
    ]
  },
  {
    title: "6. Legal basis for processing",
    body: [
      "Personal data will be processed on one or more lawful bases recognised under applicable Uganda data-protection law, including performance of a contract or steps taken at a data subject’s request before entering a contract, compliance with a legal obligation, protection of a legitimate interest not overridden by the data subject’s rights, or consent where consent is required.",
      "Where consent is used, it may be withdrawn subject to any lawful limitation and any processing already undertaken before withdrawal."
    ]
  },
  {
    title: "7. Credit reference, background, and fraud screening",
    body: [
      "In connection with a lending transaction, Pronto Capital may verify the information provided and may use personal data for credit assessment, fraud prevention, anti-money-laundering compliance, sanctions screening, customer due diligence, tracing, and recovery where such processing is lawful.",
      "Where positive or negative credit information is to be shared with a credit reference mechanism or bureau and consent is required, that consent should be obtained before sharing."
    ]
  },
  {
    title: "8. Disclosure and sharing of personal data",
    body: [
      "Personal data may be shared only with persons who need it for the purposes set out in this Privacy Policy, including staff, group entities if any, professional advisers, auditors, regulators, courts or law-enforcement bodies, hosting and technology providers, messaging providers, payment providers, customer-support providers, valuers, insurers, recovery agents, and other service providers, provided that such sharing is lawful and appropriately controlled.",
      "Customer information should not be disclosed to a third party except where the law permits or requires it, where the disclosure is necessary for the transaction, or where the required consent has been given."
    ]
  },
  {
    title: "9. International transfers",
    body: [
      "If any personal data is stored, accessed, backed up, supported, or processed outside Uganda, Pronto Capital should identify the countries involved and implement the safeguards required by law before the transfer takes place."
    ]
  },
  {
    title: "10. Retention",
    body: [
      "Personal data should be retained only for as long as necessary for the purpose for which it was collected, for performance of a contract, for complaint handling, for recovery and litigation, for audit and record-keeping, or as required or permitted by law."
    ]
  },
  {
    title: "11. Security of personal data",
    body: [
      "Pronto Capital should maintain reasonable technical, organisational, and physical security measures designed to protect personal data against accidental or unlawful destruction, loss, alteration, unauthorised disclosure, unauthorised access, or misuse.",
      "These measures may include access controls, role-based permissions, strong authentication, secure backups, logging, vendor controls, secure disposal, staff confidentiality obligations, and incident-management procedures appropriate to the sensitivity of the data handled."
    ]
  },
  {
    title: "12. Your rights",
    body: [
      "Subject to applicable law, data subjects may have the right to request access to personal data held about them, request correction of inaccurate or incomplete information, request deletion where permissible, request restriction of processing in appropriate cases, object to certain processing, and request data portability where applicable.",
      "Data subjects may also object to the use of their personal data for direct marketing. Identity may need to be verified before action is taken on a request."
    ]
  },
  {
    title: "13. Complaints about privacy",
    body: [
      "If a person is dissatisfied with how personal data is handled, they may first complain to Pronto Capital using the privacy complaint channels published on the website.",
      "If the matter is not resolved, the complaint may be escalated to the Personal Data Protection Office or any other competent authority using the current official contact details published by that authority."
    ]
  },
  {
    title: "14. Cookies and similar technologies",
    body: [
      "This website uses optional Google Analytics 4 analytics, loaded through Google Tag Manager, only after a visitor selects “Accept analytics” in the analytics preference control. If analytics is declined or no choice has been made, no analytics or tag manager script is loaded and no analytics events are sent.",
      "The analytics events record page views, product page views, calculator start and completion, clicks on apply and WhatsApp links, and enquiry form start, submission and successful submission. They may include the product identifier or name, the page path and a coarse device class.",
      "Analytics events do not include the name, email address, phone number, message, target amount, repayment period or any other content entered into an enquiry form.",
      "The analytics choice is stored in the browser's local storage so it can be remembered. It can be changed at any time using the “Analytics preferences” link in the footer."
    ]
  },
  {
    title: "15. Children",
    body: [
      "Pronto Capital's lending products are available only to borrowers who meet the legal age and eligibility requirements under Ugandan law, and this website is not directed at children.",
      "If you believe a child has provided personal data through this website, please contact us so that we can review the matter and delete the information where appropriate."
    ]
  },
  {
    title: "16. Marketing communications",
    body: [
      "Where Pronto Capital sends promotional messages by email, SMS, WhatsApp, or similar channels, the message should identify Pronto Capital and provide a simple way to opt out, except where the communication is strictly transactional or service-related."
    ]
  },
  {
    title: "17. Data breaches",
    body: [
      "If a personal data breach occurs, Pronto Capital should assess it promptly and notify affected individuals and relevant authorities where notification is required by law."
    ]
  },
  {
    title: "18. Changes to this Privacy Policy",
    body: [
      "Pronto Capital may update this Privacy Policy from time to time. The latest version should be posted on the website with its effective date."
    ]
  },
  {
    title: "19. Contact us",
    body: [
      // TODO(P0-05): add the named Data Protection Officer and direct privacy contact once confirmed.
      "For privacy questions, access or correction requests, or complaints about how personal data is handled, please use the contact details published on our Contact page, including our email address and Kampala office location.",
      "We will review your request and respond within the timelines required by applicable Uganda data-protection law."
    ]
  }
];

export default async function PrivacyPage() {
  const copy = await getSiteCopy();

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media legal-hero-media">
          <div className="shell page-hero-content">
            <Breadcrumbs
              tone="light"
              items={[
                { name: "Home", path: "/" },
                { name: "Privacy Policy", path: "/privacy" }
              ]}
            />
            <p className="eyebrow eyebrow-light">Privacy policy</p>
            <h1 className="section-title">{copy.privacyHeadline}</h1>
            <p className="lede">{copy.privacyIntro}</p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="panel legal-meta-panel">
            <span className="trust-label">Effective date</span>
            <strong>{effectiveDate}</strong>
            <p className="feature-copy">
              This policy explains how we handle personal data across our website, calculators and
              enquiry forms. Read it together with our{" "}
              <Link href="/terms">website terms and conditions</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell legal-stack">
          {privacySections.map((section) => (
            <article key={section.title} className="panel legal-card">
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="feature-copy">
                  {paragraph}
                </p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
