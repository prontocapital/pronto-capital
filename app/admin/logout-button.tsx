"use client";

import { signOut } from "next-auth/react";

export function AdminLogoutButton() {
  return (
    <button
      className="button-ghost"
      type="button"
      onClick={async () => {
        await signOut({ redirect: false });
        window.location.assign("/admin/login");
      }}
    >
      Log out
    </button>
  );
}
