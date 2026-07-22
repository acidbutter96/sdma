"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { adminSessionStore } from "@/store/admin-session.store";

import styles from "./AdminSidebar.module.scss";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/artifacts", label: "Artifacts" },
  { href: "/admin/collections", label: "Collections" },
  { href: "/admin/journal", label: "Journal" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/custom-orders", label: "Custom Orders" },
  { href: "/admin/contacts", label: "Contacts" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brandBlock}>
        <p className={styles.eyebrow}>Admin</p>
        <p className={styles.brand}>SDMA Platform</p>
      </div>

      <nav className={styles.nav} aria-label="Admin navigation">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.link} ${pathname === link.href ? styles.active : ""}`.trim()}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <Link href="/" className={styles.link}>
          Back to Site
        </Link>
        <button
          type="button"
          className={styles.logout}
          onClick={() => adminSessionStore.logout()}
        >
          Logout
        </button>
      </div>
    </aside>
  );
}
