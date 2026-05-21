"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { EnquiryForm } from "@/components/enquiry-form";

type EnquiryModalTriggerProps = {
  label?: string;
  buttonClassName?: string;
  formTitle?: string;
  formIntro?: string;
  formDefaults?: {
    loanType?: string;
    targetAmount?: string;
    repaymentPeriod?: string;
    message?: string;
    amountMin?: number;
    amountMax?: number;
  };
  lockLoanType?: boolean;
};

export function EnquiryModalTrigger({
  label = "Make an enquiry",
  buttonClassName = "button-ghost",
  formTitle = "Tell us what you need",
  formIntro = "Use this short form to send your enquiry directly to Pronto Capital.",
  formDefaults,
  lockLoanType = false
}: EnquiryModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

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
      <button type="button" className={buttonClassName} onClick={() => setIsOpen(true)}>
        {label}
      </button>

      {isMounted && isOpen
        ? createPortal(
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
                  title={formTitle}
                  intro={formIntro}
                  submitLabel="Send enquiry"
                  className="modal-enquiry-form"
                  defaults={formDefaults}
                  lockLoanType={lockLoanType}
                />
              </div>
            </div>,
            document.body
          )
        : null}
    </>
  );
}
