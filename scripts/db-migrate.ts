import dotenv from "dotenv";
import { promises as fs } from "node:fs";
import path from "node:path";
import bcrypt from "bcryptjs";
import { query } from "../lib/db";

dotenv.config({ path: path.join(process.cwd(), ".env.local"), override: true });
dotenv.config({ path: path.join(process.cwd(), ".env"), override: true });

type LoanSettingsSeed = {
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

type SiteCopySeed = Record<string, string>;

async function migrate() {
  if (!process.env.DATABASE_URL) {
    throw new Error("Missing DATABASE_URL. Put it in .env.local (recommended) or .env.");
  }

  await query("create schema if not exists public");
  await query("set search_path to public");

  await query(`
    create table if not exists public.admin_users (
      id integer primary key,
      password_hash text not null,
      disabled boolean not null default false,
      created_at timestamptz not null default now()
    )
  `);

  await query(`
    create table if not exists public.loan_settings (
      id integer primary key,
      monthly_interest_rate double precision not null,
      processing_fee_rate double precision not null,
      legal_fee_rate double precision not null,
      insurance_fee_rate double precision not null,
      administration_fee_rate double precision not null,
      monitoring_fee_rate double precision not null,
      parking_fee_per_day double precision not null,
      security_registration_fee double precision not null,
      stamp_duty_fee double precision not null,
      decaveating_fee double precision not null,
      minimum_amount double precision not null,
      maximum_amount double precision not null,
      default_term_months integer not null,
      updated_at timestamptz not null
    )
  `);

  await query(`
    create table if not exists public.site_copy (
      key text primary key,
      value text not null,
      updated_at timestamptz not null
    )
  `);

  await query(
    "alter table public.loan_settings add column if not exists administration_fee_rate double precision not null default 2"
  );
  await query(
    "alter table public.loan_settings add column if not exists monitoring_fee_rate double precision not null default 1"
  );
  await query(`
    update public.loan_settings set
      processing_fee_rate = case when processing_fee_rate = 5 then 7 else processing_fee_rate end,
      insurance_fee_rate = case when insurance_fee_rate = 1.5 then 2 else insurance_fee_rate end,
      administration_fee_rate = case when administration_fee_rate = 0 then 2 else administration_fee_rate end,
      monitoring_fee_rate = case when monitoring_fee_rate = 0 then 1 else monitoring_fee_rate end
    where id = 1
  `);

  const users = await query<{ count: string }>(
    "select count(*)::text as count from public.admin_users"
  );
  if (Number(users.rows[0]?.count ?? 0) === 0) {
    const password = process.env.ADMIN_PASSWORD;
    if (!password) {
      throw new Error(
        "No admin user exists yet. Set ADMIN_PASSWORD once to bootstrap the initial admin user."
      );
    }
    const passwordHash = await bcrypt.hash(password, 12);
    await query("insert into public.admin_users (id, password_hash) values (1, $1)", [
      passwordHash
    ]);
  }

  const settings = await query<{ count: string }>(
    "select count(*)::text as count from public.loan_settings"
  );
  if (Number(settings.rows[0]?.count ?? 0) === 0) {
    const settingsPath = path.join(process.cwd(), "data", "loan-settings.json");
    const raw = await fs.readFile(settingsPath, "utf8");
    const seed = JSON.parse(raw) as LoanSettingsSeed;

    await query(
      `insert into public.loan_settings (
        id,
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
      ) values (
        1,$1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14
      )`,
      [
        seed.monthlyInterestRate,
        seed.processingFeeRate,
        seed.legalFeeRate,
        seed.insuranceFeeRate,
        seed.administrationFeeRate,
        seed.monitoringFeeRate,
        seed.parkingFeePerDay,
        seed.securityRegistrationFee,
        seed.stampDutyFee,
        seed.decaveatingFee,
        seed.minimumAmount,
        seed.maximumAmount,
        seed.defaultTermMonths,
        seed.updatedAt
      ]
    );
  }

  const siteCopyPath = path.join(process.cwd(), "data", "site-copy.json");
  const siteCopyRaw = await fs.readFile(siteCopyPath, "utf8");
  const siteCopySeed = JSON.parse(siteCopyRaw) as SiteCopySeed;

  const siteCopyUpdatedAt = new Date().toISOString();

  for (const [key, value] of Object.entries(siteCopySeed)) {
    await query(
      `insert into public.site_copy (key, value, updated_at)
       values ($1, $2, $3)
       on conflict (key) do nothing`,
      [key, value, siteCopyUpdatedAt]
    );
  }
}

migrate()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("DB migrations complete.");
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exitCode = 1;
  });
