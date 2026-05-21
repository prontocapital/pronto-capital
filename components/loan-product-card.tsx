import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import type { LoanProduct } from "@/lib/loan-products";
import { ProductIcon } from "@/components/product-icons";

type Props = {
  product: LoanProduct;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0
  }).format(value);
}

export function LoanProductCard({ product }: Props) {
  return (
    <article className={`product-flyer-card product-card-${product.id}`}>
      <div
        className={`product-flyer-media${product.flyerMode === "composed" ? " product-flyer-media-composed" : ""}`}
        aria-label={`${product.name} product flyer`}
      >
        <img
          src={product.flyerImage}
          alt={product.flyerAlt}
          loading="lazy"
          style={product.flyerImagePosition ? { objectPosition: product.flyerImagePosition } : undefined}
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
                    className={index === 0 ? "product-poster-title-primary" : "product-poster-title-accent"}
                  >
                    {line}
                  </span>
                ))}
              </div>
              {product.flyerBadge ? <span className="product-poster-badge">{product.flyerBadge}</span> : null}
              {product.flyerTagline ? <p className="product-poster-tagline">{product.flyerTagline}</p> : null}
            </div>

            <div className="product-poster-panel">
              {product.benefits.slice(0, 2).map((item) => (
                <div key={item.label} className="product-poster-panel-item">
                  <ProductIcon name={item.icon} />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </div>

      <div className="product-flyer-summary">
        <div className="product-flyer-facts">
          <div className="product-flyer-fact">
            <span className="product-flyer-label">Amount</span>
            <strong>Up to {formatCurrency(product.maxAmount)}</strong>
          </div>
          <div className="product-flyer-fact">
            <span className="product-flyer-label">Turnaround</span>
            <strong>{product.turnaround}</strong>
          </div>
        </div>

        <div className="product-flyer-columns">
          <div className="product-flyer-column">
            <span className="product-flyer-label">Requirements</span>
            <ul className="product-flyer-list">
              {product.requirements.map((item) => (
                <li key={item.label} className="product-flyer-list-item">
                  <ProductIcon name={item.icon} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="product-flyer-column">
            <span className="product-flyer-label">Benefits</span>
            <ul className="product-flyer-list">
              {product.benefits.map((item) => (
                <li key={item.label} className="product-flyer-list-item">
                  <ProductIcon name={item.icon} />
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <EnquiryModalTrigger
          label="Apply now"
          buttonClassName="button product-flyer-button"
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
    </article>
  );
}
