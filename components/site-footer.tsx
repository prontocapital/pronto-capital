import Link from "next/link";
import { ConsentPreferencesButton } from "@/components/consent-preferences-button";
import {
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_TEL,
  OFFICE_HOURS_DISPLAY
} from "@/lib/contact";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <Link className="brand-lockup brand-link footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark-loop brand-mark-loop-blue" />
              <span className="brand-mark-loop brand-mark-loop-green" />
            </span>
            <span className="brand-wordmark">
              <strong>PRONTO</strong>
              <span>CAPITAL</span>
            </span>
          </Link>
          <p className="footer-copy">
            Short-term lending support for personal and business needs, with clear estimates and
            professional review.
          </p>
        </div>

        <div>
          <h3 className="footer-title">Explore</h3>
          <div className="footer-links">
            <Link href="/about">About Pronto Capital</Link>
            <Link href="/products">Loan products</Link>
            <Link href="/#calculator">Loan calculator</Link>
            <Link href="/faq">Loan FAQs</Link>
            <Link href="/blog">Borrowing guides</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact us</Link>
            <Link href="/terms">Terms and conditions</Link>
            <Link href="/privacy">Privacy policy</Link>
            <ConsentPreferencesButton />
          </div>
        </div>

        <div>
          <h3 className="footer-title">Contact</h3>
          <div className="footer-links">
            <a href="mailto:info@prontocapital.ug">info@prontocapital.ug</a>
            <a href={`tel:${CONTACT_PHONE_TEL}`}>
              {CONTACT_PHONE_DISPLAY}
              <span className="footer-detail-note"> (calls only)</span>
            </a>
            <span>Block B, 3rd Floor, Forest Mall, Lugogo Bypass, Kampala</span>
          </div>
        </div>

        <div>
          <h3 className="footer-title">Working Hours</h3>
          <div className="footer-links footer-schedule">
            {OFFICE_HOURS_DISPLAY.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
