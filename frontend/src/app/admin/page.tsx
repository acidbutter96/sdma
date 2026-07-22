"use client";

import Link from "next/link";

import { AdminCard } from "@/components/admin/AdminCard/AdminCard";
import { AdminDetailSection } from "@/components/admin/AdminDetailSection/AdminDetailSection";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { adminArtifactsStore } from "@/store/admin-artifacts.store";
import { adminContactsStore } from "@/store/admin-contacts.store";
import { adminCustomOrdersStore } from "@/store/admin-custom-orders.store";
import { adminJournalStore } from "@/store/admin-journal.store";
import { adminProductsStore } from "@/store/admin-products.store";

import styles from "./admin.module.scss";

export default function AdminDashboardPage() {
  const artifacts = adminArtifactsStore.useStore((state) => state.items);
  const products = adminProductsStore.useStore((state) => state.items);
  const orders = adminCustomOrdersStore.useStore((state) => state.items);
  const contacts = adminContactsStore.useStore((state) => state.items);
  const journal = adminJournalStore.useStore((state) => state.items);

  const recentOrders = orders.slice(0, 3);
  const recentContacts = contacts.slice(0, 3);
  const recentContent = [...artifacts, ...products, ...journal].slice(0, 4);

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Dashboard"
        description="Resumo rápido da operação mockada para conteúdo, catálogo, encomendas e contatos."
      />

      <div className={styles.metricsGrid}>
        <AdminCard title="Total Artifacts" value={String(artifacts.length)} />
        <AdminCard title="Total Products" value={String(products.length)} />
        <AdminCard title="Open Custom Orders" value={String(orders.filter((item) => !["finished", "cancelled"].includes(item.status)).length)} />
        <AdminCard title="Unread Contacts" value={String(contacts.filter((item) => item.status === "new").length)} />
        <AdminCard title="Published Journal Posts" value={String(journal.filter((item) => item.publishStatus === "published").length)} />
        <AdminCard title="Sold Out Items" value={String(products.filter((item) => !item.available).length)} />
      </div>

      <div className={styles.listGrid}>
        <AdminDetailSection title="Recent Custom Orders">
          {recentOrders.map((item) => (
            <p key={item.id} className={styles.detailMeta}>
              <strong>{item.clientName}</strong> / {item.status} /{" "}
              <Link href={`/admin/custom-orders/${item.id}`}>abrir</Link>
            </p>
          ))}
        </AdminDetailSection>

        <AdminDetailSection title="Recent Contacts">
          {recentContacts.map((item) => (
            <p key={item.id} className={styles.detailMeta}>
              <strong>{item.name}</strong> / {item.category} /{" "}
              <Link href={`/admin/contacts/${item.id}`}>abrir</Link>
            </p>
          ))}
        </AdminDetailSection>
      </div>

      <AdminDetailSection title="Recently Updated Content">
        {recentContent.map((item) => (
          <p key={item.id} className={styles.detailMeta}>
            <strong>{"name" in item ? item.name : item.title}</strong> / {item.id}
          </p>
        ))}
      </AdminDetailSection>
    </div>
  );
}
