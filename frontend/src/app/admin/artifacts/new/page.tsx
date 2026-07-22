"use client";

import type { FormEvent } from "react";

import { useState } from "react";
import Link from "next/link";

import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminImageUrlList } from "@/components/admin/AdminImageUrlList/AdminImageUrlList";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSelect } from "@/components/admin/AdminSelect/AdminSelect";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { collectionsMock } from "@/mocks/collections.mock";
import { adminArtifactsStore } from "@/store/admin-artifacts.store";

import styles from "../../admin.module.scss";

export default function NewArtifactPage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [materials, setMaterials] = useState("");
  const [collectionSlug, setCollectionSlug] = useState(collectionsMock[0]?.slug ?? "");
  const [year, setYear] = useState("2026");
  const [status, setStatus] = useState("available");
  const [images, setImages] = useState<string[]>([""]);
  const [success, setSuccess] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    adminArtifactsStore.create({
      name,
      slug,
      description,
      materials: materials.split(",").map((item) => item.trim()).filter(Boolean),
      collectionSlug,
      year: Number(year),
      status: status as "available",
      images: images.filter(Boolean),
    });

    setSuccess("Artefato criado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Novo artefato"
        description="Crie um artefato mockado com campos suficientes para a UX administrativa."
      />
      <AdminFormLayout
        title="Criar artefato"
        description="Todos os dados permanecem locais nesta etapa."
        onSubmit={handleSubmit}
        actions={
          <div className={styles.actionRow}>
            <Link href="/admin/artifacts" className={styles.secondaryLink}>Cancelar</Link>
            <Button type="submit">Salvar</Button>
          </div>
        }
      >
        <AdminTextField label="Name" value={name} required onChange={(event) => setName(event.target.value)} />
        <AdminTextField label="Slug" value={slug} required onChange={(event) => setSlug(event.target.value)} />
        <AdminTextarea label="Description" value={description} required onChange={(event) => setDescription(event.target.value)} />
        <AdminTextField label="Materials" value={materials} required onChange={(event) => setMaterials(event.target.value)} />
        <AdminSelect
          label="Collection"
          value={collectionSlug}
          options={collectionsMock.map((item) => ({ label: item.name, value: item.slug }))}
          onChange={(event) => setCollectionSlug(event.target.value)}
        />
        <AdminTextField label="Year" value={year} required onChange={(event) => setYear(event.target.value)} />
        <AdminSelect
          label="Status"
          value={status}
          options={["available", "bespoke", "unique_piece", "archived", "sold_out"].map((item) => ({ label: item, value: item }))}
          onChange={(event) => setStatus(event.target.value)}
        />
        <AdminImageUrlList label="Images as URL strings" value={images} onChange={setImages} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
