export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-grid">
        <div>
          <a className="brand-lockup brand-link footer-brand" href="/">
            <span className="brand-mark" aria-hidden="true">
              <span className="brand-mark-loop brand-mark-loop-blue" />
              <span className="brand-mark-loop brand-mark-loop-green" />
            </span>
            <span className="brand-wordmark">
              <strong>PRONTO</strong>
              <span>CAPITAL</span>
            </span>
          </a>
          <p className="footer-copy">
            Short-term lending support for personal and business needs, with clear estimates and
            professional review.
          </p>
        </div>

        <div>
          <h3 className="footer-title">Explore</h3>
          <div className="footer-links">
            <a href="/about">About</a>
            <a href="/#products">Products</a>
            <a href="/#calculator">Loan Calculator</a>
            <a href="/contact">Contact</a>
            <a href="/terms">Terms</a>
            <a href="/privacy">Privacy</a>
          </div>
        </div>

        <div>
          <h3 className="footer-title">Contact</h3>
          <div className="footer-links">
            <a href="mailto:info@prontocapital.ug">info@prontocapital.ug</a>
            <span>Pronto Capital</span>
            <span>Indicative results remain subject to review and approval.</span>
          </div>
        </div>

        <div>
          <h3 className="footer-title">Working Hours</h3>
          <div className="footer-links footer-schedule">
            <span>Monday to Friday: 8:30am to 5:00pm</span>
            <span>Saturday: Closed</span>
            <span>Sunday: 9:00am to 12:00pm</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
