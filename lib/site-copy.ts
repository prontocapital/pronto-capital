import { query } from "@/lib/db";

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
