"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Route } from "next";

function getSafeAdminRoute(value: FormDataEntryValue | null): Route {
  return value === "/admin" ? "/admin" : "/admin";
}

export async function loginAdmin(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  const nextPath = getSafeAdminRoute(formData.get("next"));
  const expectedPassword = process.env.ADMIN_PASSWORD;

  if (!expectedPassword || password !== expectedPassword) {
    redirect(`/admin/login?error=invalid&next=${encodeURIComponent(nextPath)}`);
  }

  const cookieStore = await cookies();
  cookieStore.set("pronto-admin-session", "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  redirect(nextPath);
}
