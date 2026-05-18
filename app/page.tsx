import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { LoanCalculator } from "@/components/loan-calculator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLoanSettings } from "@/lib/loan-settings";
import { loanProducts } from "@/lib/loan-products";

const proofStats = [
  {
    value: "8 loan types",
    label: "Structured for emergencies, school fees, business, vehicles, home upgrades, and more"
  },
  {
    value: "UGX 60M",
    label: "Highest published indicative loan size on the current product set"
  },
  {
    value: "12 hrs",
    label: "Fastest target turnaround on a complete file for urgent requests"
  }
];

const testimonials = [
  {
    quote:
      "The estimate made the conversation much easier because I already understood the likely fees and repayment before sending documents.",
    person: "Business owner",
    context: "Bridge Business Loan enquiry"
  },
  {
    quote:
      "The page feels direct and practical. It explains what is needed without hiding the conditions behind vague sales language.",
    person: "Salaried client",
    context: "School Fees Loan enquiry"
  },
  {
    quote:
      "What stands out is the speed and clarity. You can quickly tell whether the product suits your need before going deeper.",
    person: "Returning prospect",
    context: "Emergency Express Loan enquiry"
  }
];

const advantagePoints = [
  {
    title: "Clarity before commitment",
    body: "Clients can review indicative charges, likely cash received, and repayment direction before a full application process begins."
  },
  {
    title: "Products built around real needs",
    body: "The offer is structured around everyday Ugandan borrowing moments such as school fees, working capital, emergencies, and vehicle-backed finance."
  },
  {
    title: "Professional review, not guesswork",
    body: "The site keeps the first step simple while still making it clear that valuation, affordability, and documentation drive final approval."
  }
];

const processSteps = [
  "Tell us what you need the loan for and how much you want.",
  "Share your logbook details and the basic documents required.",
  "Receive a simple quote with your estimated cash and repayments.",
  "Complete review, valuation, and paperwork for final approval."
];

const faqs = [
  {
    question: "How fast can Pronto Capital respond?",
    answer:
      "Emergency Express Loans can be turned around the same day or within 12 hours, while most other products are targeted within 24 hours on a complete file."
  },
  {
    question: "What security is commonly required?",
    answer:
      "Most listed facilities are secured by a motor vehicle logbook, subject to valuation, affordability checks, security perfection, and documentation."
  },
  {
    question: "Are the calculator results guaranteed approvals?",
    answer:
      "No. The calculator is only a simple estimate. Final approval depends on review, affordability, valuation, and documentation."
  }
];

export default async function HomePage() {
  const settings = await getLoanSettings();

  return (
    <main>
      <SiteHeader />

      <section className="hero-standard">
        <div className="hero-standard-grid">
          <div className="hero-copy">
            <p className="eyebrow">Fast and reliable lending</p>
            <h1 className="headline">Fast finance that feels clear before it feels urgent.</h1>
            <p className="lede">
              Pronto Capital helps individuals and businesses move quickly with short-term lending
              that explains likely cash, charges, and repayment direction up front.
            </p>
            <div className="hero-actions">
              <a className="button" href="#calculator">
                Start with an estimate
              </a>
              <a className="button-ghost" href="#products">
                View loan products
              </a>
            </div>
          </div>

          <div className="hero-image-card">
            <img
              src="https://plus.unsplash.com/premium_photo-1681398563948-c2045c0c8660?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3w0fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=3000"
              alt="African professionals discussing work in an office hallway"
              className="hero-image"
            />
            <div className="hero-image-note">
              <strong>Clear lending support</strong>
              <span>Simple products, transparent estimates, and faster decisions.</span>
            </div>
            <div className="hero-floating-card">
              <span className="trust-label">First-step clarity</span>
              <strong>Estimate cash received, monthly repayment, and upfront charges in one place.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-metrics-section">
        <div className="shell">
          <div className="hero-metrics">
            {proofStats.map((item) => (
              <div key={item.value} className="stat-card">
                <div className="stat-number">{item.value}</div>
                <div className="muted">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="shell">
          <div className="about-panel">
            <div className="about-copy">
              <p className="eyebrow">About Pronto Capital</p>
              <h2 className="section-title">Clear, short-term lending built around speed and simplicity.</h2>
              <p className="lede">
                Pronto Capital supports individuals and businesses that need fast access to funding.
                We focus on simple products, clear guidance, and a process that helps clients
                understand their options early.
              </p>
              <div className="hero-actions about-actions">
                <a className="button-ghost" href="/about">
                  More about Pronto
                </a>
              </div>
            </div>
            <div className="about-points">
              <div className="about-point">
                <strong>Fast response</strong>
                <span>Emergency requests can move within 12 hours on a complete file.</span>
              </div>
              <div className="about-point">
                <strong>Simple products</strong>
                <span>Loans are structured around real needs like school fees, business, and personal plans.</span>
              </div>
              <div className="about-point">
                <strong>Clear expectations</strong>
                <span>Clients see indicative amounts, charges, and repayment estimates before full review.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Why clients start here</p>
            <h2 className="section-title">A lending page should reduce uncertainty, not add to it.</h2>
            <p className="lede">
              The strongest part of the Pronto approach is simple: explain the likely shape of the
              deal early, keep product choices practical, and make the next step feel manageable.
            </p>
          </div>
          <div className="advantage-grid">
            {advantagePoints.map((point) => (
              <article key={point.title} className="panel advantage-card">
                <span className="trust-label">Pronto advantage</span>
                <h3>{point.title}</h3>
                <p className="feature-copy">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Product suite</p>
            <h2 className="section-title">Loan options for everyday needs and business goals.</h2>
            <p className="lede">
              Pick the option that matches what you want to do. Each one comes with a simple guide
              to size, timing, and what is usually required.
            </p>
          </div>

          <div className="product-grid">
            {loanProducts.map((product) => (
              <article key={product.name} className="panel product-card">
                <p className="product-kicker">{product.turnaround}</p>
                <h3>{product.name}</h3>
                <p className="feature-copy">{product.summary}</p>
                <dl className="product-meta">
                  <div>
                    <dt>Best for</dt>
                    <dd>{product.bestFor}</dd>
                  </div>
                  <div>
                    <dt>Indicative size</dt>
                    <dd>{product.indicativeLoanSize}</dd>
                  </div>
                  <div>
                    <dt>Indicative tenor</dt>
                    <dd>{product.indicativeTenor}</dd>
                  </div>
                  <div>
                    <dt>Usually secured with</dt>
                    <dd>{product.security}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section calculator-section" id="calculator">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Loan calculator</p>
            <h2 className="section-title">Get a simple estimate before you apply.</h2>
            <p className="lede">
              Choose a loan type, set the amount you want, and see an easy estimate of what you
              may receive and repay each month.
            </p>
          </div>

          <div className="calculator-wrap">
            <LoanCalculator settings={settings} />
          </div>
        </div>
      </section>

      <section className="section section-band" id="process">
        <div className="shell split-panel">
          <div className="panel panel-brand">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title">A straightforward process from enquiry to approval.</h2>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">Clear pricing</p>
            <h3>Simple charges shown early, not hidden later.</h3>
            <p className="feature-copy">
              Your estimate gives you a simple early view of the amount requested, likely upfront
              charges, and an easy monthly repayment picture before full review.
            </p>
            <div className="policy-grid">
              <div className="policy-item">
                <span>Processing fee</span>
                <strong>{settings.processingFeeRate}% of gross loan</strong>
              </div>
              <div className="policy-item">
                <span>Legal fee</span>
                <strong>{settings.legalFeeRate}% of gross loan</strong>
              </div>
              <div className="policy-item">
                <span>Insurance fee</span>
                <strong>{settings.insuranceFeeRate}% of gross loan</strong>
              </div>
              <div className="policy-item">
                <span>Monthly admin fee</span>
                <strong>UGX {settings.monthlyAdministrationFee.toLocaleString("en-UG")} monthly</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell trust-strip">
          <div className="trust-card">
            <span className="trust-label">Indicative clarity</span>
            <strong>Indicative results are shown before full review so clients can plan earlier.</strong>
          </div>
          <div className="trust-card">
            <span className="trust-label">Typical turnaround</span>
            <strong>Most published products are targeted within 24 hours on a complete file.</strong>
          </div>
          <div className="trust-card">
            <span className="trust-label">Common security</span>
            <strong>Most listed facilities are supported by a motor vehicle logbook.</strong>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Client perspective</p>
            <h2 className="section-title">What a strong first impression feels like.</h2>
            <p className="lede">
              For a lending brand, trust is built through clarity, pace, and confidence. These are
              the reactions the page should consistently create.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.quote} className="panel testimonial-card">
                <p className="testimonial-quote">“{item.quote}”</p>
                <strong>{item.person}</strong>
                <span className="muted">{item.context}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="faq">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">FAQ</p>
            <h2 className="section-title">A few simple answers before you get started.</h2>
          </div>

          <div className="faq-grid">
            {faqs.map((item) => (
              <article key={item.question} className="panel faq-card">
                <h3>{item.question}</h3>
                <p className="feature-copy">{item.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="contact">
        <div className="shell panel contact-panel">
          <div className="contact-layout">
            <div>
              <p className="eyebrow">Contact and next step</p>
              <h2 className="section-title">Your estimate is a starting point, and we help with the rest.</h2>
              <p className="lede">
                We keep the first step easy to understand, but final loan approval still depends on
                review, affordability, valuation, and the required documents.
              </p>
              <div className="hero-actions">
                <a className="button" href="#calculator">
                  Try the estimate again
                </a>
                <EnquiryModalTrigger />
              </div>
            </div>
            <div className="contact-checklist">
              <div className="contact-item">
                <span className="trust-label">Before you enquire</span>
                <strong>Have your preferred loan type, target amount, and repayment period in mind.</strong>
              </div>
              <div className="contact-item">
                <span className="trust-label">Typical next step</span>
                <strong>Share logbook details and supporting documents for review and valuation.</strong>
              </div>
              <div className="contact-item">
                <span className="trust-label">What stays true</span>
                <strong>Estimates are indicative. Final terms depend on assessment, documentation, and approval.</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
