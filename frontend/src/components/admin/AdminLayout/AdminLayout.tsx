"use client";

import type { ReactNode } from "react";
import type { MockAdminUser } from "@/types/admin";

import { AdminSidebar } from "@/components/admin/AdminSidebar/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar/AdminTopbar";

import styles from "./AdminLayout.module.scss";

type AdminLayoutProps = {
  children: ReactNode;
  user: MockAdminUser;
};

export function AdminLayout({ children, user }: AdminLayoutProps) {
  return (
    <div className={styles.shell}>
      <AdminSidebar />
      <div className={styles.main}>
        <AdminTopbar user={user} />
        <div className={styles.content}>{children}</div>
      </div>
    </div>
  );
}
