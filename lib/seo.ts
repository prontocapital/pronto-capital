import type { Metadata } from "next";

export const SITE_URL = "https://www.prontocapital.ug";
export const SITE_NAME = "Pronto Capital";
export const SITE_LOCALE = "en_UG";

/**
 * Default share image, rendered at runtime by app/og/route.tsx (1200x630).
 */
export const DEFAULT_OG_IMAGE = "/og";
export const DEFAULT_OG_IMAGE_ALT =
  "Ugandan borrower and lending advisor discussing finance near a home and SUV";

type PageMetadataInput = {
  /** Page title without the site suffix; the root template appends it. */
  title: string;
  description: string;
  /** Root-relative path, e.g. "/products/express". */
  path: string;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

/**
 * Builds consistent per-page metadata: canonical URL, Open Graph and
 * Twitter/X cards. Keeping this in one place avoids drift between routes.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  noIndex = false
}: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      url: path,
      siteName: SITE_NAME,
      title,
      description,
      images: [{ url: image, alt: imageAlt }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {})
  };
}

/** Parses the human-readable publish dates used by the content seeds. */
export function parseContentDate(value: string | undefined) {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}
