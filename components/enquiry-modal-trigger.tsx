"use client";

import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EnquiryForm } from "@/components/enquiry-form";
import { trackEvent, type AnalyticsProductContext } from "@/lib/analytics";

type EnquiryModalTriggerProps = {
  label?: string;
  buttonClassName?: string;
  formTitle?: string;
  formIntro?: string;
  analyticsProduct?: AnalyticsProductContext;
  analyticsPlacement?: string;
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
  analyticsProduct,
  analyticsPlacement = "modal",
  formDefaults,
  lockLoanType = false
}: EnquiryModalTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogTitleId = useId();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const previousActive = (document.activeElement as HTMLElement | null) ?? triggerRef.current;
    closeButtonRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        setTimeout(() => {
          triggerRef.current?.focus();
        }, 0);
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const dialog = dialogRef.current;
      if (!dialog) {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter((element) => !element.hasAttribute("hidden") && element.getAttribute("aria-hidden") !== "true");

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
      previousActive?.focus();
    };
  }, [isOpen]);

  function closeModal() {
    setIsOpen(false);
    setTimeout(() => {
      triggerRef.current?.focus();
    }, 0);
  }

  function openModal() {
    trackEvent("click_apply", {
      placement: analyticsPlacement,
      ...(analyticsProduct?.product_id ? { product_id: analyticsProduct.product_id } : {}),
      ...(analyticsProduct?.product_name ? { product_name: analyticsProduct.product_name } : {})
    });
    setIsOpen(true);
  }

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={buttonClassName}
        onClick={openModal}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        {label}
      </button>

      {isMounted && isOpen
        ? createPortal(
            <div
              className="modal-backdrop"
              role="presentation"
              onClick={closeModal}
            >
              <div
                ref={dialogRef}
                className="modal-shell"
                role="dialog"
                aria-modal="true"
                aria-labelledby={dialogTitleId}
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  ref={closeButtonRef}
                  type="button"
                  className="modal-close"
                  aria-label="Close enquiry form"
                  onClick={closeModal}
                >
                  <span aria-hidden="true">×</span>
                </button>
                <h2 id={dialogTitleId} className="sr-only">
                  {formTitle}
                </h2>
                <EnquiryForm
                  context="homepage-modal"
                  title={formTitle}
                  intro={formIntro}
                  submitLabel="Send enquiry"
                  className="modal-enquiry-form"
                  analyticsProduct={analyticsProduct}
                  analyticsPlacement={analyticsPlacement}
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
