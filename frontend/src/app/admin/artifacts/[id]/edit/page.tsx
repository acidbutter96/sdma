"use client";

import type { FormEvent } from "react";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminFormLayout } from "@/components/admin/AdminFormLayout/AdminFormLayout";
import { AdminImageUrlList } from "@/components/admin/AdminImageUrlList/AdminImageUrlList";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminSelect } from "@/components/admin/AdminSelect/AdminSelect";
import { AdminTextField } from "@/components/admin/AdminTextField/AdminTextField";
import { AdminTextarea } from "@/components/admin/AdminTextarea/AdminTextarea";
import { Button } from "@/components/ui/Button/Button";
import { collectionsMock } from "@/mocks/collections.mock";
import { adminArtifactsStore } from "@/store/admin-artifacts.store";

import styles from "../../../admin.module.scss";

export default function EditArtifactPage() {
  const params = useParams<{ id: string }>();
  const artifact = adminArtifactsStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const initialMaterials = useMemo(() => artifact?.materials.join(", ") ?? "", [artifact]);
  const [materials, setMaterials] = useState(initialMaterials);
  const [images, setImages] = useState<string[]>(artifact?.images ?? [""]);
  const [success, setSuccess] = useState("");

  if (!artifact) {
    return <AdminEmptyState title="Artefato não encontrado" description="O registro local não existe mais." />;
  }

  const artifactId = artifact.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    adminArtifactsStore.update(artifactId, {
      materials: materials.split(",").map((item) => item.trim()).filter(Boolean),
      images: images.filter(Boolean),
    });

    setSuccess("Artefato atualizado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader title={`Editar ${artifact.name}`} description="Ajuste conteúdo e status do artefato local." />
      <AdminFormLayout
        title="Editar artefato"
        description="Os demais campos usam atualização direta local."
        onSubmit={handleSubmit}
        actions={
          <div className={styles.actionRow}>
            <Link href="/admin/artifacts" className={styles.secondaryLink}>Cancelar</Link>
            <Button type="submit">Salvar</Button>
          </div>
        }
      >
        <AdminTextField label="Name" value={artifact.name} onChange={(event) => adminArtifactsStore.update(artifactId, { name: event.target.value })} />
        <AdminTextField label="Slug" value={artifact.slug} onChange={(event) => adminArtifactsStore.update(artifactId, { slug: event.target.value })} />
        <AdminTextarea label="Description" value={artifact.description} onChange={(event) => adminArtifactsStore.update(artifactId, { description: event.target.value })} />
        <AdminTextField label="Materials" value={materials} onChange={(event) => setMaterials(event.target.value)} />
        <AdminSelect label="Collection" value={artifact.collectionSlug} options={collectionsMock.map((item) => ({ label: item.name, value: item.slug }))} onChange={(event) => adminArtifactsStore.update(artifactId, { collectionSlug: event.target.value })} />
        <AdminTextField label="Year" value={String(artifact.year)} onChange={(event) => adminArtifactsStore.update(artifactId, { year: Number(event.target.value) })} />
        <AdminSelect label="Status" value={artifact.status} options={["available", "bespoke", "unique_piece", "archived", "sold_out"].map((item) => ({ label: item, value: item }))} onChange={(event) => adminArtifactsStore.update(artifactId, { status: event.target.value as typeof artifact.status })} />
        <AdminImageUrlList label="Images as URL strings" value={images} onChange={setImages} />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
