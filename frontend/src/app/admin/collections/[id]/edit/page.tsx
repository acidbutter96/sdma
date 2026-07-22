"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { adminCollectionsStore } from "@/store/admin-collections.store";

import styles from "../../../admin.module.scss";

export default function EditCollectionPage() {
  const params = useParams<{ id: string }>();
  const collection = adminCollectionsStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const [success, setSuccess] = useState("");

  if (!collection) {
    return <AdminEmptyState title="Coleção não encontrada" description="O registro local não existe mais." />;
  }

  const collectionId = collection.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess("Coleção atualizada localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader title={`Editar ${collection.name}`} description="Ajuste copy, slug e cover image localmente." />
      <AdminFormLayout
        title="Editar coleção"
        description="Atualização imediata em estado local."
        onSubmit={handleSubmit}
        actions={<div className={styles.actionRow}><Link href="/admin/collections" className={styles.secondaryLink}>Cancelar</Link><Button type="submit">Salvar</Button></div>}
      >
        <AdminTextField label="Name" value={collection.name} onChange={(event) => adminCollectionsStore.update(collectionId, { name: event.target.value })} />
        <AdminTextField label="Slug" value={collection.slug} onChange={(event) => adminCollectionsStore.update(collectionId, { slug: event.target.value })} />
        <AdminTextarea label="Description" value={collection.description} onChange={(event) => adminCollectionsStore.update(collectionId, { description: event.target.value })} />
        <AdminTextField label="Cover Image URL" value={collection.coverImage} onChange={(event) => adminCollectionsStore.update(collectionId, { coverImage: event.target.value })} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
