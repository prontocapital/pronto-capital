"use client";

import { signIn } from "next-auth/react";
import { useState, useTransition } from "react";

export function AdminLoginForm({ nextPath }: { nextPath: string }) {
  const [password, setPassword] = useState("");
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<
    "invalid" | "db_not_migrated" | "db_unavailable" | "no_admin_user" | null
  >(null);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setError(null);

        startTransition(async () => {
          const result = await signIn("credentials", {
            password,
            callbackUrl: nextPath,
            redirect: false
          });

          if (!result) {
            setError("invalid");
            return;
          }

          if (result.error) {
            if (String(result.error).includes("db_not_migrated")) {
              setError("db_not_migrated");
              return;
            }
            if (String(result.error).includes("db_unavailable")) {
              setError("db_unavailable");
              return;
            }
            if (String(result.error).includes("no_admin_user")) {
              setError("no_admin_user");
              return;
            }
            setError("invalid");
            return;
          }

          window.location.assign(nextPath);
        });
      }}
    >
      <label className="field">
        Password
        <input
          name="password"
          type="password"
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="current-password"
        />
      </label>

      {error === "invalid" ? <div className="flash flash-error">Password incorrect.</div> : null}
      {error === "db_not_migrated" ? (
        <div className="flash flash-error">Database not migrated. Run `npm run db:migrate`.</div>
      ) : null}
      {error === "db_unavailable" ? (
        <div className="flash flash-error">
          The admin database is temporarily unreachable. Check the database connection and try again.
        </div>
      ) : null}
      {error === "no_admin_user" ? (
        <div className="flash flash-error">
          No admin user found. Set `ADMIN_PASSWORD` and run `npm run db:migrate`.
        </div>
      ) : null}

      <div className="status-row login-actions">
        <a className="button-ghost" href="/">
          Back to site
        </a>
        <button className="button" type="submit" disabled={isPending}>
          {isPending ? "Signing in…" : "Sign in"}
        </button>
      </div>
    </form>
  );
}
