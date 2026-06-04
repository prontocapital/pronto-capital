"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { getLoanSettings, saveLoanSettings } from "@/lib/loan-settings";
import { getSiteCopy, saveSiteCopy, SITE_COPY_KEYS, type SiteCopy } from "@/lib/site-copy";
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
    administrationFeeRate: parseNumber(formData, "administrationFeeRate"),
    monitoringFeeRate: parseNumber(formData, "monitoringFeeRate"),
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

  revalidatePath("/");

  redirect("/admin?status=success");
}

export async function updateSiteCopy(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const currentCopy = await getSiteCopy();
  const nextCopy = SITE_COPY_KEYS.reduce<SiteCopy>(
    (copy, key) => ({
      ...copy,
      [key]: String(formData.get(key) ?? currentCopy[key]).trim()
    }),
    currentCopy
  );

  const hasEmptyValue = SITE_COPY_KEYS.some((key) => nextCopy[key].length === 0);

  if (hasEmptyValue) {
    redirect("/admin?status=copy-error");
  }

  await saveSiteCopy(nextCopy);

  revalidatePath("/");
  revalidatePath("/contact");
  revalidatePath("/terms");
  revalidatePath("/privacy");

  redirect("/admin?status=copy-success");
}
