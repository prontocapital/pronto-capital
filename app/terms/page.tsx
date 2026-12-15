import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getSiteCopy } from "@/lib/site-copy";
import { pageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description:
    "The website terms that govern enquiries, indicative estimates and use of the Pronto Capital website before any lending decision is made.",
  path: "/terms"
});

const effectiveDate = "18 May 2026";

const termsSections = [
  {
    title: "1. About us and regulatory status",
    body: [
      // TODO(P0-05): insert the verified legal entity name, UMRA licence number,
      // licensed physical address and confirmed customer-care hours.
      "This website is operated by Pronto Capital. Our office is located at Block B, 3rd Floor, Forest Mall, Lugogo Bypass, Kampala, Uganda, and our current contact details are published on the Contact page.",
      "Nothing on this website should be interpreted as meaning that Pronto Capital may lawfully lend under a different name or at an unlicensed address. Where there is any inconsistency, the details appearing on the current licence and published regulatory records prevail."
    ]
  },
  {
    title: "2. Acceptance of these website terms",
    body: [
      "By accessing or using this website, submitting an enquiry, downloading any form, or commencing any online application, you agree to these Website Terms and Conditions.",
      "If you do not agree to these Website Terms and Conditions, do not use this website."
    ]
  },
  {
    title: "3. Website content and no automatic approval",
    body: [
      "Product descriptions, indicative estimates, sample instalments, calculators, examples, and turnaround times on this website are for general information only. They do not amount to guaranteed loan approval, an unconditional offer to lend, or financial advice tailored to your circumstances.",
      "Any loan remains subject to know-your-customer checks, affordability assessment, collateral review, valuation, fraud screening, credit reference checks where applicable, internal approval, and execution of a written or electronic loan agreement."
    ]
  },
  {
    title: "4. Product information, pricing, and third-party costs",
    body: [
      "Pronto Capital will disclose current standard interest rates, company fees, and transaction charges clearly and keep that information reasonably updated and available.",
      "Company fees should be separately identified from third-party or pass-through costs. These may include valuation, security registration, search fees, stamp duty, tracking, insurance premiums, caveat charges, or de-caveat charges where applicable.",
      "Where a borrower requests a product or service not covered by standard fees and charges, any additional charges or expenses required before completion of the transaction will be disclosed."
    ]
  },
  {
    title: "5. Mandatory pre-contract disclosures",
    body: [
      "Before any loan is advanced, Pronto Capital will issue a written or electronic lending agreement and related disclosures. The final binding terms appear in that agreement and not only on this website.",
      "Final loan documentation may include the principal amount, interest rate and method of calculation, instalment frequency, payment schedule, total cost of credit, fees and charges, nature of collateral, guarantor obligations, cooling-off rights where available, mode of repayment, early settlement terms, recovery procedures, and the borrower’s right to receive a copy of the contract.",
      "Where information is given orally or where a borrower cannot read or understand written information, Pronto Capital should provide an oral explanation in a language the borrower understands."
    ]
  },
  {
    title: "6. Interest, penalties, and changes to pricing",
    body: [
      "Interest on money-lending transactions will be charged in accordance with Ugandan law and the applicable written lending agreement.",
      "Pronto Capital will not charge compound interest on loans subject to the Tier 4 money-lending framework.",
      "Any default charge or penalty will be applied only as permitted by law and the written loan agreement. Pronto Capital will not vary the terms of a lending contract, including increasing interest rates or charges, except in accordance with law and any required notice, consent, or regulatory process."
    ]
  },
  {
    title: "7. Cooling-off and early settlement",
    body: [
      "Where the law grants a borrower a cooling-off right, the conditions, duration, and method of exercising that right will be stated in the contract and explained before the transaction is concluded.",
      "A borrower who wishes to settle or repay a loan obligation early may do so in accordance with the contract and applicable law. Any early settlement charge, if lawful and applicable, will be disclosed in advance."
    ]
  },
  {
    title: "8. Collateral, guarantees, and recovery",
    body: [
      "Pronto Capital may require collateral, guarantees, or both depending on the product and risk assessment. Where collateral is required, the type of collateral, perfection requirements, custody arrangements, and enforcement rights will be clearly stated in the loan documentation.",
      "Debt recovery should be conducted lawfully, respectfully, and transparently. Pronto Capital should not use threats, violence, obscene or profane language, or unauthorised public shaming or contact with persons who are not party to the loan transaction.",
      "Where a recovery agent is used, the borrower should be given the identity and contact details of that agent before the agent makes contact."
    ]
  },
  {
    title: "9. Credit reference, fraud, and compliance checks",
    body: [
      "By submitting an application or enquiry, you acknowledge that Pronto Capital may verify information provided by you and may, where lawful and applicable, conduct credit reference, anti-fraud, anti-money-laundering, sanctions-screening, identity verification, employer verification, field verification, and collateral checks.",
      "Where the law requires consent before positive or negative credit information is shared with a credit reference mechanism or bureau, that consent should be obtained in the relevant application or loan documents."
    ]
  },
  {
    title: "10. Electronic communications and records",
    body: [
      "You agree that Pronto Capital may communicate with you electronically, including by email, SMS, WhatsApp, customer portal, or other approved channels where you have provided the relevant contact details and such communication is lawful.",
      "Electronic copies of disclosures, consents, receipts, account statements, acknowledgements, and contracts may be used where permitted by law."
    ]
  },
  {
    title: "11. Use of the website",
    body: [
      "You may use this website only for lawful purposes.",
      "You must not interfere with the operation, security, availability, or integrity of the website, attempt unauthorised access, upload malicious code, impersonate another person, submit false information, or misuse the website in any manner that could harm Pronto Capital, other users, or third parties."
    ]
  },
  {
    title: "12. Intellectual property",
    body: [
      "Unless otherwise stated, the website content, branding, layout, text, logos, downloadable forms, and materials belong to Pronto Capital or are used under licence.",
      "You may view, download, and print materials for personal or internal business use in connection with a potential transaction with Pronto Capital, but you must not reproduce, alter, republish, distribute, or commercially exploit the content without written consent."
    ]
  },
  {
    title: "13. Third-party links and tools",
    body: [
      "This website may contain links to third-party sites or may embed third-party tools. Pronto Capital is not responsible for the privacy practices, content, availability, or security of third-party sites or services it does not control.",
      "Where a third-party provider supports application intake, valuation, identity checks, messaging, payments, hosting, analytics, or customer support, that relationship will be governed by contracts with that provider and by the Privacy Policy."
    ]
  },
  {
    title: "14. Complaints and dispute resolution",
    body: [
      "If you have a complaint about products, staff, website disclosures, collections, or privacy practices, you may contact Pronto Capital through the customer-care channels published on this website.",
      "Pronto Capital should operate documented complaint-handling procedures and acknowledge and respond within the timelines set by internal policy and applicable regulatory requirements.",
      "If a complaint is not resolved, it may be escalated to UMRA using the regulator contact details and complaint channels officially published by UMRA."
    ]
  },
  {
    title: "15. Limitation and updates",
    body: [
      "Pronto Capital may update this website and these Terms and Conditions from time to time. The current version should be published on the website with an effective date.",
      "No amendment shall reduce any borrower right that cannot lawfully be excluded or limited under Ugandan law."
    ]
  },
  {
    title: "16. Governing law",
    body: [
      "These Website Terms and Conditions are governed by the laws of Uganda.",
      "Any dispute concerning the website or these Website Terms and Conditions shall be handled in accordance with applicable Ugandan law, without prejudice to any consumer right to complain to a regulator or other competent authority."
    ]
  }
];

export default async function TermsPage() {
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
                { name: "Terms and Conditions", path: "/terms" }
              ]}
            />
            <p className="eyebrow eyebrow-light">Website terms and conditions</p>
            <h1 className="section-title">{copy.termsHeadline}</h1>
            <p className="lede">{copy.termsIntro}</p>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="panel legal-meta-panel">
            <span className="trust-label">Effective date</span>
            <strong>{effectiveDate}</strong>
            <p className="feature-copy">
              These terms explain how information is presented on this website, how indicative
              estimates work, and how visitors should use the site before any lending decision is
              made. See also our{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell legal-stack">
          {termsSections.map((section) => (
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
