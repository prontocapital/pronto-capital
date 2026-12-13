import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <main>
      <SiteHeader />

      <section className="section page-hero not-found-hero">
        <div className="shell">
          <div className="panel not-found-panel">
            <span className="trust-label">Page not found</span>
            <p className="not-found-code" aria-hidden="true">
              404
            </p>
            <h1 className="section-title">
              We could not find that page, but your next step is still here.
            </h1>
            <p className="lede">
              The link may be out of date or the page may have moved. You can head back to the
              homepage, browse the loan products, or check an indicative repayment before you
              continue.
            </p>
            <div className="hero-actions">
              <a className="button" href="/">
                Back to home
              </a>
              <a className="button-ghost" href="/products">
                Browse loan products
              </a>
              <a className="button-ghost" href="/contact">
                Contact the team
              </a>
            </div>
            <div className="not-found-links">
              <span>Popular pages:</span>
              <a href="/#calculator">Loan calculator</a>
              <a href="/faq">FAQs</a>
              <a href="/blog">Blog</a>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
