import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import type { LoanProduct } from "@/lib/website-content";
import { ProductIcon } from "@/components/product-icons";
import Image from "next/image";
import Link from "next/link";

type Props = {
  product: LoanProduct;
};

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

function formatTurnaround(value: string) {
  if (value.toLowerCase().includes("12")) {
    return "12 HRS";
  }

  if (value.toLowerCase().includes("24")) {
    return "24 HRS";
  }

  return value;
}

export function LoanProductCard({ product }: Props) {
  const titleLines = product.flyerTitleLines ?? [product.name];
  const primaryBenefits = product.benefits.slice(0, 2);

  return (
    <article className={`product-flyer-card product-card-${product.id}`}>
      <Link className="product-flyer-link" href={`/products/${product.id}`} aria-label={`View ${product.name} details`}>
        <div className="product-flyer-media">
          <Image
            src={product.flyerImage}
            alt={product.flyerAlt}
            fill
            sizes="(max-width: 980px) 45vw, 460px"
          />
        </div>
      </Link>

      <div className="product-flyer-summary">
        <div className="product-card-copy">
          <Link className="product-title-link" href={`/products/${product.id}`}>
            <h3 className="product-poster-title">
              {titleLines.map((line, index) => (
                <span
                  key={`${product.id}-${line}`}
                  className={index === 0 ? "product-poster-title-primary" : "product-poster-title-accent"}
                >
                  {index > 0 ? " " : ""}
                  {line}
                </span>
              ))}
            </h3>
          </Link>

          {product.flyerBadge ? <span className="product-poster-badge">{product.flyerBadge}</span> : null}
          <p className="product-poster-tagline">{product.flyerTagline ?? product.summary}</p>
        </div>

        <div className="product-flyer-facts">
          <div className="product-flyer-fact">
            <span className="product-flyer-label">Up to</span>
            <strong>{formatCurrency(product.maxAmount)}</strong>
          </div>
          <div className="product-flyer-fact">
            <span className="product-flyer-label">Decision in</span>
            <strong>{formatTurnaround(product.turnaround)}</strong>
          </div>
          <div className="product-flyer-fact">
            <span className="product-flyer-label">Best for</span>
            <strong>{product.audience[0]?.label ?? product.helper}</strong>
          </div>
        </div>

        <div className="product-benefit-list">
          {primaryBenefits.map((item) => (
            <div key={item.label} className="product-benefit-item">
              <ProductIcon name={item.icon} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>

        <div className="product-flyer-actions">
          <Link className="button-ghost" href={`/products/${product.id}`}>
            View {product.name} details
          </Link>
          <EnquiryModalTrigger
            label="Apply now"
            buttonClassName="button product-flyer-button"
            formTitle={`Apply for ${product.name}`}
            formIntro="Your enquiry opens with the selected product details already filled in."
            analyticsProduct={{ product_id: product.id, product_name: product.name }}
            analyticsPlacement="product-card"
            lockLoanType
            formDefaults={{
              loanType: product.name,
              targetAmount: String(product.maxAmount),
              amountMin: MINIMUM_LOAN_AMOUNT,
              amountMax: product.maxAmount
            }}
          />
        </div>
      </div>
    </article>
  );
}
