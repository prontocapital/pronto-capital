import { isTransientDatabaseError, query } from "@/lib/db";
import { promises as fs } from "node:fs";
import path from "node:path";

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

async function readFallbackSiteCopy(): Promise<SiteCopy> {
  const copyPath = path.join(process.cwd(), "data", "site-copy.json");
  const raw = await fs.readFile(copyPath, "utf8");
  return JSON.parse(raw) as SiteCopy;
}

export async function getSiteCopy(): Promise<SiteCopy> {
  const fallback = await readFallbackSiteCopy();

  if (!process.env.DATABASE_URL) {
    return fallback;
  }

  try {
    const result = await query<{ key: keyof SiteCopy; value: string }>(
      "select key, value from public.site_copy"
    );

    return result.rows.reduce<SiteCopy>(
      (copy, row) => ({
        ...copy,
        [row.key]: row.value
      }),
      fallback
    );
  } catch (error) {
    const code = (error as { code?: string } | null)?.code;
    if (code === "42P01") {
      throw new Error("Database not migrated. Run `npm run db:migrate`.");
    }
    if (isTransientDatabaseError(error)) {
      console.warn("Site copy database unavailable. Falling back to local defaults.", error);
      return fallback;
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
