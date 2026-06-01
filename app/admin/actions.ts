"use server";

import { redirect } from "next/navigation";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { getLoanSettings, saveLoanSettings } from "@/lib/loan-settings";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/nextauth";

function parseNumber(formData: FormData, key: string) {
  return Number(formData.get(key));
}

export async function updateLoanSettings(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const currentSettings = await getLoanSettings();

  const nextSettings = {
    monthlyInterestRate: parseNumber(formData, "monthlyInterestRate"),
    processingFeeRate: parseNumber(formData, "processingFeeRate"),
    legalFeeRate: parseNumber(formData, "legalFeeRate"),
    insuranceFeeRate: parseNumber(formData, "insuranceFeeRate"),
    monthlyAdministrationFee: parseNumber(formData, "monthlyAdministrationFee"),
    trackingFeeMonthly: parseNumber(formData, "trackingFeeMonthly"),
    parkingFeePerDay: parseNumber(formData, "parkingFeePerDay"),
    securityRegistrationFee: parseNumber(formData, "securityRegistrationFee"),
    stampDutyFee: parseNumber(formData, "stampDutyFee"),
    decaveatingFee: parseNumber(formData, "decaveatingFee"),
    minimumAmount: parseNumber(formData, "minimumAmount"),
    maximumAmount: parseNumber(formData, "maximumAmount"),
    defaultTermMonths: parseNumber(formData, "defaultTermMonths"),
    updatedAt: new Date().toISOString()
  };

  const hasInvalidValue =
    Object.values(nextSettings).some((value) => typeof value === "number" && Number.isNaN(value)) ||
    nextSettings.minimumAmount < MINIMUM_LOAN_AMOUNT ||
    nextSettings.maximumAmount < nextSettings.minimumAmount ||
    nextSettings.defaultTermMonths < 1;

  if (hasInvalidValue) {
    redirect("/admin?status=error");
  }

  await saveLoanSettings({
    ...currentSettings,
    ...nextSettings
  });

  redirect("/admin?status=success");
}
