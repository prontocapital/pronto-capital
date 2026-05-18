import type { LoanSettings } from "@/lib/loan-settings";

export const SEGMENT_POLICIES = {
  salaried: {
    label: "Salaried individual",
    dsrLimit: 0.4,
    minLtv: 0.5,
    maxLtv: 0.6,
    policyCap: 20_000_000
  },
  trader: {
    label: "Trader / informal retail",
    dsrLimit: 0.45,
    minLtv: 0.45,
    maxLtv: 0.55,
    policyCap: 20_000_000
  },
  msme: {
    label: "MSME",
    dsrLimit: 0.5,
    minLtv: 0.4,
    maxLtv: 0.55,
    policyCap: 60_000_000
  },
  enterprise: {
    label: "Small enterprise / company",
    dsrLimit: 0.5,
    minLtv: 0.35,
    maxLtv: 0.5,
    policyCap: 60_000_000
  },
  motorcycle: {
    label: "Motorcycle-backed lending",
    dsrLimit: 0.45,
    minLtv: 0.3,
    maxLtv: 0.45,
    policyCap: 20_000_000
  }
} as const;

export type CustomerSegment = keyof typeof SEGMENT_POLICIES;

export type MonitoringOption = "tracking" | "parking";

export type LoanCalculationInput = {
  customerSegment: CustomerSegment;
  verifiedNetMonthlyIncome: number;
  existingMonthlyDebt: number;
  collateralForcedSaleValue: number;
  desiredGrossLoanAmount: number;
  termMonths: number;
  riskScore: number;
  monitoringOption: MonitoringOption;
  parkingDaysPerMonth: number;
};

export type LoanCalculationResult = {
  grossApprovalAmount: number;
  indicativeMaximumGrossEligibility: number;
  affordabilityBasedMaxGrossLoan: number;
  collateralBasedMaxGrossLoan: number;
  policyCap: number;
  totalUpfrontDeductions: number;
  netDisbursableAmount: number;
  totalInterest: number;
  monthlyAdministrationFee: number;
  selectedMonitoringFee: number;
  legalFee: number;
  insuranceFee: number;
  processingFee: number;
  securityRegistrationFee: number;
  stampDutyFee: number;
  decaveatingFee: number;
  monthlyInstallment: number;
  repaymentTotalBeforeClosure: number;
  dsrLimit: number;
  dsrAfterProposedLoan: number;
  allowedLtv: number;
  pricingTier: string;
  decision: string;
};

function roundTo(value: number, unit: number) {
  return Math.round(value / unit) * unit;
}

function pmt(rate: number, periods: number, principal: number) {
  if (rate === 0) {
    return principal / periods;
  }

  return (principal * rate) / (1 - Math.pow(1 + rate, -periods));
}

function getAllowedLtv(segment: CustomerSegment, riskScore: number) {
  const policy = SEGMENT_POLICIES[segment];

  if (riskScore < 60) {
    return 0;
  }

  const score = Math.min(100, Math.max(60, riskScore));
  const ratio = (score - 60) / 40;

  return Math.max(policy.minLtv, Math.min(policy.maxLtv, policy.minLtv + ratio * (policy.maxLtv - policy.minLtv)));
}

function getPricingTier(riskScore: number) {
  if (riskScore >= 80) {
    return "Tier 1 - Strong";
  }

  if (riskScore >= 70) {
    return "Tier 2 - Good";
  }

  if (riskScore >= 60) {
    return "Tier 4 - Senior review";
  }

  return "Decline";
}

export function calculateLoan(
  input: LoanCalculationInput,
  settings: LoanSettings
): LoanCalculationResult {
  const policy = SEGMENT_POLICIES[input.customerSegment];
  const monthlyInterestRate = settings.monthlyInterestRate / 100;
  const allowedLtv = getAllowedLtv(input.customerSegment, input.riskScore);
  const selectedMonitoringFee =
    input.monitoringOption === "tracking"
      ? settings.trackingFeeMonthly
      : settings.parkingFeePerDay * input.parkingDaysPerMonth;

  const monthlyFeesIncludedInInstallment =
    settings.monthlyAdministrationFee + selectedMonitoringFee;
  const monthlyRepaymentCapacity = Math.max(
    0,
    input.verifiedNetMonthlyIncome * policy.dsrLimit - input.existingMonthlyDebt
  );

  const affordabilityBasedMaxGrossLoan =
    monthlyRepaymentCapacity <= monthlyFeesIncludedInInstallment
      ? 0
      : roundTo(
          ((monthlyRepaymentCapacity - monthlyFeesIncludedInInstallment) *
            (1 - Math.pow(1 + monthlyInterestRate, -input.termMonths))) /
            monthlyInterestRate,
          10_000
        );

  const collateralBasedMaxGrossLoan = roundTo(
    input.collateralForcedSaleValue * allowedLtv,
    10_000
  );

  const indicativeMaximumGrossEligibility = Math.max(
    0,
    Math.min(
      affordabilityBasedMaxGrossLoan,
      collateralBasedMaxGrossLoan,
      policy.policyCap
    )
  );

  const grossApprovalAmount =
    input.desiredGrossLoanAmount > 0
      ? Math.min(input.desiredGrossLoanAmount, indicativeMaximumGrossEligibility)
      : indicativeMaximumGrossEligibility;

  const processingFee = grossApprovalAmount * (settings.processingFeeRate / 100);
  const legalFee = grossApprovalAmount * (settings.legalFeeRate / 100);
  const insuranceFee = grossApprovalAmount * (settings.insuranceFeeRate / 100);
  const securityRegistrationFee = settings.securityRegistrationFee;
  const stampDutyFee = settings.stampDutyFee;
  const decaveatingFee = settings.decaveatingFee;
  const totalUpfrontDeductions =
    processingFee + legalFee + insuranceFee + securityRegistrationFee + stampDutyFee;
  const netDisbursableAmount = Math.max(0, grossApprovalAmount - totalUpfrontDeductions);

  const amortizedMonthlyRepayment =
    grossApprovalAmount <= 0 ? 0 : pmt(monthlyInterestRate, input.termMonths, grossApprovalAmount);
  const monthlyInstallment = roundTo(
    amortizedMonthlyRepayment + monthlyFeesIncludedInInstallment,
    1_000
  );
  const totalInterest = Math.max(
    0,
    amortizedMonthlyRepayment * input.termMonths - grossApprovalAmount
  );
  const repaymentTotalBeforeClosure = monthlyInstallment * input.termMonths + totalUpfrontDeductions;
  const dsrAfterProposedLoan =
    input.verifiedNetMonthlyIncome > 0
      ? (input.existingMonthlyDebt + monthlyInstallment) / input.verifiedNetMonthlyIncome
      : 0;

  let decision = "Indicative pass subject to verification";

  if (input.riskScore < 60) {
    decision = "Decline - below minimum score";
  } else if (grossApprovalAmount <= 0) {
    decision = "Decline / resize - affordability or collateral cap";
  } else if (dsrAfterProposedLoan > policy.dsrLimit) {
    decision = "Resize - DSR breach";
  } else if (grossApprovalAmount > collateralBasedMaxGrossLoan) {
    decision = "Resize - LTV breach";
  } else if (input.riskScore < 70) {
    decision = "Senior review required";
  }

  return {
    grossApprovalAmount,
    indicativeMaximumGrossEligibility,
    affordabilityBasedMaxGrossLoan,
    collateralBasedMaxGrossLoan,
    policyCap: policy.policyCap,
    totalUpfrontDeductions,
    netDisbursableAmount,
    totalInterest,
    monthlyAdministrationFee: settings.monthlyAdministrationFee,
    selectedMonitoringFee,
    legalFee,
    insuranceFee,
    processingFee,
    securityRegistrationFee,
    stampDutyFee,
    decaveatingFee,
    monthlyInstallment,
    repaymentTotalBeforeClosure,
    dsrLimit: policy.dsrLimit,
    dsrAfterProposedLoan,
    allowedLtv,
    pricingTier: getPricingTier(input.riskScore),
    decision
  };
}
