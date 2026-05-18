import Link from "next/link";
import { loginAdmin } from "@/app/admin/login/actions";

type Props = {
  searchParams: Promise<{
    error?: string;
    next?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const nextPath = params.next || "/admin";

  return (
    <main className="login-shell">
      <div className="login-card">
        <p className="eyebrow">Restricted access</p>
        <h1>Admin login</h1>
        <p className="muted">
          This is a scaffold login backed by <code>ADMIN_PASSWORD</code>. Replace it with proper
          auth before production.
        </p>

        {params.error === "invalid" ? (
          <div className="flash flash-error">Password incorrect.</div>
        ) : null}

        <form action={loginAdmin}>
          <input type="hidden" name="next" value={nextPath} />
          <label className="field">
            Password
            <input name="password" type="password" required />
          </label>
          <div className="status-row">
            <Link className="button-ghost" href="/">
              Back to site
            </Link>
            <button className="button" type="submit">
              Sign in
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
