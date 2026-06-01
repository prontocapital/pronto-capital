import { query } from "@/lib/db";
import { promises as fs } from "node:fs";
import path from "node:path";

export type LoanSettings = {
  monthlyInterestRate: number;
  processingFeeRate: number;
  legalFeeRate: number;
  insuranceFeeRate: number;
  monthlyAdministrationFee: number;
  trackingFeeMonthly: number;
  parkingFeePerDay: number;
  securityRegistrationFee: number;
  stampDutyFee: number;
  decaveatingFee: number;
  minimumAmount: number;
  maximumAmount: number;
  defaultTermMonths: number;
  updatedAt: string;
};

async function readFallbackLoanSettings(): Promise<LoanSettings> {
  const settingsPath = path.join(process.cwd(), "data", "loan-settings.json");
  const raw = await fs.readFile(settingsPath, "utf8");
  return JSON.parse(raw) as LoanSettings;
}

function isTransientDatabaseError(error: unknown) {
  const code = (error as { code?: string } | null)?.code;
  return (
    code === "ENOTFOUND" ||
    code === "ECONNRESET" ||
    code === "ETIMEDOUT" ||
    code === "EAI_AGAIN" ||
    code === "ECONNREFUSED"
  );
}

export async function getLoanSettings(): Promise<LoanSettings> {
  if (!process.env.DATABASE_URL) {
    return readFallbackLoanSettings();
  }

  let result;
  try {
    result = await query<{
      monthly_interest_rate: number;
      processing_fee_rate: number;
      legal_fee_rate: number;
      insurance_fee_rate: number;
      monthly_administration_fee: number;
      tracking_fee_monthly: number;
      parking_fee_per_day: number;
      security_registration_fee: number;
      stamp_duty_fee: number;
      decaveating_fee: number;
      minimum_amount: number;
      maximum_amount: number;
      default_term_months: number;
      updated_at: Date;
    }>(`select
      monthly_interest_rate,
      processing_fee_rate,
      legal_fee_rate,
      insurance_fee_rate,
      monthly_administration_fee,
      tracking_fee_monthly,
      parking_fee_per_day,
      security_registration_fee,
      stamp_duty_fee,
      decaveating_fee,
      minimum_amount,
      maximum_amount,
      default_term_months,
      updated_at
    from public.loan_settings where id = 1 limit 1`);
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "42P01") {
      throw new Error("Database not migrated. Run `npm run db:migrate`.");
    }
    if (isTransientDatabaseError(error)) {
      console.warn("Loan settings database unavailable. Falling back to local defaults.", error);
      return readFallbackLoanSettings();
    }
    throw error;
  }

  const row = result.rows[0];
  if (!row) {
    throw new Error("Loan settings not initialized. Run with DATABASE_URL + ADMIN_PASSWORD to seed.");
  }

  return {
    monthlyInterestRate: row.monthly_interest_rate,
    processingFeeRate: row.processing_fee_rate,
    legalFeeRate: row.legal_fee_rate,
    insuranceFeeRate: row.insurance_fee_rate,
    monthlyAdministrationFee: row.monthly_administration_fee,
    trackingFeeMonthly: row.tracking_fee_monthly,
    parkingFeePerDay: row.parking_fee_per_day,
    securityRegistrationFee: row.security_registration_fee,
    stampDutyFee: row.stamp_duty_fee,
    decaveatingFee: row.decaveating_fee,
    minimumAmount: row.minimum_amount,
    maximumAmount: row.maximum_amount,
    defaultTermMonths: row.default_term_months,
    updatedAt: row.updated_at.toISOString()
  };
}

export async function saveLoanSettings(settings: LoanSettings) {
  if (!process.env.DATABASE_URL) {
    throw new Error("Missing DATABASE_URL. Loan settings updates require a database.");
  }

  await query(
    `update public.loan_settings set
      monthly_interest_rate = $1,
      processing_fee_rate = $2,
      legal_fee_rate = $3,
      insurance_fee_rate = $4,
      monthly_administration_fee = $5,
      tracking_fee_monthly = $6,
      parking_fee_per_day = $7,
      security_registration_fee = $8,
      stamp_duty_fee = $9,
      decaveating_fee = $10,
      minimum_amount = $11,
      maximum_amount = $12,
      default_term_months = $13,
      updated_at = $14
    where id = 1`,
    [
      settings.monthlyInterestRate,
      settings.processingFeeRate,
      settings.legalFeeRate,
      settings.insuranceFeeRate,
      settings.monthlyAdministrationFee,
      settings.trackingFeeMonthly,
      settings.parkingFeePerDay,
      settings.securityRegistrationFee,
      settings.stampDutyFee,
      settings.decaveatingFee,
      settings.minimumAmount,
      settings.maximumAmount,
      settings.defaultTermMonths,
      settings.updatedAt
    ]
  );
}
