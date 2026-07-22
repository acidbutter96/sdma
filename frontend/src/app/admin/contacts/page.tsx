"use client";

import { useMemo, useState } from "react";

import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog/AdminConfirmDialog";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminFilterSelect } from "@/components/admin/AdminFilterSelect/AdminFilterSelect";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSearchInput } from "@/components/admin/AdminSearchInput/AdminSearchInput";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge/AdminStatusBadge";
import { AdminTable } from "@/components/admin/AdminTable/AdminTable";
import { AdminTableActions } from "@/components/admin/AdminTableActions/AdminTableActions";
import { adminContactsStore } from "@/store/admin-contacts.store";
import type { ContactCategory, ContactStatus } from "@/types/contact";

import styles from "../admin.module.scss";

const statusOptions: ContactStatus[] = [
  "new",
  "read",
  "in_progress",
  "answered",
  "archived",
];

const categoryOptions: ContactCategory[] = [
  "collaboration",
  "product_inquiry",
  "editorial",
  "event",
  "other",
];

export default function AdminContactsPage() {
  const items = adminContactsStore.useStore((state) => state.items);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (
          query &&
          !`${item.name} ${item.email} ${item.subject} ${item.message}`
            .toLowerCase()
            .includes(query.toLowerCase())
        ) {
          return false;
        }

        if (status !== "all" && item.status !== status) {
          return false;
        }

        if (category !== "all" && item.category !== category) {
          return false;
        }

        return true;
      }),
    [category, items, query, status],
  );

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Contacts"
        description="Gerencie entradas de contato, categoria, status e notas internas."
      />

      <div className={styles.filters}>
        <AdminSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Buscar por nome, e-mail ou assunto"
        />
        <AdminFilterSelect
          label="Status"
          value={status}
          options={[
            { label: "Todos", value: "all" },
            ...statusOptions.map((item) => ({ label: item, value: item })),
          ]}
          onChange={setStatus}
        />
        <AdminFilterSelect
          label="Categoria"
          value={category}
          options={[
            { label: "Todas", value: "all" },
            ...categoryOptions.map((item) => ({ label: item, value: item })),
          ]}
          onChange={setCategory}
        />
      </div>

      {filteredItems.length > 0 ? (
        <AdminTable
          headers={["Contact", "Category", "Status", "Created At", "Actions"]}
          rows={filteredItems.map((item) => [
            `${item.name} / ${item.subject}`,
            item.category,
            <div key={`${item.id}-status`} className={styles.section}>
              <AdminStatusBadge status={item.status} />
              <select
                className={styles.inlineSelect}
                value={item.status}
                onChange={(event) =>
                  adminContactsStore.updateStatus(
                    item.id,
                    event.target.value as ContactStatus,
                  )
                }
              >
                {statusOptions.map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </div>,
            item.createdAt,
            <AdminTableActions
              key={`${item.id}-actions`}
              viewHref={`/admin/contacts/${item.id}`}
              onDelete={() => setDeleteId(item.id)}
            />,
          ])}
        />
      ) : (
        <AdminEmptyState
          title="Sem mensagens"
          description="Nenhuma mensagem corresponde ao filtro atual."
        />
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir mensagem"
        description="A exclusão é local e imediata nesta camada mockada."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            adminContactsStore.delete(deleteId);
          }
          setDeleteId(null);
        }}
      />
    </div>
  );
}
