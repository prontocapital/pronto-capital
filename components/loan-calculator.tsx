"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import {
  calculateActiveChargeBreakdown,
  calculateMonthlyChargeAmount,
  describeChargeFrequency,
  type ChargeBreakdownItem
} from "@/lib/charge-calculations";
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

function calculateSimpleEstimate(
  amount: number,
  termMonths: number,
  settings: LoanSettings,
  charges: Charge[]
) {
  const monthlyInterestRate = settings.monthlyInterestRate / 100;
  const standardCharges = [
    { name: "Processing fee", total: amount * (settings.processingFeeRate / 100) },
    { name: "Legal fee", total: amount * (settings.legalFeeRate / 100) },
    { name: "Insurance fee", total: amount * (settings.insuranceFeeRate / 100) },
    { name: "Security registration", total: settings.securityRegistrationFee },
    { name: "Stamp duty", total: settings.stampDutyFee }
  ].filter((charge) => charge.total > 0);
  const monthlyRecurringCharges = [
    { name: "Administration fee", total: amount * (settings.administrationFeeRate / 100) },
    { name: "Tracking / monitoring fee", total: amount * (settings.monitoringFeeRate / 100) }
  ].filter((charge) => charge.total > 0);
  const adminCharges = calculateActiveChargeBreakdown(charges, termMonths);
  const adminChargesMonthlyTotal = adminCharges.reduce(
    (total, charge) => total + calculateMonthlyChargeAmount(charge),
    0
  );
  const standardChargesTotal = standardCharges.reduce((total, charge) => total + charge.total, 0);
  const monthlyRecurringChargesTotal = monthlyRecurringCharges.reduce(
    (total, charge) => total + charge.total,
    0
  );
  const totalMonthlyFees = monthlyRecurringChargesTotal + adminChargesMonthlyTotal;
  const totalUpfront = standardChargesTotal;
  const netCash = Math.max(0, amount - totalUpfront);
  const totalInterest = amount * monthlyInterestRate * termMonths;
  const monthlyPayment = (amount + totalInterest) / termMonths;
  const monthlyPaymentWithFees = monthlyPayment + totalMonthlyFees;
  const totalRepayment = monthlyPaymentWithFees * termMonths;
  // What the borrower pays in total, measured against cash actually received.
  const totalCostOfBorrowing = totalRepayment - netCash;

  return {
    totalUpfront,
    standardCharges,
    monthlyRecurringCharges,
    adminCharges,
    totalMonthlyFees,
    netCash,
    totalInterest,
    monthlyPayment,
    monthlyPaymentWithFees,
    totalRepayment,
    totalCostOfBorrowing
  };
}

export function LoanCalculator({ settings, products, charges, helperCopy }: Props) {
  const [selectedPurposeId, setSelectedPurposeId] = useState(products[0].id);
  const [amount, setAmount] = useState(8_000_000);
  const [termMonths, setTermMonths] = useState(settings.defaultTermMonths);
  const [isEditingAmount, setIsEditingAmount] = useState(false);
  const [amountText, setAmountText] = useState(() => String(8_000_000));
  const [hasCalculatorStarted, setHasCalculatorStarted] = useState(false);
  const calculatorStartedRef = useRef(false);
  const calculatorCompletedRef = useRef(false);

  const selectedPurpose =
    products.find((product) => product.id === selectedPurposeId) ?? products[0];
  const amountMin = Math.max(settings.minimumAmount, MINIMUM_LOAN_AMOUNT);
  const amountMax = Math.min(settings.maximumAmount, selectedPurpose.maxAmount);

  function noteCalculatorStart(productId: string, productName: string) {
    if (calculatorStartedRef.current) return;
    calculatorStartedRef.current = true;
    setHasCalculatorStarted(true);
    trackEvent("calculator_start", { product_id: productId, product_name: productName });
  }

  function startEditingAmount() {
    setAmountText(String(amount));
    setIsEditingAmount(true);
  }

  function updateAmountFromInput(value: string) {
    const digitsOnly = value.replace(/[^\d]/g, "");
    setAmountText(digitsOnly);

    const parsed = Number(digitsOnly || 0);

    if (!Number.isNaN(parsed)) {
      setAmount(parsed);
    }
  }

  function finishEditingAmount() {
    setAmount((current) => Math.min(Math.max(current, amountMin), amountMax));
    setIsEditingAmount(false);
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

  useEffect(() => {
    if (!hasCalculatorStarted || calculatorCompletedRef.current) return;

    const timer = window.setTimeout(() => {
      if (calculatorCompletedRef.current) return;
      calculatorCompletedRef.current = true;
      trackEvent("calculator_complete", {
        product_id: selectedPurposeId,
        product_name: selectedPurpose.name
      });
    }, 800);

    return () => window.clearTimeout(timer);
  }, [amount, hasCalculatorStarted, selectedPurpose.name, selectedPurposeId, termMonths]);

  const hasAdminCharges = estimate.adminCharges.length > 0;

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
            onChange={(event) => {
              setSelectedPurposeId(event.target.value);
              const optionText = event.target.selectedOptions[0]?.text ?? event.target.value;
              noteCalculatorStart(event.target.value, optionText);
            }}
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
            onChange={(event) => {
              setAmount(Number(event.target.value));
              noteCalculatorStart(selectedPurpose.id, selectedPurpose.name);
            }}
          />
          <div className="input-row">
            <input
              type="text"
              inputMode="numeric"
              value={isEditingAmount ? amountText : formatCurrency(amount)}
              onFocus={startEditingAmount}
              onChange={(event) => {
                updateAmountFromInput(event.target.value);
                noteCalculatorStart(selectedPurpose.id, selectedPurpose.name);
              }}
              onBlur={finishEditingAmount}
              aria-label="Loan amount"
            />
            <div className="input-hint">Up to {formatCurrency(amountMax)} for this option</div>
          </div>
        </div>

        <div className="term-selector">
          <span className="result-label" id="repayment-term-label">How long would you like to repay?</span>
          <div className="chip-row" role="group" aria-labelledby="repayment-term-label">
            {[3, 6, 9, 12].map((months) => (
              <button
                key={months}
                type="button"
                className={`term-chip${termMonths === months ? " is-active" : ""}`}
                aria-pressed={termMonths === months}
                onClick={() => {
                  setTermMonths(months);
                  noteCalculatorStart(selectedPurpose.id, selectedPurpose.name);
                }}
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

      <div className="result-grid result-grid-major" aria-live="polite" aria-atomic="true">
        <div className="result-item">
          <span className="result-label">Estimated final cash disbursed</span>
          <strong className="result-value">{formatCurrency(estimate.netCash)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated monthly repayment</span>
          <strong className="result-value">{formatCurrency(estimate.monthlyPaymentWithFees)}</strong>
        </div>
      </div>

      <div className="result-grid">
        <div className="result-item">
          <span className="result-label">Requested amount</span>
          <strong>{formatCurrency(amount)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Total charges deducted</span>
          <strong>{formatCurrency(estimate.totalUpfront)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Monthly recurring fees</span>
          <strong>{formatCurrency(estimate.totalMonthlyFees)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated total repayment</span>
          <strong>{formatCurrency(estimate.totalRepayment)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Estimated interest charge</span>
          <strong>{formatCurrency(estimate.totalInterest)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Total cost of borrowing</span>
          <strong>{formatCurrency(estimate.totalCostOfBorrowing)}</strong>
        </div>
        <div className="result-item">
          <span className="result-label">Repayment period</span>
          <strong>{termMonths} months</strong>
        </div>
      </div>

      <div className="fee-breakdown">
        <div className="fee-breakdown-head">
          <span className="result-label">Upfront deductions from the requested amount</span>
          <strong>{formatCurrency(estimate.totalUpfront)}</strong>
        </div>

        <div className="fee-breakdown-list">
          {estimate.standardCharges.map((charge) => (
            <div className="fee-row" key={charge.name}>
              <span>{charge.name}</span>
              <strong>{formatCurrency(charge.total)}</strong>
            </div>
          ))}
          <div className="fee-row">
            <span>Cash disbursed to you</span>
            <strong>{formatCurrency(estimate.netCash)}</strong>
          </div>
        </div>
      </div>

      <div className="fee-breakdown">
        <div className="fee-breakdown-head">
          <span className="result-label">Monthly recurring fees</span>
          <strong>{formatCurrency(estimate.totalMonthlyFees)} monthly</strong>
        </div>

        <div className="fee-breakdown-list">
          {estimate.monthlyRecurringCharges.map((charge) => (
            <div className="fee-row" key={charge.name}>
              <span>{charge.name}</span>
              <strong>{formatCurrency(charge.total)} / month</strong>
            </div>
          ))}

          {hasAdminCharges ? (
            estimate.adminCharges.map((charge: ChargeBreakdownItem) => (
              <div className="fee-row" key={charge.id}>
                <span>
                  {charge.name}
                  <small>
                    {formatCurrency(charge.amount)} {describeChargeFrequency(charge.frequency)}
                  </small>
                </span>
                <strong>{formatCurrency(calculateMonthlyChargeAmount(charge))} / month</strong>
              </div>
            ))
          ) : (
            <div className="fee-row">
              <span>No active tracking fees</span>
              <strong>{formatCurrency(0)} / month</strong>
            </div>
          )}
        </div>
      </div>

      <div className="soft-note">
        <strong>How to read this estimate:</strong> the cash disbursed is the requested amount less
        the upfront deductions listed above. The monthly repayment includes the monthly recurring
        fees shown here, and the total cost of borrowing adds upfront deductions, interest and
        monthly fees. Early settlement terms are set out in your loan agreement — ask the team for
        a settlement figure before repaying in full. Final approval still depends on review,
        affordability, valuation, and documentation.
      </div>
    </div>
  );
}
