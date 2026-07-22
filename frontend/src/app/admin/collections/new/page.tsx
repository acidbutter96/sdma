"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import Link from "next/link";

import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { adminCollectionsStore } from "@/store/admin-collections.store";

import styles from "../../admin.module.scss";

export default function NewCollectionPage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [success, setSuccess] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    adminCollectionsStore.create({ name, slug, description, coverImage });
    setSuccess("Coleção criada localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader title="Nova coleção" description="Crie uma coleção mockada para o catálogo e o admin." />
      <AdminFormLayout
        title="Criar coleção"
        description="Todos os dados permanecem locais nesta etapa."
        onSubmit={handleSubmit}
        actions={<div className={styles.actionRow}><Link href="/admin/collections" className={styles.secondaryLink}>Cancelar</Link><Button type="submit">Salvar</Button></div>}
      >
        <AdminTextField label="Name" value={name} required onChange={(event) => setName(event.target.value)} />
        <AdminTextField label="Slug" value={slug} required onChange={(event) => setSlug(event.target.value)} />
        <AdminTextarea label="Description" value={description} required onChange={(event) => setDescription(event.target.value)} />
        <AdminTextField label="Cover Image URL" type="url" value={coverImage} required onChange={(event) => setCoverImage(event.target.value)} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
