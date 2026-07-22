"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSelect } from "@/components/admin/AdminSelect/AdminSelect";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { adminJournalStore } from "@/store/admin-journal.store";

import styles from "../../../admin.module.scss";

export default function EditJournalPage() {
  const params = useParams<{ id: string }>();
  const post = adminJournalStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const [success, setSuccess] = useState("");

  if (!post) {
    return <AdminEmptyState title="Post não encontrado" description="O registro local não existe mais." />;
  }

  const postId = post.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSuccess("Post atualizado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader title={`Editar ${post.title}`} description="Ajuste categoria, status e conteúdo localmente." />
      <AdminFormLayout title="Editar post" description="Atualização direta em estado local." onSubmit={handleSubmit} actions={<div className={styles.actionRow}><Link href="/admin/journal" className={styles.secondaryLink}>Cancelar</Link><Button type="submit">Salvar</Button></div>}>
        <AdminTextField label="Title" value={post.title} onChange={(event) => adminJournalStore.update(postId, { title: event.target.value })} />
        <AdminTextField label="Slug" value={post.slug} onChange={(event) => adminJournalStore.update(postId, { slug: event.target.value })} />
        <AdminTextarea label="Excerpt" value={post.excerpt} onChange={(event) => adminJournalStore.update(postId, { excerpt: event.target.value })} />
        <AdminTextField label="Category" value={post.category} onChange={(event) => adminJournalStore.update(postId, { category: event.target.value })} />
        <AdminTextField label="Cover Image URL" value={post.coverImage} onChange={(event) => adminJournalStore.update(postId, { coverImage: event.target.value })} />
        <AdminTextField label="Published At" value={post.publishedAt} onChange={(event) => adminJournalStore.update(postId, { publishedAt: event.target.value })} />
        <AdminTextarea label="Content" value={post.content} onChange={(event) => adminJournalStore.update(postId, { content: event.target.value })} />
        <AdminSelect label="Publish Status" value={post.publishStatus} options={["draft", "published", "archived"].map((entry) => ({ label: entry, value: entry }))} onChange={(event) => adminJournalStore.update(postId, { publishStatus: event.target.value as typeof post.publishStatus })} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
