"use client";

import { useEffect } from "react";

const revealSelectors = [
  ".section-heading",
  ".stat-card",
  ".about-point",
  ".advantage-card",
  ".value-card",
  ".ceo-panel",
  ".product-card",
  ".testimonial-card",
  ".faq-card",
  ".info-card",
  ".legal-card",
  ".policy-item",
  ".contact-item",
  ".enquiry-form",
  ".hero-signal",
  ".result-item"
].join(", ");

export function ScrollRevealManager() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const nodes = Array.from(document.querySelectorAll<HTMLElement>(revealSelectors));

    if (nodes.length === 0) {
      return;
    }

    nodes.forEach((node) => node.classList.add("reveal-on-scroll"));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      {
        rootMargin: "0px 0px -10% 0px",
        threshold: 0.12
      }
    );

    nodes.forEach((node, index) => {
      node.style.setProperty("--reveal-delay", `${Math.min(index % 6, 5) * 70}ms`);
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return null;
}
