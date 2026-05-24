import { notFound } from "next/navigation";
import Link from "next/link";
import { loanProducts } from "@/lib/loan-products";
import { ProductIcon } from "@/components/product-icons";
import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";

type Props = {
  params: Promise<{ id: string }>;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0
  }).format(value);
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const product = loanProducts.find((item) => item.id === id);
  if (!product) notFound();

  return (
    <main className="section product-detail">
      <div className="shell">
        <div className="section-head product-detail-head">
          <p className="eyebrow">Loan product</p>
          <h1 className="section-title">{product.name}</h1>
          <p className="section-subtitle">{product.summary}</p>
          <div className="product-detail-nav">
            <Link className="button-ghost" href="/#products">
              Back to products
            </Link>
            <EnquiryModalTrigger
              label="Apply now"
              buttonClassName="button"
              formTitle={`Apply for ${product.name}`}
              formIntro="Your enquiry opens with the selected product details already filled in."
              lockLoanType
              formDefaults={{
                loanType: product.name,
                targetAmount: String(product.maxAmount),
                amountMin: 1_000_000,
                amountMax: product.maxAmount
              }}
            />
          </div>
        </div>

        <div className="product-detail-grid">
          <article className={`product-flyer-card product-card-${product.id}`}>
            <div
              className={`product-flyer-media${product.flyerMode === "composed" ? " product-flyer-media-composed" : ""}`}
              aria-label={`${product.name} product flyer`}
            >
              <img
                src={product.flyerImage}
                alt={product.flyerAlt}
                loading="eager"
                style={
                  product.flyerImagePosition ? { objectPosition: product.flyerImagePosition } : undefined
                }
              />

              {product.flyerMode === "composed" ? (
                <div className="product-poster-overlay">
                  <div className="product-poster-copy">
                    <div className="product-poster-brand">
                      <span className="product-poster-brand-primary">PRONTO</span>
                      <span className="product-poster-brand-accent">CAPITAL</span>
                    </div>
                    <div className="product-poster-title">
                      {(product.flyerTitleLines ?? [product.name]).map((line, index) => (
                        <span
                          key={line}
                          className={
                            index === 0 ? "product-poster-title-primary" : "product-poster-title-accent"
                          }
                        >
                          {line}
                        </span>
                      ))}
                    </div>
                    {product.flyerBadge ? <span className="product-poster-badge">{product.flyerBadge}</span> : null}
                    {product.flyerTagline ? <p className="product-poster-tagline">{product.flyerTagline}</p> : null}
                  </div>

                  <div className="product-poster-panel">
                    {product.benefits.slice(0, 3).map((item) => (
                      <div key={item.label} className="product-poster-panel-item">
                        <ProductIcon name={item.icon} />
                        <span>{item.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </div>
          </article>

          <section className="product-detail-panels">
            <div className="info-card">
              <h2 className="product-detail-panel-title">At a glance</h2>
              <dl className="product-meta">
                <div className="product-flyer-fact">
                  <dt className="product-flyer-label">Amount</dt>
                  <dd>
                    <strong>Up to {formatCurrency(product.maxAmount)}</strong>
                  </dd>
                </div>
                <div className="product-flyer-fact">
                  <dt className="product-flyer-label">Turnaround</dt>
                  <dd>
                    <strong>{product.turnaround}</strong>
                  </dd>
                </div>
              </dl>
              <p className="muted product-detail-helper">{product.helper}</p>
            </div>

            <div className="info-card">
              <h2 className="product-detail-panel-title">Requirements</h2>
              <ul className="product-flyer-list">
                {product.requirements.map((item) => (
                  <li key={item.label} className="product-flyer-list-item">
                    <ProductIcon name={item.icon} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <h2 className="product-detail-panel-title">Benefits</h2>
              <ul className="product-flyer-list">
                {product.benefits.map((item) => (
                  <li key={item.label} className="product-flyer-list-item">
                    <ProductIcon name={item.icon} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-card">
              <h2 className="product-detail-panel-title">Best for</h2>
              <ul className="product-flyer-list product-detail-audience">
                {product.audience.map((item) => (
                  <li key={item.label} className="product-flyer-list-item">
                    <ProductIcon name={item.icon} />
                    <span>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
