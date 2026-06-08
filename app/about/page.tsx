import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getFaqItems } from "@/lib/website-content";

const values = [
  {
    title: "Speed with credit discipline",
    body: "Pronto Capital is built for borrowers who need a quick response without losing sight of affordability, documentation, and fit."
  },
  {
    title: "Loan products for practical borrowing needs",
    body: "The lending offer is structured around real financing needs such as school fees, business cash flow, emergencies, home upgrades, and vehicle-backed borrowing."
  },
  {
    title: "Clarity before commitment",
    body: "Borrowers should understand indicative charges, likely repayments, and the next requirements before moving into deeper credit review."
  }
];

const approach = [
  "Start with a clear understanding of the client need and intended loan purpose.",
  "Explain indicative pricing and repayment direction before full processing.",
  "Review documents, affordability, and valuation before final approval is considered.",
  "Keep communication practical, fast, and easy to follow from enquiry to decision."
];

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const faqItems = await getFaqItems();

  return (
    <main>
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media about-hero-media">
          <div className="shell page-hero-content">
            <p className="eyebrow eyebrow-light">About Pronto Capital</p>
            <h1 className="section-title">Short-term lending built for speed, transparency, and responsible approvals.</h1>
            <p className="lede">
              Pronto Capital supports individuals and businesses that need timely access to funding.
              The approach combines fast response times with clear loan terms, practical guidance,
              and a credit process built around responsible lending.
            </p>
            <div className="hero-actions">
              <a className="button" href="/#calculator">
                Start with an estimate
              </a>
              <a className="button-ghost" href="/contact">
                Contact Pronto
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="info-grid">
            {values.map((item) => (
              <article key={item.title} className="panel info-card">
                <span className="trust-label">What guides us</span>
                <h2>{item.title}</h2>
                <p className="feature-copy">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell split-panel">
          <div className="panel panel-brand">
            <p className="eyebrow">Our approach</p>
            <h2 className="section-title">Clear borrowing guidance first, full credit review where it matters.</h2>
            <ol className="process-list">
              {approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="panel panel-outline about-expect-panel">
            <p className="eyebrow">What clients can expect</p>
            <h3>A lending process designed to build confidence before commitment.</h3>
            <p className="feature-copy">
              A strong lending experience should feel clear, transparent, and well explained.
              Pronto Capital keeps the first step simple while maintaining the review and approval
              standards that matter in responsible credit.
            </p>
            <div className="policy-grid about-policy-grid">
              <div className="policy-item">
                <span>Indicative results</span>
                <strong>Used to guide planning, not replace final approval</strong>
              </div>
              <div className="policy-item">
                <span>Common security</span>
                <strong>Motor vehicle logbook for most listed products</strong>
              </div>
              <div className="policy-item">
                <span>Typical timeline</span>
                <strong>Urgent requests can move within 12 hours on a complete file</strong>
              </div>
              <div className="policy-item">
                <span>Final decision</span>
                <strong>Depends on valuation, affordability, documentation, and approval</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">FAQ preview</p>
              <h2 className="section-title">Common borrowing questions we answer early.</h2>
            </div>
            <a className="button-ghost" href="/faq">
              Open FAQ page
            </a>
          </div>

          <div className="faq-grid">
            {faqItems.slice(0, 3).map((item) => (
              <article key={item.question} className="panel faq-card">
                <h3>{item.question}</h3>
                <p className="feature-copy">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
