import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const values = [
  {
    title: "Speed with context",
    body: "Pronto Capital is built for clients who need a quick response without losing sight of affordability, documentation, and fit."
  },
  {
    title: "Straightforward product design",
    body: "The lending offer is shaped around practical needs such as school fees, business cash flow, emergencies, home upgrades, and vehicle-backed finance."
  },
  {
    title: "Clarity early in the journey",
    body: "We believe a strong first step should explain indicative charges, likely repayments, and next requirements before deeper review starts."
  }
];

const approach = [
  "Start with a clear understanding of the client need and intended loan purpose.",
  "Explain indicative pricing and repayment direction before full processing.",
  "Review documents, affordability, and valuation before final approval is considered.",
  "Keep communication practical, fast, and easy to follow from enquiry to decision."
];

export default function AboutPage() {
  return (
    <main>
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media about-hero-media">
          <div className="shell page-hero-content">
            <p className="eyebrow eyebrow-light">About Pronto Capital</p>
            <h1 className="section-title">Short-term lending designed to feel clear, responsive, and practical.</h1>
            <p className="lede">
              Pronto Capital supports individuals and businesses that need timely access to funding.
              The focus is not only on speed, but also on helping clients understand the likely
              shape of a facility before they commit to a full application path.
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
            <h2 className="section-title">Clear guidance first, full review where it matters.</h2>
            <ol className="process-list">
              {approach.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">What clients can expect</p>
            <h3>A practical process built around understanding before commitment.</h3>
            <p className="feature-copy">
              A good lending experience should not feel rushed or confusing. Pronto Capital aims to
              make the first interaction feel simple while still respecting the review and approval
              standards that matter in responsible lending.
            </p>
            <div className="policy-grid">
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

      <SiteFooter />
    </main>
  );
}
