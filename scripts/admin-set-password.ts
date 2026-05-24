import dotenv from "dotenv";
import path from "node:path";
import bcrypt from "bcryptjs";
import { query } from "../lib/db";

dotenv.config({ path: path.join(process.cwd(), ".env.local"), override: true });
dotenv.config({ path: path.join(process.cwd(), ".env"), override: true });

async function setPassword() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("Missing DATABASE_URL.");

  const password = process.env.ADMIN_PASSWORD;
  if (!password) throw new Error("Missing ADMIN_PASSWORD.");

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

  const passwordHash = await bcrypt.hash(password, 12);
  await query(
    `insert into public.admin_users (id, password_hash, disabled)
     values (1, $1, false)
     on conflict (id) do update
     set password_hash = excluded.password_hash,
         disabled = false`,
    [passwordHash]
  );
}

setPassword()
  .then(() => {
    // eslint-disable-next-line no-console
    console.log("Admin password updated.");
  })
  .catch((error) => {
    // eslint-disable-next-line no-console
    console.error(error);
    process.exitCode = 1;
  });
