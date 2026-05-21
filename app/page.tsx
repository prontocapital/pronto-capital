import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { LoanProductCard } from "@/components/loan-product-card";
import { LoanCalculator } from "@/components/loan-calculator";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { blogPosts } from "@/data/blog-posts";
import { faqItems } from "@/data/faqs";
import { getLoanSettings } from "@/lib/loan-settings";
import { loanProducts } from "@/lib/loan-products";

const proofStats = [
  {
    value: "9 loan products",
    label: "Loan solutions tailored to emergencies, school fees, business growth, vehicles, working capital, and personal needs"
  },
  {
    value: "Fast approvals",
    label: "Emergency requests can move the same day on a complete file"
  },
  {
    value: "Transparent terms",
    label: "Clear requirements, indicative pricing, and repayment guidance before full processing"
  }
];

const testimonials = [
  {
    quote:
      "The estimate made the conversation much easier because I already understood the likely fees and repayment before sending documents.",
    person: "Business owner",
    context: "Gumite Business Loan enquiry"
  },
  {
    quote:
      "The page feels direct and practical. It explains what is needed without hiding the conditions behind vague sales language.",
    person: "Salaried client",
    context: "Kalekke Kasome enquiry"
  },
  {
    quote:
      "What stands out is the speed and clarity. You can quickly tell whether the product suits your need before going deeper.",
    person: "Returning prospect",
    context: "Emergency Express enquiry"
  }
];

const advantagePoints = [
  {
    title: "Know the likely loan structure early",
    body: "Borrowers can review indicative charges, expected cash received, and repayment direction before committing to a full application."
  },
  {
    title: "Loans built around real borrowing needs",
    body: "The product range is structured around common financing needs such as school fees, business cash flow, emergency funding, and vehicle acquisition."
  },
  {
    title: "A credit process with clear standards",
    body: "The application journey stays simple upfront while making it clear that valuation, affordability, and documentation determine final approval."
  }
];

const processSteps = [
  "Tell us what you need the loan for and how much you want.",
  "Share your logbook details and the basic documents required.",
  "Receive a simple quote with your estimated cash and repayments.",
  "Complete review, valuation, and paperwork for final approval."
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
            <h1 className="headline">Fast loans with clear terms and faster decisions.</h1>
            <p className="lede">
              Pronto Capital provides short-term loans for individuals and businesses who need
              quick access to funding, transparent pricing, and a simple path from enquiry to approval.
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
            <video
              className="hero-video"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
            >
              <source src="/finance_vid_pronto.mp4" type="video/mp4" />
            </video>
            <img
              src="https://plus.unsplash.com/premium_photo-1681398563948-c2045c0c8660?auto=format&fit=crop&fm=jpg&ixid=M3wxMjA3fDB8MHxwaG90by1pbi1zYW1lLXNlcmllc3w0fHx8ZW58MHx8fHx8&ixlib=rb-4.1.0&q=60&w=3000"
              alt="African professionals discussing work in an office hallway"
              className="hero-image hero-image-fallback"
            />
            <div className="hero-image-note">
              <strong>Borrow with confidence</strong>
              <span>Quick loan options, transparent estimates, and practical repayment guidance.</span>
            </div>
            <div className="hero-floating-card">
              <span className="trust-label">Before you apply</span>
              <strong>See likely cash received, monthly repayment, and upfront charges before full review.</strong>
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
              <h2 className="section-title">Short-term lending built for speed, clarity, and responsible credit decisions.</h2>
              <p className="lede">
                Pronto Capital supports borrowers who need timely access to money for urgent needs,
                school fees, business growth, and working capital. The focus is on fast service,
                transparent terms, and credit decisions guided by clear review standards.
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
                <span>Clients see requirements, next steps, and repayment direction before full review.</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Why clients start here</p>
            <h2 className="section-title">Borrowers need clear loan terms before they commit.</h2>
            <p className="lede">
              The first decision to borrow becomes easier when pricing, requirements, and repayment
              expectations are explained early. That is why Pronto keeps the process simple, direct,
              and finance-focused from the start.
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
            <h2 className="section-title">Loan products for urgent cash needs and business growth.</h2>
            <p className="lede">
              Compare the full Pronto loan range, review the key requirements and benefits, and move
              directly into an estimate for the facility that best fits your borrowing need.
            </p>
          </div>

          <div className="product-grid">
            {loanProducts.map((product) => (
              <LoanProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section calculator-section" id="calculator">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Loan calculator</p>
            <h2 className="section-title">Estimate your loan before you submit an application.</h2>
            <p className="lede">
              Select a loan product, choose the amount you need, and review an indicative estimate
              of your likely cash received, upfront charges, and monthly repayment.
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
            <h2 className="section-title">A clear loan process from enquiry to disbursement.</h2>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">Clear pricing</p>
            <h3>Indicative loan charges are shown early so you can plan better.</h3>
            <p className="feature-copy">
              Your estimate gives an early view of the amount requested, the likely upfront charges,
              and the expected monthly repayment before valuation and full credit review.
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
            <span className="trust-label">Before full approval</span>
            <strong>Indicative loan results are shown early so borrowers can plan with better clarity.</strong>
          </div>
          <div className="trust-card">
            <span className="trust-label">Speed of response</span>
            <strong>Most listed loan products are targeted within 24 hours on a complete file.</strong>
          </div>
          <div className="trust-card">
            <span className="trust-label">Security structure</span>
            <strong>Most listed facilities are secured by a motor vehicle logbook.</strong>
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Client perspective</p>
            <h2 className="section-title">What borrowers value before taking the next step.</h2>
            <p className="lede">
              Borrowers respond to speed, clarity, and confidence. Strong lending communication helps
              clients understand the facility quickly and move forward with more certainty.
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
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">FAQ</p>
              <h2 className="section-title">Questions borrowers commonly ask before applying.</h2>
            </div>
            <a className="button-ghost" href="/faq">
              View all FAQs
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

      <section className="section section-tight" id="blog">
        <div className="shell">
          <div className="section-heading-row">
            <div className="section-heading">
              <p className="eyebrow">Blog</p>
              <h2 className="section-title">Loan insights and borrowing guidance.</h2>
            </div>
            <a className="button-ghost" href="/blog">
              View more posts
            </a>
          </div>

          <div className="blog-grid">
            {blogPosts.slice(0, 3).map((post) => (
              <article key={post.slug} className="panel blog-card">
                <a className="blog-card-media" href={`/blog/${post.slug}`}>
                  <img src={post.heroImage} alt={post.title} loading="lazy" />
                </a>
                <div className="blog-card-body">
                  <div className="blog-meta">
                    <span>{post.category}</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  <p className="feature-copy">{post.excerpt}</p>
                  <a className="blog-link" href={`/blog/${post.slug}`}>
                    Read post
                  </a>
                </div>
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
              <h2 className="section-title">Your loan estimate is the first step. The application starts here.</h2>
              <p className="lede">
                Once you are comfortable with the estimate, the Pronto team can guide you through
                the documentation, valuation, and credit review needed for final approval.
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
