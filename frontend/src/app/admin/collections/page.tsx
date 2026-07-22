"use client";

import Link from "next/link";
import { useState } from "react";

import { AdminConfirmDialog } from "@/components/admin/AdminConfirmDialog/AdminConfirmDialog";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminTable } from "@/components/admin/AdminTable/AdminTable";
import { AdminTableActions } from "@/components/admin/AdminTableActions/AdminTableActions";
import { adminCollectionsStore } from "@/store/admin-collections.store";

import styles from "../admin.module.scss";

export default function AdminCollectionsPage() {
  const items = adminCollectionsStore.useStore((state) => state.items);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Collections"
        description="Gerencie territórios visuais, descrição e cover image localmente."
        actions={<Link href="/admin/collections/new" className={styles.actionLink}>Nova coleção</Link>}
      />

      {items.length > 0 ? (
        <AdminTable
          headers={["Name", "Slug", "Cover Image URL", "Actions"]}
          rows={items.map((item) => [
            item.name,
            item.slug,
            item.coverImage,
            <AdminTableActions
              key={`${item.id}-actions`}
              editHref={`/admin/collections/${item.id}/edit`}
              onDelete={() => setDeleteId(item.id)}
            />,
          ])}
        />
      ) : (
        <AdminEmptyState title="Sem coleções" description="Crie a primeira coleção mockada para o admin." />
      )}

      <AdminConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Excluir coleção"
        description="A exclusão é local nesta etapa."
        onCancel={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) {
            adminCollectionsStore.delete(deleteId);
          }
          setDeleteId(null);
        }}
      />
    </div>
  );
}
