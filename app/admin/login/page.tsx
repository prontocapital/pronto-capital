import { AdminLoginForm } from "@/app/admin/login/login-form";

type Props = {
  searchParams: Promise<{
    error?: string;
    next?: string;
  }>;
};

export default async function AdminLoginPage({ searchParams }: Props) {
  const params = await searchParams;
  const nextPath =
    params.next === "/admin" || params.next?.startsWith("/admin/")
      ? params.next
      : "/admin";

  return (
    <main id="main-content" className="login-shell">
      <div className="login-card">
        <p className="eyebrow">Restricted access</p>
        <h1>Admin login</h1>
        <p className="muted">
          Sign in to manage calculator pricing settings.
        </p>
        <AdminLoginForm nextPath={nextPath} />
      </div>
    </main>
  );
}
