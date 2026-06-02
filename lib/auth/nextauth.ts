import NextAuth, { type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { isTransientDatabaseError, query } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  session: { strategy: "jwt" },
  providers: [
    CredentialsProvider({
      name: "Admin password",
      credentials: {
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        const password = String(credentials?.password ?? "");
        if (!password) return null;

        try {
          const tableCheck = await query<{ reg: string | null }>(
            "select to_regclass('public.admin_users')::text as reg"
          );
          if (!tableCheck.rows[0]?.reg) {
            throw new Error("db_not_migrated");
          }

          const countResult = await query<{ count: string }>(
            "select count(*)::text as count from public.admin_users where disabled = false"
          );
          if (Number(countResult.rows[0]?.count ?? 0) === 0) {
            throw new Error("no_admin_user");
          }

          const result = await query<{ id: number; password_hash: string; disabled: boolean }>(
            "select id, password_hash, disabled from public.admin_users where disabled = false order by id asc limit 1"
          );
          const user = result.rows[0];
          if (!user || user.disabled) return null;

          const ok = await bcrypt.compare(password, user.password_hash);
          if (!ok) return null;

          return { id: String(user.id) };
        } catch (error) {
          if (isTransientDatabaseError(error)) {
            throw new Error("db_unavailable");
          }
          throw error;
        }
      }
    })
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user?.id) token.adminUserId = Number(user.id);
      return token;
    }
  }
};

export const nextAuthHandler = NextAuth(authOptions);
