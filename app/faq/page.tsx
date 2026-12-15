import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { getFaqItems } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";
import { faqSchema } from "@/lib/structured-data";

export const revalidate = 3600;

export const metadata = pageMetadata({
  title: "Loan FAQs — Documents, Repayment and Eligibility",
  description:
    "Answers to common questions about logbook-secured loans in Uganda: required documents, security, calculator estimates, approval checks, fees and repayment.",
  path: "/faq"
});

export default async function FaqPage() {
  const faqItems = await getFaqItems();

  return (
    <main id="main-content">
      <SiteHeader />

      <JsonLd data={faqSchema(faqItems)} />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media legal-hero-media">
          <div className="shell page-hero-content">
            <Breadcrumbs
              tone="light"
              items={[
                { name: "Home", path: "/" },
                { name: "FAQ", path: "/faq" }
              ]}
            />
            <p className="eyebrow eyebrow-light">Frequently Asked Questions</p>
            <h1 className="section-title">Straight answers before you start the application.</h1>
            <p className="lede">
              These sample answers cover speed, security, documents, approvals, and what to expect
              before you move into a full Pronto Capital enquiry.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#calculator">
                Start with a repayment estimate
              </Link>
              <EnquiryModalTrigger />
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">FAQ library</p>
            <h2 className="section-title">Sample questions clients often ask first.</h2>
          </div>

          <div className="faq-grid">
            {faqItems.map((item) => (
              <article key={item.question} className="panel faq-card">
                <h3>{item.question}</h3>
                <p className="feature-copy">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="shell split-panel">
          <div className="panel panel-brand">
            <p className="eyebrow">Still unsure?</p>
            <h2 className="section-title">The calculator and enquiry form do the next part.</h2>
            <p className="lede">
              Once the common questions are clear, the easiest next step is to choose a product and
              send a guided enquiry with the basics already in mind.
            </p>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">Next steps</p>
            <h3>Pick a product, check the estimate, then apply.</h3>
            <p className="feature-copy">
              Final terms always depend on valuation, affordability, documentation, and approval,
              but the first step should still feel clear and manageable.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/products">
                Compare loan products
              </Link>
              <Link className="button-ghost" href="/contact">
                Contact Pronto Capital
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
