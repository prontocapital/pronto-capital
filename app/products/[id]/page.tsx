import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AnalyticsProductView } from "@/components/analytics-product-view";
import { getLoanProducts } from "@/lib/website-content";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { ProductIcon } from "@/components/product-icons";
import { EnquiryModalTrigger } from "@/components/enquiry-modal-trigger";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { JsonLd } from "@/components/json-ld";
import { pageMetadata } from "@/lib/seo";
import { loanProductSchema } from "@/lib/structured-data";

type Props = {
  params: Promise<{ id: string }>;
};

// Product content can change in the database; revalidate periodically.
export const revalidate = 300;

export async function generateStaticParams() {
  const loanProducts = await getLoanProducts();
  return loanProducts.map((product) => ({ id: product.id }));
}

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0
  }).format(value);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const loanProducts = await getLoanProducts();
  const product = loanProducts.find((item) => item.id === id);

  if (!product) {
    return { title: "Product not found", robots: { index: false, follow: true } };
  }

  const badge = product.flyerBadge ?? "Loan";

  return pageMetadata({
    title: `${product.name} — ${badge} in Uganda`,
    description: `${product.summary} Up to ${formatCurrency(product.maxAmount)}, ${product.turnaround.toLowerCase()}. Logbook-secured lending from Pronto Capital in Kampala.`,
    path: `/products/${id}`,
    image: product.flyerImage,
    imageAlt: product.flyerAlt
  });
}

export default async function ProductDetailPage({ params }: Props) {
  const { id } = await params;
  const loanProducts = await getLoanProducts();
  const product = loanProducts.find((item) => item.id === id);
  if (!product) notFound();

  const relatedProducts = loanProducts.filter((item) => item.id !== product.id).slice(0, 3);

  return (
    <main id="main-content">
      <SiteHeader />

      <JsonLd data={loanProductSchema(product)} />

      <section className="section product-detail">
        <div className="shell">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Products", path: "/products" },
              { name: product.name, path: `/products/${product.id}` }
            ]}
          />

          <div className="section-head product-detail-head">
            <AnalyticsProductView productId={product.id} productName={product.name} />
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
                analyticsProduct={{ product_id: product.id, product_name: product.name }}
                analyticsPlacement="product-page"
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

          <div className="product-detail-grid">
            <article className={`product-detail-media-card product-card-${product.id}`}>
              <div className="product-flyer-media">
                <Image
                  src={product.flyerImage}
                  alt={product.flyerAlt}
                  fill
                  priority
                  sizes="(max-width: 980px) 100vw, 560px"
                  style={
                    product.flyerImagePosition
                      ? { objectPosition: product.flyerImagePosition }
                      : undefined
                  }
                />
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

          <div className="product-detail-nav product-detail-nav-footer">
            <Link className="button" href="/#calculator">
              Check your estimate
            </Link>
            <Link className="button-ghost" href="/faq">
              Read the loan FAQs
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-band">
        <div className="shell">
          <div className="section-heading">
            <p className="eyebrow">Other products</p>
            <h2 className="section-title">Looking for a different fit?</h2>
          </div>
          <div className="advantage-grid">
            {relatedProducts.map((related) => (
              <article className="panel advantage-card" key={related.id}>
                <span className="trust-label">{related.flyerBadge ?? "Loan product"}</span>
                <h3>
                  <Link href={`/products/${related.id}`}>{related.name}</Link>
                </h3>
                <p className="feature-copy">{related.summary}</p>
                <Link className="button-ghost" href={`/products/${related.id}`}>
                  View {related.name} details
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
