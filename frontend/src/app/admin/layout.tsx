"use client";

import type { ReactNode } from "react";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

import { AdminLayout } from "@/components/admin/AdminLayout/AdminLayout";
import { adminSessionStore } from "@/store/admin-session.store";

type AdminRouteLayoutProps = {
  children: ReactNode;
};

if (typeof window !== "undefined") {
  adminSessionStore.hydrate();
}

export default function AdminRouteLayout({ children }: AdminRouteLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const user = adminSessionStore.useStore((state) => state.user);

  useEffect(() => {
    if (pathname === "/admin/login") {
      if (user) {
        router.replace("/admin");
      }

      return;
    }

    if (!user) {
      router.replace("/admin/login");
    }
  }, [pathname, router, user]);

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  if (!user) {
    return null;
  }

  return <AdminLayout user={user}>{children}</AdminLayout>;
}
