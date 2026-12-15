import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getLoanProducts } from "@/lib/website-content";
import { pageMetadata } from "@/lib/seo";

// Product content can change in the database; revalidate periodically.
export const revalidate = 300;

export const metadata = pageMetadata({
  title: "Loan Products — Logbook-Secured Lending in Uganda",
  description:
    "Compare Pronto Capital loan products for school fees, business stock, working capital, invoices, vehicles, emergencies and home improvements. Logbook-secured, with indicative amounts and turnaround.",
  path: "/products"
});

function formatCurrency(value: number) {
  if (value >= 1_000_000) {
    return `UGX ${new Intl.NumberFormat("en-UG", {
      maximumFractionDigits: 1
    }).format(value / 1_000_000)}M`;
  }

  return `UGX ${new Intl.NumberFormat("en-UG", {
    maximumFractionDigits: 0
  }).format(value)}`;
}

export default async function ProductsPage() {
  const loanProducts = await getLoanProducts();

  return (
    <main id="main-content">
      <SiteHeader />

      <section className="section page-hero">
        <div className="page-hero-panel page-hero-media">
          <div className="shell page-hero-content">
            <Breadcrumbs
              tone="light"
              items={[
                { name: "Home", path: "/" },
                { name: "Products", path: "/products" }
              ]}
            />
            <p className="eyebrow eyebrow-light">Loan products</p>
            <h1 className="section-title">
              Logbook-secured loans for the moments that cannot wait.
            </h1>
            <p className="lede">
              School fees, business stock, working capital, invoices, transport, emergencies and
              home improvements. Choose the product that matches your need, then check an
              indicative repayment before you send an enquiry.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#calculator">
                Check your estimate
              </Link>
              <Link className="button-ghost" href="/contact">
                Talk to the team
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Find your fit</p>
            <h2 className="section-title">Nine ways to move your plan forward.</h2>
            <p className="lede">
              Amounts, turnaround and requirements differ by product. Open any product to see
              eligibility, documentation and the full repayment picture.
            </p>
          </div>

          <div className="advantage-grid">
            {loanProducts.map((product) => (
              <article className="panel advantage-card" key={product.id}>
                <span className="trust-label">{product.flyerBadge ?? "Loan product"}</span>
                <h3>
                  <Link href={`/products/${product.id}`}>{product.name}</Link>
                </h3>
                <p className="feature-copy">{product.summary}</p>

                <div className="product-flyer-facts">
                  <div className="product-flyer-fact">
                    <span className="product-flyer-label">Up to</span>
                    <strong>{formatCurrency(product.maxAmount)}</strong>
                  </div>
                  <div className="product-flyer-fact">
                    <span className="product-flyer-label">Decision in</span>
                    <strong>{product.turnaround}</strong>
                  </div>
                  <div className="product-flyer-fact">
                    <span className="product-flyer-label">Best for</span>
                    <strong>{product.audience[0]?.label ?? product.helper}</strong>
                  </div>
                </div>

                <Link className="button-ghost" href={`/products/${product.id}`}>
                  View {product.name} details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="shell split-panel">
          <div className="panel panel-brand">
            <p className="eyebrow">Before you apply</p>
            <h2 className="section-title">Know the numbers and the documents first.</h2>
            <p className="lede">
              Every Pronto product is secured by a motor vehicle logbook and confirmed through
              valuation, affordability and documentation checks. An estimate shows indicative cash
              received and repayment direction, but final terms depend on review and approval.
            </p>
          </div>

          <div className="panel panel-outline">
            <p className="eyebrow">Next step</p>
            <h3>Start with the calculator, then send a short enquiry.</h3>
            <p className="feature-copy">
              Choose a product, enter the amount you need and see an indicative monthly repayment.
              When the picture feels right, the team can guide valuation and paperwork.
            </p>
            <div className="hero-actions">
              <Link className="button" href="/#calculator">
                Check your estimate
              </Link>
              <Link className="button-ghost" href="/faq">
                Read the loan FAQs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
