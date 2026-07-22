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
import { adminJournalStore } from "@/store/admin-journal.store";
import type { JournalPublishStatus } from "@/types/journal";

import styles from "../admin.module.scss";

export default function AdminJournalPage() {
  const items = adminJournalStore.useStore((state) => state.items);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const categories = Array.from(new Set(items.map((item) => item.category)));
  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        if (query && !item.title.toLowerCase().includes(query.toLowerCase())) {
          return false;
        }

        if (category !== "all" && item.category !== category) {
          return false;
        }

        return true;
      }),
    [category, items, query],
  );

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Journal"
        description="Gerencie posts editoriais, categoria e publish status localmente."
        actions={<Link href="/admin/journal/new" className={styles.actionLink}>Novo post</Link>}
      />
      <div className={styles.filters}>
        <AdminSearchInput value={query} onChange={setQuery} placeholder="Buscar por título" />
        <AdminFilterSelect
          label="Categoria"
          value={category}
          options={[{ label: "Todas", value: "all" }, ...categories.map((entry) => ({ label: entry, value: entry }))]}
          onChange={setCategory}
        />
      </div>
      {filteredItems.length > 0 ? (
        <AdminTable
          headers={["Title", "Category", "Publish Status", "Published At", "Actions"]}
          rows={filteredItems.map((item) => [
            item.title,
            item.category,
            <div key={`${item.id}-status`} className={styles.section}>
              <AdminStatusBadge status={item.publishStatus} />
              <select
                className={styles.inlineSelect}
                value={item.publishStatus}
                onChange={(event) =>
                  adminJournalStore.update(item.id, {
                    publishStatus: event.target.value as JournalPublishStatus,
                  })
                }
              >
                {["draft", "published", "archived"].map((entry) => (
                  <option key={entry} value={entry}>
                    {entry}
                  </option>
                ))}
              </select>
            </div>,
            item.publishedAt,
            <AdminTableActions key={`${item.id}-actions`} editHref={`/admin/journal/${item.id}/edit`} onDelete={() => setDeleteId(item.id)} />,
          ])}
        />
      ) : (
        <AdminEmptyState title="Sem posts" description="Nenhum post corresponde ao filtro atual." />
      )}
      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir post"
        description="A exclusão é local nesta etapa."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) adminJournalStore.delete(deleteId);
          setDeleteId(null);
        }}
      />
    </div>
  );
}
