"use client";

import { AdminLogoutButton } from "@/app/admin/logout-button";
import { useState } from "react";

type AdminNavLink = {
  href: string;
  label: string;
  number: string;
  active?: boolean;
};

export function AdminSidebar({
  workspaceLinks,
  governanceLinks
}: {
  workspaceLinks: AdminNavLink[];
  governanceLinks: AdminNavLink[];
}) {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <aside className="admin-sidebar" aria-label="Admin navigation">
      <a className="brand-lockup brand-link admin-sidebar-brand" href="/admin" onClick={closeMenu}>
        <span className="brand-mark" aria-hidden="true">
          <span className="brand-mark-loop brand-mark-loop-blue" />
          <span className="brand-mark-loop brand-mark-loop-green" />
        </span>
        <span className="brand-wordmark">
          <strong>PRONTO</strong>
          <span>CAPITAL</span>
        </span>
      </a>

      <button
        type="button"
        className={`admin-menu-toggle${isOpen ? " is-open" : ""}`}
        aria-label="Toggle admin navigation menu"
        aria-controls="admin-navigation-links"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="admin-navigation-links"
        className={`admin-nav${isOpen ? " is-open" : ""}`}
      >
        <span className="admin-nav-label">Workspace</span>
        {workspaceLinks.map((link) => (
          <a
            key={link.href}
            className={`admin-nav-item${link.active ? " is-active" : ""}`}
            href={link.href}
            onClick={closeMenu}
          >
            <span aria-hidden="true">{link.number}</span>
            {link.label}
          </a>
        ))}

        <span className="admin-nav-label">Governance</span>
        {governanceLinks.map((link) => (
          <a key={link.href} className="admin-nav-item" href={link.href} onClick={closeMenu}>
            <span aria-hidden="true">{link.number}</span>
            {link.label}
          </a>
        ))}

        <div className="admin-mobile-profile">
          <div className="admin-avatar" aria-hidden="true">
            PC
          </div>
          <div>
            <strong>Pronto Admin</strong>
            <span>Calculator manager</span>
          </div>
          <AdminLogoutButton />
        </div>
      </nav>

      <div className="admin-sidebar-profile">
        <div className="admin-avatar" aria-hidden="true">
          PC
        </div>
        <div>
          <strong>Pronto Admin</strong>
          <span>Calculator manager</span>
        </div>
        <AdminLogoutButton />
      </div>
    </aside>
  );
}
