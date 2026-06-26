import { canUseDatabaseReadFallback, query } from "@/lib/db";

export type SiteCopy = {
  homeHeroEyebrow: string;
  homeHeroHeadline: string;
  homeHeroBody: string;
  homeAboutHeadline: string;
  productsEyebrow: string;
  productsHeadline: string;
  productsBody: string;
  calculatorHeadline: string;
  calculatorBody: string;
  calculatorHelperCopy: string;
  contactHeroHeadline: string;
  contactHeroBody: string;
  contactEmail: string;
  termsHeadline: string;
  termsIntro: string;
  privacyHeadline: string;
  privacyIntro: string;
};

export const SITE_COPY_KEYS = [
  "homeHeroEyebrow",
  "homeHeroHeadline",
  "homeHeroBody",
  "homeAboutHeadline",
  "productsEyebrow",
  "productsHeadline",
  "productsBody",
  "calculatorHeadline",
  "calculatorBody",
  "calculatorHelperCopy",
  "contactHeroHeadline",
  "contactHeroBody",
  "contactEmail",
  "termsHeadline",
  "termsIntro",
  "privacyHeadline",
  "privacyIntro"
] as const;

export const DEFAULT_SITE_COPY: SiteCopy = {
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

export async function getSiteCopy(): Promise<SiteCopy> {
  try {
    const result = await query<{ key: keyof SiteCopy; value: string }>(
      "select key, value from public.site_copy"
    );

    const copy = Object.fromEntries(result.rows.map((row) => [row.key, row.value]));
    const missingKeys = SITE_COPY_KEYS.filter((key) => typeof copy[key] !== "string");

    if (missingKeys.length > 0) {
      throw new Error(`Site copy is incomplete. Missing keys: ${missingKeys.join(", ")}`);
    }

    return copy as SiteCopy;
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "42P01") {
      throw new Error("Database not migrated. Run `npm run db:migrate`.");
    }
    if (canUseDatabaseReadFallback(error)) {
      return DEFAULT_SITE_COPY;
    }
    throw error;
  }
}

export async function saveSiteCopy(copy: SiteCopy) {
  if (!process.env.DATABASE_URL) {
    throw new Error("Missing DATABASE_URL. Site copy updates require a database.");
  }

  const updatedAt = new Date().toISOString();

  for (const key of SITE_COPY_KEYS) {
    await query(
      `insert into public.site_copy (key, value, updated_at)
       values ($1, $2, $3)
       on conflict (key) do update set value = excluded.value, updated_at = excluded.updated_at`,
      [key, copy[key], updatedAt]
    );
  }
}
