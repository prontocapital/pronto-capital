import type { Metadata } from "next";
import { AnalyticsProvider } from "@/components/analytics-provider";
import { ConsentBanner } from "@/components/consent-banner";
import { JsonLd } from "@/components/json-ld";
import { ScrollRevealManager } from "@/components/scroll-reveal-manager";
import { WhatsAppChatButton } from "@/components/whatsapp-chat-button";
import { Poppins } from "next/font/google";
import { siteSchemaGraph } from "@/lib/structured-data";
import {
  DEFAULT_OG_IMAGE,
  DEFAULT_OG_IMAGE_ALT,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL
} from "@/lib/seo";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap"
});

const defaultTitle = "Pronto Capital | Logbook-Secured Loans in Uganda";
const defaultDescription =
  "Logbook-secured personal and business loans in Kampala, Uganda. See indicative pricing and repayment before you apply, with most products reviewed within 24 hours on a complete file.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: defaultTitle,
    template: `%s | ${SITE_NAME}`
  },
  description: defaultDescription,
  applicationName: SITE_NAME,
  openGraph: {
    type: "website",
    locale: SITE_LOCALE,
    url: "/",
    siteName: SITE_NAME,
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: DEFAULT_OG_IMAGE, alt: DEFAULT_OG_IMAGE_ALT }]
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
    images: [DEFAULT_OG_IMAGE]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-UG">
      <body className={poppins.className}>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <JsonLd data={siteSchemaGraph()} />
        <AnalyticsProvider />
        <ScrollRevealManager />
        {children}
        <WhatsAppChatButton />
        <ConsentBanner />
      </body>
    </html>
  );
}
