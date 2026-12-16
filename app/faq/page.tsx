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
              Answers about response times, products, security, documents, charges, repayments, and
              how to contact the Pronto Capital team.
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
            <h2 className="section-title">Common questions before you apply.</h2>
          </div>

          <div className="faq-grid">
            {faqItems.map((item) => (
              <article key={item.question} className="panel faq-card">
                <h3>{item.question}</h3>
                {item.answer.split("\n\n").map((paragraph) => (
                  <p className="feature-copy" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="shell split-panel">
          <div className="panel panel-brand">
            <p className="eyebrow">Next step</p>
            <h2 className="section-title">Still have a question?</h2>
            <p className="lede">
              Choose a loan product, review the information available, or contact the Pronto Capital
              team for guidance on the next step.
            </p>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">Helpful links</p>
            <h3>Explore the options or talk to the team.</h3>
            <p className="feature-copy">
              All loan applications are subject to the applicable documentation, affordability
              assessment, valuation where required, and final approval. Product availability and
              terms depend on the specific facility offered.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/products">
                Explore loan products
              </Link>
              <span aria-hidden="true">|</span>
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
