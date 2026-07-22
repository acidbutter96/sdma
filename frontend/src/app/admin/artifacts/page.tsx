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
import { collectionsMock } from "@/mocks/collections.mock";
import { adminArtifactsStore } from "@/store/admin-artifacts.store";
import type { ArtifactStatus } from "@/types/artifact";

import styles from "../admin.module.scss";

export default function AdminArtifactsPage() {
  const items = adminArtifactsStore.useStore((state) => state.items);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [collection, setCollection] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (query && !item.name.toLowerCase().includes(query.toLowerCase())) {
        return false;
      }

      if (status !== "all" && item.status !== status) {
        return false;
      }

      if (collection !== "all" && item.collectionSlug !== collection) {
        return false;
      }

      return true;
    });
  }, [collection, items, query, status]);

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Artifacts"
        description="Gerencie artefatos, status, coleção e descrição localmente."
        actions={<Link href="/admin/artifacts/new" className={styles.actionLink}>Novo artefato</Link>}
      />

      <div className={styles.filters}>
        <AdminSearchInput value={query} onChange={setQuery} placeholder="Buscar por nome" />
        <AdminFilterSelect
          label="Status"
          value={status}
          options={[
            { label: "Todos", value: "all" },
            { label: "available", value: "available" },
            { label: "bespoke", value: "bespoke" },
            { label: "unique_piece", value: "unique_piece" },
            { label: "archived", value: "archived" },
            { label: "sold_out", value: "sold_out" },
          ]}
          onChange={setStatus}
        />
        <AdminFilterSelect
          label="Collection"
          value={collection}
          options={[
            { label: "Todas", value: "all" },
            ...collectionsMock.map((item) => ({ label: item.name, value: item.slug })),
          ]}
          onChange={setCollection}
        />
      </div>

      {filteredItems.length > 0 ? (
        <AdminTable
          headers={["Name", "Collection", "Year", "Status", "Actions"]}
          rows={filteredItems.map((item) => [
            item.name,
            item.collectionSlug,
            String(item.year),
            <div key={`${item.id}-status`} className={styles.section}>
              <AdminStatusBadge status={item.status} />
              <select
                className={styles.inlineSelect}
                value={item.status}
                onChange={(event) =>
                  adminArtifactsStore.update(item.id, {
                    status: event.target.value as ArtifactStatus,
                  })
                }
              >
                {["available", "bespoke", "unique_piece", "archived", "sold_out"].map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </div>,
            <AdminTableActions
              key={`${item.id}-actions`}
              editHref={`/admin/artifacts/${item.id}/edit`}
              onDelete={() => setDeleteId(item.id)}
            />,
          ])}
        />
      ) : (
        <AdminEmptyState
          title="Sem artefatos"
          description="Nenhum artefato corresponde ao filtro atual."
        />
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir artefato"
        description="A exclusão é local e imediata nesta camada mockada."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            adminArtifactsStore.delete(deleteId);
          }
          setDeleteId(null);
        }}
      />
    </div>
  );
}
