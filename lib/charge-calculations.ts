import type { Charge, ChargeFrequency } from "@/lib/charges";

export type ChargeBreakdownItem = {
  id: number;
  name: string;
  amount: number;
  frequency: ChargeFrequency;
  total: number;
};

export function calculateChargeTotal(charge: Pick<Charge, "amount" | "frequency">, termMonths: number) {
  if (charge.frequency === "daily") {
    return charge.amount * termMonths * 30;
  }

  if (charge.frequency === "weekly") {
    return charge.amount * Math.ceil((termMonths * 52) / 12);
  }

  return charge.amount * termMonths;
}

export function calculateMonthlyChargeAmount(charge: Pick<Charge, "amount" | "frequency">) {
  if (charge.frequency === "daily") {
    return charge.amount * 30;
  }

  if (charge.frequency === "weekly") {
    return charge.amount * 52 / 12;
  }

  return charge.amount;
}

export function describeChargeFrequency(frequency: ChargeFrequency) {
  if (frequency === "daily") {
    return "daily";
  }

  if (frequency === "weekly") {
    return "weekly";
  }

  return "monthly";
}

export function calculateActiveChargeBreakdown(charges: Charge[], termMonths: number): ChargeBreakdownItem[] {
  return charges
    .filter((charge) => charge.active)
    .map((charge) => ({
      id: charge.id,
      name: charge.name,
      amount: charge.amount,
      frequency: charge.frequency,
      total: calculateChargeTotal(charge, termMonths)
    }));
}

export function calculateChargesTotal(charges: Charge[], termMonths: number) {
  return calculateActiveChargeBreakdown(charges, termMonths)
    .reduce((total, charge) => total + charge.total, 0);
}

export function calculateMonthlyChargesTotal(charges: Charge[]) {
  return charges
    .filter((charge) => charge.active)
    .reduce((total, charge) => total + calculateMonthlyChargeAmount(charge), 0);
}
