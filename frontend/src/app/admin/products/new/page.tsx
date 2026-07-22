"use client";

import type { FormEvent } from "react";
import type { Product } from "@/types/product";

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
import { adminProductsStore } from "@/store/admin-products.store";

import styles from "../../admin.module.scss";

const productTypeOptions: Product["productType"][] = [
  "harness",
  "collar",
  "headpiece",
  "corset",
  "accessory",
];

export default function NewProductPage() {
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [priceInCents, setPriceInCents] = useState("0");
  const [collectionSlug, setCollectionSlug] = useState(
    collectionsMock[0]?.slug ?? "",
  );
  const [productType, setProductType] =
    useState<Product["productType"]>("harness");
  const [releasedAt, setReleasedAt] = useState("2026-06-16T12:00:00.000Z");
  const [availability, setAvailability] = useState("available");
  const [images, setImages] = useState<string[]>([""]);
  const [success, setSuccess] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    adminProductsStore.create({
      name,
      slug,
      description,
      priceInCents: Number(priceInCents),
      images: images.filter(Boolean),
      available: availability === "available",
      collectionSlug,
      productType,
      releasedAt,
    });

    setSuccess("Produto criado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title="Novo produto"
        description="Crie um produto mockado com preço, disponibilidade e tipo."
      />
      <AdminFormLayout
        title="Criar produto"
        description="Todos os dados permanecem locais nesta etapa."
        onSubmit={handleSubmit}
        actions={
          <div className={styles.actionRow}>
            <Link href="/admin/products" className={styles.secondaryLink}>
              Cancelar
            </Link>
            <Button type="submit">Salvar</Button>
          </div>
        }
      >
        <AdminTextField
          label="Name"
          value={name}
          required
          onChange={(event) => setName(event.target.value)}
        />
        <AdminTextField
          label="Slug"
          value={slug}
          required
          onChange={(event) => setSlug(event.target.value)}
        />
        <AdminTextarea
          label="Description"
          value={description}
          required
          onChange={(event) => setDescription(event.target.value)}
        />
        <AdminTextField
          label="Price In Cents"
          value={priceInCents}
          required
          onChange={(event) => setPriceInCents(event.target.value)}
        />
        <AdminSelect
          label="Collection"
          value={collectionSlug}
          options={collectionsMock.map((item) => ({
            label: item.name,
            value: item.slug,
          }))}
          onChange={(event) => setCollectionSlug(event.target.value)}
        />
        <AdminSelect
          label="Product Type"
          value={productType}
          options={productTypeOptions.map((item) => ({
            label: item,
            value: item,
          }))}
          onChange={(event) =>
            setProductType(event.target.value as Product["productType"])
          }
        />
        <AdminTextField
          label="Released At"
          value={releasedAt}
          required
          onChange={(event) => setReleasedAt(event.target.value)}
        />
        <AdminSelect
          label="Availability"
          value={availability}
          options={[
            { label: "available", value: "available" },
            { label: "bespoke", value: "bespoke" },
          ]}
          onChange={(event) => setAvailability(event.target.value)}
        />
        <AdminImageUrlList
          label="Images as URL strings"
          value={images}
          onChange={setImages}
        />
        {success ? <p className={styles.successMessage}>{success}</p> : null}
      </AdminFormLayout>
    </div>
  );
}
