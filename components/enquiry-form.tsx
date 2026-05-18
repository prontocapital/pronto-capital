"use client";

import { useState } from "react";

type EnquiryFormProps = {
  context: string;
  title?: string;
  intro?: string;
  submitLabel?: string;
  className?: string;
};

const loanTypes = [
  "Emergency Express Loan",
  "School Fees Loan",
  "Motor Vehicle Loan",
  "Bridge Business Loan",
  "Invoice Financing / LPO Loan",
  "Side Hustle Loan",
  "Home Improvement Loan",
  "Personal Loan"
];

export function EnquiryForm({
  context,
  title = "Make an enquiry",
  intro = "Share a few details and the Pronto team can follow up with the right next step.",
  submitLabel = "Send enquiry",
  className
}: EnquiryFormProps) {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = new URLSearchParams();

    for (const [key, value] of formData.entries()) {
      payload.append(key, String(value));
    }

    setStatus("submitting");

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: payload.toString()
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form
      className={`panel enquiry-form${className ? ` ${className}` : ""}`}
      name="pronto-enquiry"
      method="POST"
      action="/contact"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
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
          <select name="loan_type" defaultValue="" required>
            <option value="" disabled>
              Select a loan type
            </option>
            {loanTypes.map((loanType) => (
              <option key={loanType} value={loanType}>
                {loanType}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span>Target amount (UGX)</span>
          <input type="text" name="target_amount" inputMode="numeric" />
        </label>

        <label className="field">
          <span>Preferred repayment period</span>
          <select name="repayment_period" defaultValue="">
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
            required
          />
        </label>
      </div>

      <div className="enquiry-form-footer">
        <div className="enquiry-status">
          <p className="muted">
            Indicative results do not guarantee approval. Final terms depend on review,
            affordability, valuation, documentation, and approval.
          </p>
          {status === "success" ? (
            <p className="form-feedback form-feedback-success">
              Your enquiry has been sent. Pronto Capital can follow up from here.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="form-feedback form-feedback-error">
              Submission failed. Please try again in a moment or use the email contact option.
            </p>
          ) : null}
        </div>
        <button type="submit" className="button">
          {status === "submitting" ? "Sending..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
