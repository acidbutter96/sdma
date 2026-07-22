"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog/AdminConfirmDialog";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminFilterSelect } from "@/components/admin/AdminFilterSelect/AdminFilterSelect";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSearchInput } from "@/components/admin/AdminSearchInput/AdminSearchInput";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge/AdminStatusBadge";
import { AdminTable } from "@/components/admin/AdminTable/AdminTable";
import { AdminTableActions } from "@/components/admin/AdminTableActions/AdminTableActions";
import { formatPrice } from "@/lib/money";
import { collectionsMock } from "@/mocks/collections.mock";
import { adminProductsStore } from "@/store/admin-products.store";

import styles from "../admin.module.scss";

export default function AdminProductsPage() {
  const items = adminProductsStore.useStore((state) => state.items);
  const [query, setQuery] = useState("");
  const [collection, setCollection] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (
          query &&
          !`${item.name} ${item.description}`
            .toLowerCase()
            .includes(query.toLowerCase())
        ) {
          return false;
        }

        if (collection !== "all" && item.collectionSlug !== collection) {
          return false;
        }

        if (availability === "available" && !item.available) {
          return false;
        }

        if (availability === "bespoke" && item.available) {
          return false;
        }

        return true;
      }),
    [availability, collection, items, query],
  );

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Products"
        description="Gerencie catálogo, disponibilidade, coleção e preço localmente."
        actions={
          <Link href="/admin/products/new" className={styles.actionLink}>
            Novo produto
          </Link>
        }
      />

      <div className={styles.filters}>
        <AdminSearchInput
          value={query}
          onChange={setQuery}
          placeholder="Buscar por nome ou descrição"
        />
        <AdminFilterSelect
          label="Collection"
          value={collection}
          options={[
            { label: "Todas", value: "all" },
            ...collectionsMock.map((item) => ({
              label: item.name,
              value: item.slug,
            })),
          ]}
          onChange={setCollection}
        />
        <AdminFilterSelect
          label="Disponibilidade"
          value={availability}
          options={[
            { label: "Todos", value: "all" },
            { label: "Disponível", value: "available" },
            { label: "Sob medida", value: "bespoke" },
          ]}
          onChange={setAvailability}
        />
      </div>

      {filteredItems.length > 0 ? (
        <AdminTable
          headers={["Name", "Type", "Price", "Status", "Actions"]}
          rows={filteredItems.map((item) => [
            item.name,
            item.productType,
            formatPrice(item.priceInCents),
            <div key={`${item.id}-status`} className={styles.section}>
              <AdminStatusBadge
                status={item.available ? "available" : "bespoke"}
              />
              <select
                className={styles.inlineSelect}
                value={item.available ? "available" : "bespoke"}
                onChange={(event) =>
                  adminProductsStore.update(item.id, {
                    available: event.target.value === "available",
                  })
                }
              >
                <option value="available">available</option>
                <option value="bespoke">bespoke</option>
              </select>
            </div>,
            <AdminTableActions
              key={`${item.id}-actions`}
              editHref={`/admin/products/${item.id}/edit`}
              onDelete={() => setDeleteId(item.id)}
            />,
          ])}
        />
      ) : (
        <AdminEmptyState
          title="Sem produtos"
          description="Nenhum produto corresponde ao filtro atual."
        />
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir produto"
        description="A exclusão é local e imediata nesta camada mockada."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            adminProductsStore.delete(deleteId);
          }
          setDeleteId(null);
        }}
      />
    </div>
  );
}
