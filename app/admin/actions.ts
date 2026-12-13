"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isChargeFrequency, saveCharges } from "@/lib/charges";
import { MINIMUM_LOAN_AMOUNT } from "@/lib/loan-amounts";
import { getLoanSettings, saveLoanSettings } from "@/lib/loan-settings";
import { getSiteCopy, saveSiteCopy, SITE_COPY_KEYS, type SiteCopy } from "@/lib/site-copy";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth/nextauth";

type ChargeFormValue = Parameters<typeof saveCharges>[0][number];

function parseNumber(formData: FormData, key: string) {
  return Number(formData.get(key));
}

function valueAt(values: FormDataEntryValue[], index: number) {
  return String(values[index] ?? "").trim();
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
  revalidatePath("/products");
  revalidatePath("/products/[id]", "page");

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

export async function updateCharges(formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  const ids = formData.getAll("chargeId");
  const names = formData.getAll("chargeName");
  const amounts = formData.getAll("chargeAmount");
  const frequencies = formData.getAll("chargeFrequency");
  const activeIds = new Set(formData.getAll("chargeActive").map((value) => String(value)));
  const deletedIds = new Set(formData.getAll("chargeDelete").map((value) => String(value)));

  const charges: ChargeFormValue[] = [];
  let hasInvalidCharge = false;

  ids.forEach((idValue, index) => {
    const id = Number(idValue);
    const name = valueAt(names, index);
    const amount = Number(valueAt(amounts, index));
    const frequency = valueAt(frequencies, index);

    if (id > 0 && deletedIds.has(String(id))) return;
    if (!name && amount === 0) return;
    if (!Number.isInteger(id) || id < 0 || !name || Number.isNaN(amount) || amount < 0) {
      hasInvalidCharge = true;
      return;
    }
    if (!isChargeFrequency(frequency)) {
      hasInvalidCharge = true;
      return;
    }

    charges.push({
      id,
      name,
      amount,
      frequency,
      active: activeIds.has(String(id))
    });
  });

  if (hasInvalidCharge) {
    redirect("/admin?status=charges-error");
  }

  await saveCharges(charges);

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/products/[id]", "page");
  revalidatePath("/admin");

  redirect("/admin?status=charges-success");
}
