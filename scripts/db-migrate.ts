import dotenv from "dotenv";
import path from "node:path";
import bcrypt from "bcryptjs";
import { closePool, query } from "../lib/db";
import { loanProducts } from "./content-seeds/loan-products";
import { faqItems } from "./content-seeds/faqs";
import { blogPosts } from "./content-seeds/blog-posts";
import { galleryImages } from "./content-seeds/gallery-images";

dotenv.config({ path: path.join(process.cwd(), ".env") });
dotenv.config({ path: path.join(process.cwd(), ".env.local"), override: true });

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

const loanSettingsSeed: LoanSettingsSeed = {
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

const siteCopySeed: SiteCopySeed = {
  homeHeroEyebrow: "Money for moments that matter",
  homeHeroHeadline: "When pressure rises, Pronto helps you take the next step.",
  homeHeroBody:
    "A loan is rarely just about money. It is about keeping a child in school, restocking a shop, repairing a home, moving with reliable transport, or settling an urgent need before it grows heavier. Pronto Capital helps Ugandan borrowers see a clearer path from worry to action.",
  homeAboutHeadline: "Short-term lending for people carrying real responsibilities.",
  productsEyebrow: "Find your fit",
  productsHeadline: "The right loan for the need in front of you.",
  productsBody:
    "School fees. Business stock. A reliable car. A home project. An urgent personal need. Choose the product that matches your moment and see how Pronto can help.",
  calculatorHeadline: "Know your direction before you apply.",
  calculatorBody:
    "Choose a product, enter the amount you need, and see an indicative view of your likely cash received, upfront charges, and monthly repayment. Fewer surprises. More confidence.",
  calculatorHelperCopy:
    "This is a friendly estimate to help you plan. Final figures are confirmed after review, valuation, and documentation.",
  contactHeroHeadline: "Make your next step simple and informed.",
  contactHeroBody:
    "Whether you are enquiring about an urgent need, school fees, business funding, or a personal facility, the strongest place to begin is with a clear estimate and a short, practical enquiry.",
  contactEmail: "info@prontocapital.ug",
  termsHeadline: "The website terms that guide enquiries, information, and use of this site.",
  termsIntro:
    "These terms explain how Pronto Capital presents information online, how indicative estimates work, and how website visitors should use the site before any lending decision is made.",
  privacyHeadline: "How personal data is collected, used, shared, and protected.",
  privacyIntro:
    "This Privacy Policy explains how Pronto Capital handles personal information obtained through the website, calculators, forms, customer-support channels, and any linked application journey."
};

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

  await query(`
    create table if not exists public.website_content (
      key text primary key,
      payload jsonb not null,
      updated_at timestamptz not null default now()
    )
  `);

  await query(`
    create table if not exists public.charges (
      id serial primary key,
      name text not null,
      amount double precision not null check (amount >= 0),
      frequency text not null check (frequency in ('daily', 'weekly', 'monthly')),
      active boolean not null default true,
      created_at timestamptz not null default now(),
      updated_at timestamptz not null default now()
    )
  `);

  await query(`
    create table if not exists public.enquiries (
      id serial primary key,
      name text not null,
      email text not null,
      phone text,
      loan_type text,
      target_amount double precision,
      repayment_period text,
      message text,
      page_context text,
      status text not null default 'new',
      created_at timestamptz not null default now()
    )
  `);

  await query(
    "create index if not exists enquiries_created_at_idx on public.enquiries (created_at desc)"
  );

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
        loanSettingsSeed.monthlyInterestRate,
        loanSettingsSeed.processingFeeRate,
        loanSettingsSeed.legalFeeRate,
        loanSettingsSeed.insuranceFeeRate,
        loanSettingsSeed.administrationFeeRate,
        loanSettingsSeed.monitoringFeeRate,
        loanSettingsSeed.parkingFeePerDay,
        loanSettingsSeed.securityRegistrationFee,
        loanSettingsSeed.stampDutyFee,
        loanSettingsSeed.decaveatingFee,
        loanSettingsSeed.minimumAmount,
        loanSettingsSeed.maximumAmount,
        loanSettingsSeed.defaultTermMonths,
        loanSettingsSeed.updatedAt
      ]
    );
  }

  const siteCopyUpdatedAt = new Date().toISOString();

  for (const [key, value] of Object.entries(siteCopySeed)) {
    await query(
      `insert into public.site_copy (key, value, updated_at)
       values ($1, $2, $3)
       on conflict (key) do nothing`,
      [key, value, siteCopyUpdatedAt]
    );
  }

  const websiteContentSeed = {
    loanProducts,
    faqs: faqItems,
    blogPosts,
    galleryImages
  };

  for (const [key, payload] of Object.entries(websiteContentSeed)) {
    await query(
      `insert into public.website_content (key, payload, updated_at)
       values ($1, $2::jsonb, $3)
       on conflict (key) do nothing`,
      [key, JSON.stringify(payload), siteCopyUpdatedAt]
    );
  }

  // FAQ copy is maintained in source and should be refreshed on every migration.
  await query(
    `insert into public.website_content (key, payload, updated_at)
     values ('faqs', $1::jsonb, $2)
     on conflict (key) do update
     set payload = excluded.payload, updated_at = excluded.updated_at`,
    [JSON.stringify(faqItems), siteCopyUpdatedAt]
  );

  const charges = await query<{ count: string }>(
    "select count(*)::text as count from public.charges"
  );
  if (Number(charges.rows[0]?.count ?? 0) === 0) {
    await query(
      `insert into public.charges (name, amount, frequency, active, updated_at)
       values ($1, $2, $3, true, $4)`,
      ["Tracking cost", 0, "monthly", siteCopyUpdatedAt]
    );
  }
}

migrate()
  .then(() => {
    console.log("DB migrations complete.");
  })
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closePool();
  });
