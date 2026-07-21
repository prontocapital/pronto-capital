import { canUseDatabaseReadFallback, getPool, query } from "@/lib/db";

export const CHARGE_FREQUENCIES = ["daily", "weekly", "monthly"] as const;

export type ChargeFrequency = (typeof CHARGE_FREQUENCIES)[number];

export type Charge = {
  id: number;
  name: string;
  amount: number;
  frequency: ChargeFrequency;
  active: boolean;
  updatedAt: string;
};

export const DEFAULT_CHARGES: Charge[] = [];

export function isChargeFrequency(value: unknown): value is ChargeFrequency {
  return (
    typeof value === "string" &&
    CHARGE_FREQUENCIES.includes(value as ChargeFrequency)
  );
}

export async function getCharges(): Promise<Charge[]> {
  try {
    const result = await query<{
      id: number;
      name: string;
      amount: number;
      frequency: ChargeFrequency;
      active: boolean;
      updated_at: Date;
    }>(
      `select id, name, amount, frequency, active, updated_at
       from public.charges
       order by active desc, name asc, id asc`
    );

    return result.rows.map((row) => ({
      id: row.id,
      name: row.name,
      amount: row.amount,
      frequency: row.frequency,
      active: row.active,
      updatedAt: row.updated_at.toISOString()
    }));
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "42P01") {
      throw new Error("Database not migrated. Run `npm run db:migrate`.");
    }
    if (canUseDatabaseReadFallback(error)) {
      return DEFAULT_CHARGES;
    }
    throw error;
  }
}

export async function saveCharges(charges: Array<Omit<Charge, "updatedAt">>) {
  if (!process.env.DATABASE_URL) {
    throw new Error("Missing DATABASE_URL. Charges updates require a database.");
  }

  const updatedAt = new Date().toISOString();
  const submittedIds = charges
    .map((charge) => charge.id)
    .filter((id) => id > 0);

  const client = await getPool().connect();
  try {
    await client.query("begin");

    if (submittedIds.length > 0) {
      await client.query("delete from public.charges where id <> all($1::int[])", [submittedIds]);
    } else {
      await client.query("delete from public.charges");
    }

    for (const charge of charges) {
      if (charge.id > 0) {
        await client.query(
          `update public.charges
           set name = $1, amount = $2, frequency = $3, active = $4, updated_at = $5
           where id = $6`,
          [charge.name, charge.amount, charge.frequency, charge.active, updatedAt, charge.id]
        );
      } else {
        await client.query(
          `insert into public.charges (name, amount, frequency, active, updated_at)
           values ($1, $2, $3, $4, $5)`,
          [charge.name, charge.amount, charge.frequency, charge.active, updatedAt]
        );
      }
    }

    await client.query("commit");
  } catch (error) {
    await client.query("rollback");
    throw error;
  } finally {
    client.release();
  }
}

export function calculateChargeTotal(charge: Pick<Charge, "amount" | "frequency">, termMonths: number) {
  if (charge.frequency === "daily") {
    return charge.amount * termMonths * 30;
  }

  if (charge.frequency === "weekly") {
    return charge.amount * Math.ceil((termMonths * 52) / 12);
  }

  return charge.amount * termMonths;
}

export function calculateChargesTotal(charges: Charge[], termMonths: number) {
  return charges
    .filter((charge) => charge.active)
    .reduce((total, charge) => total + calculateChargeTotal(charge, termMonths), 0);
}
