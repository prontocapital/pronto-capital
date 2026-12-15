import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function NotFound() {
  return (
    <main id="main-content">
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
              <Link className="button" href="/">
                Back to home
              </Link>
              <Link className="button-ghost" href="/products">
                Browse loan products
              </Link>
              <Link className="button-ghost" href="/contact">
                Contact the team
              </Link>
            </div>
            <div className="not-found-links">
              <span>Popular pages:</span>
              <Link href="/#calculator">Loan calculator</Link>
              <Link href="/faq">Loan FAQs</Link>
              <Link href="/blog">Borrowing guides</Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
