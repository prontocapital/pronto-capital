"use client";

import { useState } from "react";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <a className="brand-lockup brand-link" href="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-loop brand-mark-loop-blue" />
            <span className="brand-mark-loop brand-mark-loop-green" />
          </span>
          <span className="brand-wordmark">
            <strong>PRONTO</strong>
            <span>CAPITAL</span>
          </span>
        </a>

        <button
          type="button"
          className={`menu-toggle${isOpen ? " is-open" : ""}`}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`nav-links${isOpen ? " is-open" : ""}`} aria-label="Primary">
          <a href="/about" onClick={closeMenu}>
            About
          </a>
          <a href="/#products" onClick={closeMenu}>
            Products
          </a>
          <a href="/#process" onClick={closeMenu}>
            How It Works
          </a>
          <a href="/#calculator" onClick={closeMenu}>
            Loan Calculator
          </a>
          <a href="/faq" onClick={closeMenu}>
            FAQ
          </a>
          <a href="/gallery" onClick={closeMenu}>
            Gallery
          </a>
          <a href="/blog" onClick={closeMenu}>
            Blog
          </a>
          <a href="/contact" onClick={closeMenu}>
            Contact
          </a>
          <a className="button mobile-nav-cta" href="/#calculator" onClick={closeMenu}>
            Get estimate
          </a>
        </nav>

        <a className="button nav-cta" href="/#calculator" onClick={closeMenu}>
          Get estimate
        </a>
      </div>
    </header>
  );
}
