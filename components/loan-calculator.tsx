"use client";

import { useEffect, useMemo, useState } from "react";
import type { Charge } from "@/lib/charges";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import type { LoanSettings } from "@/lib/loan-settings";
import type { LoanProduct } from "@/lib/website-content";

type Props = {
  settings: LoanSettings;
  products: LoanProduct[];
  charges: Charge[];
  helperCopy?: string;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-UG", {
    style: "currency",
    currency: "UGX",
    maximumFractionDigits: 0
  }).format(value);
}

function calculateChargeTotal(charge: Pick<Charge, "amount" | "frequency">, termMonths: number) {
  if (charge.frequency === "daily") {
    return charge.amount * termMonths * 30;
  }

  if (charge.frequency === "weekly") {
    return charge.amount * Math.ceil((termMonths * 52) / 12);
  }

  return charge.amount * termMonths;
}

function calculateSimpleEstimate(
  amount: number,
  termMonths: number,
  settings: LoanSettings,
  charges: Charge[]
) {
  const monthlyInterestRate = settings.monthlyInterestRate / 100;
  const processingFee = amount * (settings.processingFeeRate / 100);
  const legalFee = amount * (settings.legalFeeRate / 100);
  const insuranceFee = amount * (settings.insuranceFeeRate / 100);
  const administrationFee = amount * (settings.administrationFeeRate / 100);
  const monitoringFee = amount * (settings.monitoringFeeRate / 100);
  const fixedUpfront = settings.securityRegistrationFee + settings.stampDutyFee;
  const recurringCharges = charges
    .filter((charge) => charge.active)
    .reduce((total, charge) => total + calculateChargeTotal(charge, termMonths), 0);
  const totalUpfront =
    processingFee +
    legalFee +
    insuranceFee +
    administrationFee +
    monitoringFee +
    fixedUpfront +
    recurringCharges;
  const netCash = Math.max(0, amount - totalUpfront);
  const totalInterest = amount * monthlyInterestRate * termMonths;
  const monthlyPayment = (amount + totalInterest) / termMonths;
  const totalRepayment = monthlyPayment * termMonths;

  return {
    totalUpfront,
    recurringCharges,
    netCash,
    totalInterest,
    monthlyPayment,
    totalRepayment
  };
}

export function LoanCalculator({ settings, products, charges, helperCopy }: Props) {
  const [selectedPurposeId, setSelectedPurposeId] = useState(products[0].id);
  const [amount, setAmount] = useState(8_000_000);
  const [termMonths, setTermMonths] = useState(settings.defaultTermMonths);

  const selectedPurpose =
    products.find((product) => product.id === selectedPurposeId) ?? products[0];
  const amountMin = Math.max(settings.minimumAmount, MINIMUM_LOAN_AMOUNT);

  function updateAmountFromInput(value: string) {
    const digitsOnly = value.replace(/[^\d]/g, "");
    const parsed = Number(digitsOnly || 0);

    if (Number.isNaN(parsed)) {
      return;
    }

    setAmount(Math.min(Math.max(parsed, amountMin), amountMax));
  }

  useEffect(() => {
    setTermMonths(settings.defaultTermMonths);
    setAmount((current) =>
      Math.min(
        Math.max(current, amountMin),
        Math.min(settings.maximumAmount, selectedPurpose.maxAmount)
      )
    );
  }, [amountMin, selectedPurpose, settings]);

  const estimate = useMemo(
    () => calculateSimpleEstimate(amount, termMonths, settings, charges),
    [amount, charges, settings, termMonths]
  );

  const amountMax = Math.min(settings.maximumAmount, selectedPurpose.maxAmount);

  return (
    <div className="panel calculator-panel">
      <div className="calculator-header">
        <p className="eyebrow">Quick estimate</p>
        <h3>Choose what you need and see a simple repayment picture.</h3>
        <p className="feature-copy">
          {helperCopy ??
            "This is a friendly estimate to help you plan. Final figures are confirmed after review, valuation, and documentation."}
        </p>
      </div>

      <div className="simple-calculator">
        <div className="field field-full">
          <label htmlFor="loan-type">Which loan type fits your need?</label>
          <select
            id="loan-type"
            value={selectedPurposeId}
            onChange={(event) => setSelectedPurposeId(event.target.value)}
          >
            {products.map((purpose) => (
              <option key={purpose.id} value={purpose.id}>
                {purpose.name}
              </option>
            ))}
          </select>
          <div className="purpose-summary">
            <strong>{selectedPurpose.name}</strong>
            <span>{selectedPurpose.helper}</span>
          </div>
        </div>

        <div className="field field-full">
          <label htmlFor="loan-amount">How much would you like to borrow?</label>
          <input
            id="loan-amount"
            type="range"
            min={amountMin}
            max={amountMax}
            step={500000}
            value={amount}
            onChange={(event) => setAmount(Number(event.target.value))}
          />
          <div className="input-row">
            <input
              type="text"
              inputMode="numeric"
              value={formatCurrency(amount)}
              onChange={(event) => updateAmountFromInput(event.target.value)}
              aria-label="Loan amount"
            />
            <div className="input-hint">Up to {formatCurrency(amountMax)} for this option</div>
          </div>
        </div>

        <div className="term-selector">
          <span className="result-label">How long would you like to repay?</span>
          <div className="chip-row">
            {[3, 6, 9, 12].map((months) => (
              <button
                key={months}
                type="button"
                className={`term-chip${termMonths === months ? " is-active" : ""}`}
                onClick={() => setTermMonths(months)}
              >
                {months} months
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="estimate-highlight">
        <div>
          <span className="result-label">Chosen option</span>
          <strong>{selectedPurpose.name}</strong>
        </div>
        <div>
          <span className="result-label">Typical turnaround</span>
          <strong>{selectedPurpose.turnaround}</strong>
        </div>
      </div>

      <div className="result-grid result-grid-major">
        <div className="result-item">
          <span className="result-label">Estimated cash you may receive</span>
          <strong className="result-value">{formatCurrency(estimate.netCash)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated monthly repayment</span>
          <strong className="result-value">{formatCurrency(estimate.monthlyPayment)}</strong>
        </div>
      </div>

      <div className="result-grid">
        <div className="result-item">
          <span className="result-label">Requested amount</span>
          <strong>{formatCurrency(amount)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated upfront charges</span>
          <strong>{formatCurrency(estimate.totalUpfront)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Recurring charges in estimate</span>
          <strong>{formatCurrency(estimate.recurringCharges)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated total repayment</span>
          <strong>{formatCurrency(estimate.totalRepayment)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Repayment period</span>
          <strong>{termMonths} months</strong>
        </div>
      </div>

      <div className="soft-note">
        <strong>Good to know:</strong> most products are secured by a motor vehicle logbook, and
        final approval depends on review, affordability, valuation, and documentation.
      </div>
    </div>
  );
}
