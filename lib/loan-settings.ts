import { canUseDatabaseReadFallback, query } from "@/lib/db";

export type LoanSettings = {
  monthlyInterestRate: number;
  processingFeeRate: number;
  legalFeeRate: number;
  insuranceFeeRate: number;
  administrationFeeRate: number;
  monitoringFeeRate: number;
  parkingFeePerDay: number;
  securityRegistrationFee: number;
  stampDutyFee: number;
  decaveatingFee: number;
  minimumAmount: number;
  maximumAmount: number;
  defaultTermMonths: number;
  updatedAt: string;
};

export const DEFAULT_LOAN_SETTINGS: LoanSettings = {
  monthlyInterestRate: 2.8,
  processingFeeRate: 7,
  legalFeeRate: 1.5,
  insuranceFeeRate: 2,
  administrationFeeRate: 2,
  monitoringFeeRate: 1,
  parkingFeePerDay: 5000,
  securityRegistrationFee: 225000,
  stampDutyFee: 15000,
  decaveatingFee: 100000,
  minimumAmount: 5000000,
  maximumAmount: 60000000,
  defaultTermMonths: 6,
  updatedAt: "2026-05-17T00:00:00.000Z"
};

export async function getLoanSettings(): Promise<LoanSettings> {
  let result;
  try {
    result = await query<{
      monthly_interest_rate: number;
      processing_fee_rate: number;
      legal_fee_rate: number;
      insurance_fee_rate: number;
      administration_fee_rate: number;
      monitoring_fee_rate: number;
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
      administration_fee_rate,
      monitoring_fee_rate,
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
    if (canUseDatabaseReadFallback(error)) {
      return DEFAULT_LOAN_SETTINGS;
    }
    throw error;
  }

  const row = result.rows[0];
  if (!row) {
    return DEFAULT_LOAN_SETTINGS;
  }

  return {
    monthlyInterestRate: row.monthly_interest_rate,
    processingFeeRate: row.processing_fee_rate,
    legalFeeRate: row.legal_fee_rate,
    insuranceFeeRate: row.insurance_fee_rate,
    administrationFeeRate: row.administration_fee_rate,
    monitoringFeeRate: row.monitoring_fee_rate,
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
      administration_fee_rate = $5,
      monitoring_fee_rate = $6,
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
      settings.administrationFeeRate,
      settings.monitoringFeeRate,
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
