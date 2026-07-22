"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import Link from "next/link";

import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSelect } from "@/components/admin/AdminSelect/AdminSelect";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { adminJournalStore } from "@/store/admin-journal.store";

import styles from "../../admin.module.scss";

export default function NewJournalPage() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [category, setCategory] = useState("ORIGIN");
  const [coverImage, setCoverImage] = useState("");
  const [publishedAt, setPublishedAt] = useState("2026-06-16");
  const [content, setContent] = useState("");
  const [publishStatus, setPublishStatus] = useState("draft");
  const [success, setSuccess] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    adminJournalStore.create({ title, slug, excerpt, category, coverImage, publishedAt, content, publishStatus: publishStatus as "draft" });
    setSuccess("Post criado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader title="Novo post" description="Crie uma entrada editorial mockada para o journal." />
      <AdminFormLayout title="Criar post" description="Publicação local, sem backend." onSubmit={handleSubmit} actions={<div className={styles.actionRow}><Link href="/admin/journal" className={styles.secondaryLink}>Cancelar</Link><Button type="submit">Salvar</Button></div>}>
        <AdminTextField label="Title" value={title} required onChange={(event) => setTitle(event.target.value)} />
        <AdminTextField label="Slug" value={slug} required onChange={(event) => setSlug(event.target.value)} />
        <AdminTextarea label="Excerpt" value={excerpt} required onChange={(event) => setExcerpt(event.target.value)} />
        <AdminTextField label="Category" value={category} required onChange={(event) => setCategory(event.target.value)} />
        <AdminTextField label="Cover Image URL" value={coverImage} required onChange={(event) => setCoverImage(event.target.value)} />
        <AdminTextField label="Published At" value={publishedAt} required onChange={(event) => setPublishedAt(event.target.value)} />
        <AdminTextarea label="Content" value={content} required onChange={(event) => setContent(event.target.value)} />
        <AdminSelect label="Publish Status" value={publishStatus} options={["draft", "published", "archived"].map((entry) => ({ label: entry, value: entry }))} onChange={(event) => setPublishStatus(event.target.value)} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
