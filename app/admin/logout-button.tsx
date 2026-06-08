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
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9" />
      </svg>
      Log out
    </button>
  );
}
