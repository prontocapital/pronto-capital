"use client";

import { useEffect, useRef, useState } from "react";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { trackEvent, type AnalyticsProductContext } from "@/lib/analytics";

type EnquiryFormProps = {
  context: string;
  title?: string;
  intro?: string;
  submitLabel?: string;
  className?: string;
  analyticsProduct?: AnalyticsProductContext;
  analyticsPlacement?: string;
  defaults?: {
    loanType?: string;
    targetAmount?: string;
    repaymentPeriod?: string;
    message?: string;
    amountMin?: number;
    amountMax?: number;
  };
  lockLoanType?: boolean;
};

export function EnquiryForm({
  context,
  title = "Make an enquiry",
  intro = "Share a few details and the Pronto team can follow up with the right next step.",
  submitLabel = "Send enquiry",
  className,
  analyticsProduct,
  analyticsPlacement,
  defaults,
  lockLoanType = false
}: EnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState(
    "Submission failed. Please try again in a moment or email info@prontocapital.ug."
  );
  const errorRef = useRef<HTMLParagraphElement>(null);
  const formStartedRef = useRef(false);
  const [loanTypes, setLoanTypes] = useState<string[]>(
    defaults?.loanType ? [defaults.loanType] : []
  );
  const initialAmount = Number((defaults?.targetAmount ?? "").replace(/[^\d]/g, "")) || 5_000_000;
  const amountMin = defaults?.amountMin ?? MINIMUM_LOAN_AMOUNT;
  const amountMax = defaults?.amountMax ?? 60_000_000;
  const [selectedAmount, setSelectedAmount] = useState(
    Math.min(Math.max(initialAmount, amountMin), amountMax)
  );

  useEffect(() => {
    let cancelled = false;

    fetch("/api/products")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Product request failed with status ${response.status}`);
        }
        return response.json() as Promise<Array<{ name: string }>>;
      })
      .then((products) => {
        if (!cancelled) {
          setLoanTypes(products.map((product) => product.name));
        }
      })
      .catch(() => {
        if (!cancelled) {
          setLoanTypes(defaults?.loanType ? [defaults.loanType] : []);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [defaults?.loanType]);

  function formatCurrency(value: number) {
    return new Intl.NumberFormat("en-UG", {
      style: "currency",
      currency: "UGX",
      maximumFractionDigits: 0
    }).format(value);
  }

  function analyticsParams() {
    return {
      form: context,
      placement: analyticsPlacement ?? context,
      ...(analyticsProduct?.product_id ? { product_id: analyticsProduct.product_id } : {}),
      ...(analyticsProduct?.product_name ? { product_name: analyticsProduct.product_name } : {})
    };
  }

  function noteFormStart() {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackEvent("form_start", analyticsParams());
  }

  useEffect(() => {
    if (status === "error") {
      errorRef.current?.focus();
    }
  }, [status, errorMessage]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "submitting" || status === "success") return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    setStatus("submitting");
    trackEvent("form_submit", analyticsParams());

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setErrorMessage(
          result.error ??
            "Submission failed. Please try again in a moment or email info@prontocapital.ug."
        );
        setStatus("error");
        return;
      }

      form.reset();
      setSelectedAmount(initialAmount);
      setStatus("success");
      trackEvent("lead_success", analyticsParams());
    } catch {
      setErrorMessage(
        "Submission failed. Please try again in a moment or email info@prontocapital.ug."
      );
      setStatus("error");
    }
  }

  return (
    <form
      className={`panel enquiry-form${className ? ` ${className}` : ""}`}
      name="pronto-enquiry"
      method="POST"
      action="/api/enquiry"
      onSubmit={handleSubmit}
      onFocusCapture={noteFormStart}
      onChangeCapture={noteFormStart}
    >
      <input type="hidden" name="form-name" value="pronto-enquiry" />
      <input type="hidden" name="page-context" value={context} />
      <input type="hidden" name="subject" value="Pronto Capital loan enquiry" />
      <p hidden>
        <label>
          Don’t fill this out if you’re human: <input name="bot-field" />
        </label>
      </p>

      <div className="enquiry-form-header">
        <p className="eyebrow">Loan enquiry</p>
        <h2>{title}</h2>
        <p className="feature-copy">{intro}</p>
      </div>

      <div className="enquiry-grid">
        <label className="field">
          <span>Full name</span>
          <input type="text" name="name" autoComplete="name" required />
        </label>

        <label className="field">
          <span>Email address</span>
          <input type="email" name="email" autoComplete="email" required />
        </label>

        <label className="field">
          <span>Phone number</span>
          <input type="tel" name="phone" autoComplete="tel" />
        </label>

        <label className="field">
          <span>Loan type</span>
          {lockLoanType && defaults?.loanType ? (
            <>
              <input type="hidden" name="loan_type" value={defaults.loanType} />
              <input
                type="text"
                value={defaults.loanType}
                readOnly
                aria-readonly="true"
                aria-label="Loan type (selected)"
              />
            </>
          ) : (
            <select name="loan_type" defaultValue={defaults?.loanType ?? ""} required>
              <option value="" disabled>
                {loanTypes.length > 0 ? "Select a loan type" : "Loading loan types..."}
              </option>
              {loanTypes.map((loanType) => (
                <option key={loanType} value={loanType}>
                  {loanType}
                </option>
              ))}
            </select>
          )}
        </label>

        <label className="field">
          <span id="target-amount-label">Target amount (UGX)</span>
          <input type="hidden" name="target_amount" value={String(selectedAmount)} />
          <input
            type="range"
            min={amountMin}
            max={amountMax}
            step={500000}
            value={selectedAmount}
            onChange={(event) => setSelectedAmount(Number(event.target.value))}
            aria-labelledby="target-amount-label"
          />
          <input
            type="text"
            value={formatCurrency(selectedAmount)}
            readOnly
            aria-readonly="true"
            aria-label="Selected target amount"
          />
        </label>

        <label className="field">
          <span>Preferred repayment period</span>
          <select name="repayment_period" defaultValue={defaults?.repaymentPeriod ?? ""}>
            <option value="" disabled>
              Select a period
            </option>
            <option value="3 months">3 months</option>
            <option value="6 months">6 months</option>
            <option value="9 months">9 months</option>
            <option value="12 months">12 months</option>
          </select>
        </label>

        <label className="field field-full">
          <span>What do you need the loan for?</span>
          <textarea
            name="message"
            rows={5}
            placeholder="Tell Pronto about the purpose, urgency, or any details that can help."
            defaultValue={defaults?.message}
          />
        </label>
      </div>

      <div className="enquiry-form-footer">
        <div className="enquiry-status">
          <p className="muted">
            Indicative results do not guarantee approval. Final terms depend on review,
            affordability, valuation, documentation, and approval.
          </p>
          <div aria-live="polite" aria-atomic="true">
            {status === "success" ? (
              <p className="form-feedback form-feedback-success" role="status">
                Your enquiry has been sent. Pronto Capital can follow up from here.
              </p>
            ) : null}
          </div>
          {status === "error" ? (
            <p
              ref={errorRef}
              className="form-feedback form-feedback-error"
              role="alert"
              tabIndex={-1}
            >
              {errorMessage}
            </p>
          ) : null}
        </div>
        <button
          type="submit"
          className="button"
          disabled={status === "submitting" || status === "success"}
        >
          {status === "submitting" ? "Sending..." : status === "success" ? "Enquiry sent" : submitLabel}
        </button>
      </div>
    </form>
  );
}
