"use client";

import { useEffect, useState } from "react";
import { EnquiryForm } from "@/components/enquiry-form";

export function EnquiryModalTrigger() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <button type="button" className="button-ghost" onClick={() => setIsOpen(true)}>
        Make an enquiry
      </button>

      {isOpen ? (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="modal-shell"
            role="dialog"
            aria-modal="true"
            aria-label="Loan enquiry form"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close"
              aria-label="Close enquiry form"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
            <EnquiryForm
              context="homepage-modal"
              title="Tell us what you need"
              intro="Use this short form to send your enquiry directly to Pronto Capital."
              submitLabel="Send enquiry"
              className="modal-enquiry-form"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
