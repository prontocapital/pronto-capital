import type { BlogPost, FaqItem, LoanProduct } from "@/lib/website-content";
import { CONTACT_PHONE_TEL, OFFICE_HOURS_SCHEMA } from "@/lib/contact";
import { SITE_NAME, SITE_URL, parseContentDate } from "@/lib/seo";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export type BreadcrumbItem = {
  name: string;
  path: string;
};

function absoluteUrl(path: string) {
  return new URL(path, SITE_URL).toString();
}

function organizationNode() {
  return {
    "@type": ["Organization", "FinancialService"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/icon.svg")
    },
    image: absoluteUrl("/og"),
    description:
      "Pronto Capital provides short-term, logbook-secured personal and business loans in Kampala, Uganda.",
    email: "info@prontocapital.ug",
    telephone: CONTACT_PHONE_TEL,
    openingHoursSpecification: OFFICE_HOURS_SCHEMA,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Block B, 3rd Floor, Forest Mall, Lugogo Bypass",
      addressLocality: "Kampala",
      addressCountry: "UG"
    },
    areaServed: {
      "@type": "Country",
      name: "Uganda"
    }
    // TODO(P0-05): add sameAs (social profiles) only once verified.
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: "en-UG",
    publisher: { "@id": ORGANIZATION_ID }
  };
}

/**
 * Site-wide entity graph. Rendered once in the root layout so every page
 * carries a consistent Organization and WebSite reference.
 */
export function siteSchemaGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode()]
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path)
    }))
  };
}

export function articleSchema(post: BlogPost) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  const published = parseContentDate(post.publishedAt)?.toISOString();

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: [post.heroImage],
    ...(published ? { datePublished: published } : {}),
    articleSection: post.category,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url
    },
    url
  };
}

export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export function loanProductSchema(product: LoanProduct) {
  return {
    "@context": "https://schema.org",
    "@type": "LoanOrCredit",
    name: product.name,
    description: product.summary,
    url: absoluteUrl(`/products/${product.id}`),
    image: absoluteUrl(product.flyerImage),
    provider: { "@id": ORGANIZATION_ID },
    areaServed: {
      "@type": "Country",
      name: "Uganda"
    },
    currency: "UGX",
    amount: {
      "@type": "MonetaryAmount",
      currency: "UGX",
      maxValue: product.maxAmount
    },
    requiredCollateral: "Motor vehicle logbook"
    // TODO(P0-06): add interestRate/offers only after finance signs off pricing.
  };
}
