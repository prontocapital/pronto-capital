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

const settingsPath = path.join(process.cwd(), "data", "loan-settings.json");

export async function getLoanSettings(): Promise<LoanSettings> {
  const raw = await fs.readFile(settingsPath, "utf8");
  return JSON.parse(raw) as LoanSettings;
}

export async function saveLoanSettings(settings: LoanSettings) {
  await fs.writeFile(settingsPath, `${JSON.stringify(settings, null, 2)}\n`, "utf8");
}
