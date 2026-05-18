"use client";

import { useState, FormEvent } from "react";

type EnquiryFormProps = {
  context: string;
  title?: string;
  intro?: string;
  submitLabel?: string;
  className?: string;
};

type FormStatus = "idle" | "submitting" | "success" | "error";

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
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });

      if (response.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className={`panel enquiry-form${className ? ` ${className}` : ""}`}>
        <div className="enquiry-form-header">
          <p className="eyebrow">Loan enquiry</p>
          <h2>Enquiry received</h2>
          <p className="feature-copy">
            Thank you for reaching out. The Pronto Capital team will follow up with the right next step for your lending need.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      className={`panel enquiry-form${className ? ` ${className}` : ""}`}
      name="pronto-enquiry"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={handleSubmit}
    >
      <input type="hidden" name="form-name" value="pronto-enquiry" />
      <input type="hidden" name="page-context" value={context} />
      <input type="hidden" name="subject" value="Pronto Capital loan enquiry" />
      <p hidden>
        <label>
          Don't fill this out if you're human: <input name="bot-field" />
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
        <p className="muted">
          Indicative results do not guarantee approval. Final terms depend on review,
          affordability, valuation, documentation, and approval.
        </p>
        <button type="submit" className="button" disabled={status === "submitting"}>
          {status === "submitting" ? "Sending…" : submitLabel}
        </button>
        {status === "error" && (
          <p className="muted" style={{ color: "red" }}>
            Something went wrong. Please try again or email us directly.
          </p>
        )}
      </div>
    </form>
  );
}
