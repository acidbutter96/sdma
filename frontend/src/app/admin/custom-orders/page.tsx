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
import { adminCustomOrdersStore } from "@/store/admin-custom-orders.store";
import type { CustomOrderStatus } from "@/types/custom-order";

import styles from "../admin.module.scss";

const statusOptions: CustomOrderStatus[] = [
  "new",
  "in_review",
  "budget_sent",
  "approved",
  "production",
  "finished",
  "cancelled",
];

export default function AdminCustomOrdersPage() {
  const items = adminCustomOrdersStore.useStore((state) => state.items);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (
          query &&
          !`${item.clientName} ${item.email} ${item.description}`
            .toLowerCase()
            .includes(query.toLowerCase())
        ) {
          return false;
        }

        if (status !== "all" && item.status !== status) {
          return false;
        }

        return true;
      }),
    [items, query, status],
  );

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Custom Orders"
        description="Acompanhe pedidos sob medida, status curatoriais e notas internas."
      />

      <div className={styles.filters}>
        <AdminSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Buscar por cliente, e-mail ou descrição"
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
      </div>

      {filteredItems.length > 0 ? (
        <AdminTable
          headers={["Client", "Piece Type", "Status", "Created At", "Actions"]}
          rows={filteredItems.map((item) => [
            `${item.clientName} / ${item.email}`,
            item.pieceType,
            <div key={`${item.id}-status`} className={styles.section}>
              <AdminStatusBadge status={item.status} />
              <select
                className={styles.inlineSelect}
                value={item.status}
                onChange={(event) =>
                  adminCustomOrdersStore.updateStatus(
                    item.id,
                    event.target.value as CustomOrderStatus,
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
              viewHref={`/admin/custom-orders/${item.id}`}
              onDelete={() => setDeleteId(item.id)}
            />,
          ])}
        />
      ) : (
        <AdminEmptyState
          title="Sem pedidos"
          description="Nenhum pedido sob medida corresponde ao filtro atual."
        />
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir pedido"
        description="A exclusão é local e imediata nesta camada mockada."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            adminCustomOrdersStore.delete(deleteId);
          }
          setDeleteId(null);
        }}
      />
    </div>
  );
}
