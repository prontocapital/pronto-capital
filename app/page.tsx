import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { HeroVideo } from "@/components/hero-video";
import { LoanProductCard } from "@/components/loan-product-card";
import { LoanCalculator } from "@/components/loan-calculator";
import { ProductCarousel } from "@/components/product-carousel";
import { ProductIcon } from "@/components/product-icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import Image from "next/image";
import { getCharges } from "@/lib/charges";
import { getLoanSettings } from "@/lib/loan-settings";
import { getSiteCopy } from "@/lib/site-copy";
import { getLoanProducts } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

// Pricing depends on loan settings + charges; admin edits invalidate this page
// immediately, and the 5-minute window is a safety net for direct DB changes.
export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Pronto Capital | Logbook-Secured Loans in Uganda",
  description:
    "Logbook-secured loans for school fees, business stock, emergencies, transport and home improvements in Kampala. Check indicative cash received and monthly repayment before you apply.",
  path: "/"
});

const proofStats = [
  {
    icon: "briefcase",
    value: "Tailored Loan Products",
    label: "Support for the moments families and businesses cannot afford to delay"
  },
  {
    icon: "clock",
    value: "Fast approvals",
    label: "Because school, stock, rent, repairs, and emergencies rarely wait"
  },
  {
    icon: "document",
    value: "Transparent terms",
    label: "See the money, the repayment direction, and the next step before you commit"
  }
] as const;

const testimonials = [
  {
    icon: "shop",
    quote:
      "I felt calmer after seeing the estimate. It helped me picture the stock I could buy and how repayment would look before I sent documents.",
    person: "Business owner",
    context: "Gumite Business Loan enquiry"
  },
  {
    icon: "school",
    quote:
      "When school fees are close, you do not want confusion. I could quickly see the product, the requirements, and what to do next.",
    person: "Parent",
    context: "Kalekke Kasome enquiry"
  },
  {
    icon: "clock",
    quote:
      "The speed matters, but the clarity matters too. It makes you feel someone understands the pressure behind the loan.",
    person: "Returning prospect",
    context: "Emergency Express enquiry"
  }
] as const;

const advantagePoints = [
  {
    icon: "wallet",
    title: "Turn pressure into a clear next step",
    body: "A quick estimate helps a borrower move from worry to direction: the school term covered, the shop restocked, the repair finished, or the emergency settled."
  },
  {
    icon: "hands",
    title: "Speak to the reason behind the loan",
    body: "People do not only borrow money. They protect a family plan, keep a business alive, finish a home, secure transport, or handle an urgent moment with dignity."
  },
  {
    icon: "shield",
    title: "Make confidence feel possible",
    body: "Clear guidance, visible requirements, and honest repayment direction help prospects feel safer about starting the conversation."
  }
] as const;

const companyValues = [
  {
    icon: "shield",
    number: "01",
    title: "Transparency",
    body: "We communicate clearly about our terms, processes, and expectations so every client can make an informed decision."
  },
  {
    icon: "checklist",
    number: "02",
    title: "Excellence",
    body: "We hold ourselves to a high standard in every interaction, from the first enquiry through to the final decision."
  },
  {
    icon: "bolt",
    number: "03",
    title: "Swift service",
    body: "We respect the urgency behind every request and work efficiently to provide clear, timely responses."
  },
  {
    icon: "growth",
    number: "04",
    title: "Growth oriented",
    body: "We create financing experiences that help individuals, families, and businesses move toward lasting progress."
  }
] as const;

const aboutPoints = [
  {
    icon: "clock",
    title: "Relief can start quickly",
    body: "Urgent requests can move within 12 hours when the file is complete."
  },
  {
    icon: "document",
    title: "Built around life",
    body: "School fees, family plans, business stock, vehicles, and home upgrades all have real people behind them."
  },
  {
    icon: "checklist",
    title: "Less anxiety",
    body: "Clients quickly see what is needed, what they may receive, and how to begin."
  }
] as const;

const processSteps = [
  { icon: "wallet", label: "Tell us what is on your mind and the amount you need." },
  { icon: "logbook", label: "Share the basic documents so the team can understand your situation." },
  { icon: "document", label: "Review an estimate that shows likely cash received and repayment direction." },
  { icon: "checklist", label: "Complete valuation, review, and paperwork when you are ready to proceed." }
] as const;

const trustItems = [
  {
    icon: "checklist",
    label: "Before you commit",
    body: "Indicative results are shown early so borrowers can breathe, compare, and plan."
  },
  {
    icon: "clock",
    label: "When timing matters",
    body: "Most listed loan products are targeted within 24 hours once the file is complete."
  },
  {
    icon: "shield",
    label: "Clear security",
    body: "Most listed facilities are secured by a motor vehicle logbook, explained upfront."
  }
] as const;

const contactItems = [
  {
    icon: "wallet",
    label: "Before you enquire",
    body: "Think about the pressure you want to solve, the amount you need, and the repayment period that feels realistic."
  },
  {
    icon: "logbook",
    label: "Typical next step",
    body: "Share logbook details and supporting documents so the team can guide you with context."
  },
  {
    icon: "shield",
    label: "What stays true",
    body: "The estimate gives direction. Final terms still depend on review, documentation, valuation, and approval."
  }
] as const;

export default async function HomePage() {
  const [settings, copy, loanProducts, charges] = await Promise.all([
    getLoanSettings(),
    getSiteCopy(),
    getLoanProducts(),
    getCharges()
  ]);

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="hero-standard">
        <div className="hero-standard-grid">
          <div className="hero-copy">
            <p className="eyebrow">{copy.homeHeroEyebrow}</p>
            <h1 className="headline">{copy.homeHeroHeadline}</h1>
            <p className="lede">{copy.homeHeroBody}</p>
            <div className="hero-actions">
              <a className="button" href="#calculator">
                See what is possible
              </a>
              <a className="button-ghost" href="#products">
                Find the right loan
              </a>
            </div>
          </div>

          <div className="hero-image-card">
            <Image
              src="/hero-uganda-home-lending.png"
              alt="Ugandan borrower and lending advisor discussing finance near a home and SUV"
              className="hero-image hero-image-fallback"
              fill
              priority
              sizes="(max-width: 980px) 100vw, 720px"
            />
            <HeroVideo
              src="/finance_vid_pronto.mp4"
              poster="/hero-uganda-home-lending-poster.webp"
            />
            <div className="hero-image-note">
              <strong>For the plans people carry home</strong>
              <span>School, business, family, transport, repairs, and urgent needs handled with clarity.</span>
            </div>
            <div className="hero-floating-card">
              <span className="trust-label">Start with clarity</span>
              <strong>See likely cash received and repayment direction before full review.</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="hero-metrics-section">
        <div className="shell">
          <div className="hero-metrics">
            {proofStats.map((item) => (
              <div key={item.value} className="stat-card">
                <ProductIcon name={item.icon} />
                <div className="stat-card-copy">
                  <div className="stat-number">{item.value}</div>
                  <div className="muted">{item.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <section className="section" id="about">
        <div className="shell">
          <div className="about-panel">
            <div className="about-copy">
              <p className="eyebrow">About Pronto Capital</p>
              <h2 className="section-title">{copy.homeAboutHeadline}</h2>
              <p className="lede">
                Pronto Capital supports borrowers who need timely access to money for urgent needs,
                school fees, business growth, working capital, vehicles, and home improvement. The
                experience is built to feel practical, respectful, and clear, so clients can move
                from uncertainty to a decision they understand.
              </p>
              <div className="hero-actions about-actions">
                <a className="button-ghost" href="/about">
                  More about Pronto
                </a>
              </div>
            </div>
            <div className="about-points">
              {aboutPoints.map((point) => (
                <div key={point.title} className="about-point">
                  <ProductIcon name={point.icon} />
                  <div className="about-point-copy">
                    <strong>{point.title}</strong>
                    <span>{point.body}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Why choose Pronto</p>
            <h2 className="section-title">Money stress should not hold your plans hostage.</h2>
            <p className="lede">
              When fees are due, shelves are empty, or an urgent bill is waiting, you need more than
              a loan form. You need a lender that understands the moment, explains the numbers, and
              helps you move with confidence.
            </p>
          </div>
          <div className="advantage-grid">
            {advantagePoints.map((point) => (
              <article key={point.title} className="panel advantage-card">
                <ProductIcon name={point.icon} />
                <div>
                  <span className="trust-label">Pronto advantage</span>
                  <h3>{point.title}</h3>
                </div>
                <p className="feature-copy">{point.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Our values</p>
            <h2 className="section-title">The principles behind every Pronto experience.</h2>
            <p className="lede">
              How we serve matters just as much as the finance we provide. These values shape every
              conversation, decision, and client relationship.
            </p>
          </div>

          <div className="values-grid">
            {companyValues.map((value) => (
              <article key={value.title} className="panel value-card">
                <div className="value-card-topline">
                  <span className="value-icon">
                    <ProductIcon name={value.icon} />
                  </span>
                  <span className="value-number">{value.number}</span>
                </div>
                <h3>{value.title}</h3>
                <p className="feature-copy">{value.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">{copy.productsEyebrow}</p>
            <h2 className="section-title">{copy.productsHeadline}</h2>
            <p className="lede">{copy.productsBody}</p>
          </div>

          <ProductCarousel count={loanProducts.length}>
            {loanProducts.map((product) => (
              <LoanProductCard key={product.id} product={product} />
            ))}
          </ProductCarousel>
        </div>
      </section>

      <section className="section calculator-section" id="calculator">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Start with clarity</p>
            <h2 className="section-title">{copy.calculatorHeadline}</h2>
            <p className="lede">{copy.calculatorBody}</p>
          </div>

          <div className="calculator-wrap">
            <LoanCalculator
              settings={settings}
              products={loanProducts}
              charges={charges}
              helperCopy={copy.calculatorHelperCopy}
            />
          </div>
        </div>
      </section>

      <section className="section section-band" id="process">
        <div className="shell split-panel process-panel-centered">
          <div className="panel panel-brand">
            <p className="eyebrow">How it works</p>
            <h2 className="section-title">From “I need help” to “I know my next step.”</h2>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li key={step.label}>
                  <ProductIcon name={step.icon} />
                  <span>{step.label}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* <div className="panel panel-outline">
            <p className="eyebrow">Clear pricing</p>
            <h3>No one should borrow in the dark.</h3>
            <p className="feature-copy">
              Your estimate gives you an early view of the amount requested, likely upfront charges,
              and expected monthly repayment before valuation and full credit review.
            </p>
          </div> */}
        </div>
      </section>

      {/* <section className="section">
        <div className="shell trust-strip">
          {trustItems.map((item) => (
            <div key={item.label} className="trust-card">
              <ProductIcon name={item.icon} />
              <div>
                <span className="trust-label">{item.label}</span>
                <strong>{item.body}</strong>
              </div>
            </div>
          ))}
        </div>
      </section> */}

      <section className="section section-tight">
        <div className="shell">
          <div className="section-heading section-heading-center">
            <p className="eyebrow">Borrow with confidence</p>
            <h2 className="section-title">Feel clearer, calmer, and ready to move.</h2>
            <p className="lede">
              From the first estimate to the final review, Pronto helps remove the uncertainty.
              You see the direction early, understand what is needed, and move forward with someone
              guiding the process beside you.
            </p>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((item) => (
              <article key={item.quote} className="panel testimonial-card">
                <ProductIcon name={item.icon} />
                <p className="testimonial-quote">“{item.quote}”</p>
                <strong>{item.person}</strong>
                <span className="muted">{item.context}</span>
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
              <h2 className="section-title">If the need is real, the next step should feel simple.</h2>
              <p className="lede">
                Once the estimate feels close to what you need, the Pronto team can guide you through
                documentation, valuation, and credit review with clarity and care.
              </p>
              <div className="hero-actions">
                <a className="button" href="#calculator">
                  Check your estimate
                </a>
                <EnquiryModalTrigger />
              </div>
            </div>
            <div className="contact-checklist">
              {contactItems.map((item) => (
                <div key={item.label} className="contact-item">
                  <ProductIcon name={item.icon} />
                  <div>
                    <span className="trust-label">{item.label}</span>
                    <strong>{item.body}</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
