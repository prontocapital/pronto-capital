"use client";

import { signOut } from "next-auth/react";

export function AdminLogoutButton() {
  return (
    <button
      className="button-ghost"
      type="button"
      onClick={() => {
        void signOut({ callbackUrl: "/admin/login" });
      }}
    >
      Log out
    </button>
  );
}

