"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <Link className="brand-lockup brand-link" href="/" onClick={closeMenu}>
          <span className="brand-mark" aria-hidden="true">
            <span className="brand-mark-loop brand-mark-loop-blue" />
            <span className="brand-mark-loop brand-mark-loop-green" />
          </span>
          <span className="brand-wordmark">
            <strong>PRONTO</strong>
            <span>CAPITAL</span>
          </span>
        </Link>

        <button
          type="button"
          className={`menu-toggle${isOpen ? " is-open" : ""}`}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="primary-navigation"
          className={`nav-links${isOpen ? " is-open" : ""}`}
          aria-label="Primary"
        >
          <Link href="/about" onClick={closeMenu}>
            About
          </Link>
          <Link href="/products" onClick={closeMenu}>
            Products
          </Link>
          <Link href="/#process" onClick={closeMenu}>
            How It Works
          </Link>
          <Link href="/#calculator" onClick={closeMenu}>
            Loan Calculator
          </Link>
          <Link href="/faq" onClick={closeMenu}>
            FAQ
          </Link>
          <Link href="/gallery" onClick={closeMenu}>
            Gallery
          </Link>
          <Link href="/blog" onClick={closeMenu}>
            Blog
          </Link>
          <Link href="/contact" onClick={closeMenu}>
            Contact
          </Link>
          <Link className="button mobile-nav-cta" href="/#calculator" onClick={closeMenu}>
            Get estimate
          </Link>
        </nav>

        <Link className="button nav-cta" href="/#calculator" onClick={closeMenu}>
          Get estimate
        </Link>
      </div>
    </header>
  );
}
