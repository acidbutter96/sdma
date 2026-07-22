"use client";

import type { FormEvent } from "react";
import type { Product } from "@/types/product";

import { useState } from "react";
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
import { adminProductsStore } from "@/store/admin-products.store";

import styles from "../../../admin.module.scss";

const productTypeOptions: Product["productType"][] = [
  "harness",
  "collar",
  "headpiece",
  "corset",
  "accessory",
];

export default function EditProductPage() {
  const params = useParams<{ id: string }>();
  const product = adminProductsStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const [images, setImages] = useState<string[]>(product?.images ?? [""]);
  const [success, setSuccess] = useState("");

  if (!product) {
    return (
      <AdminEmptyState
        title="Produto não encontrado"
        description="O registro local não existe mais."
      />
    );
  }

  const productId = product.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    adminProductsStore.update(productId, {
      images: images.filter(Boolean),
    });

    setSuccess("Produto atualizado localmente.");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title={`Editar ${product.name}`}
        description="Ajuste catálogo, preço e disponibilidade localmente."
      />
      <AdminFormLayout
        title="Editar produto"
        description="Os demais campos usam atualização direta local."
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
          value={product.name}
          onChange={(event) =>
            adminProductsStore.update(productId, { name: event.target.value })
          }
        />
        <AdminTextField
          label="Slug"
          value={product.slug}
          onChange={(event) =>
            adminProductsStore.update(productId, { slug: event.target.value })
          }
        />
        <AdminTextarea
          label="Description"
          value={product.description}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              description: event.target.value,
            })
          }
        />
        <AdminTextField
          label="Price In Cents"
          value={String(product.priceInCents)}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              priceInCents: Number(event.target.value),
            })
          }
        />
        <AdminSelect
          label="Collection"
          value={product.collectionSlug}
          options={collectionsMock.map((item) => ({
            label: item.name,
            value: item.slug,
          }))}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              collectionSlug: event.target.value,
            })
          }
        />
        <AdminSelect
          label="Product Type"
          value={product.productType}
          options={productTypeOptions.map((item) => ({
            label: item,
            value: item,
          }))}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              productType: event.target.value as Product["productType"],
            })
          }
        />
        <AdminTextField
          label="Released At"
          value={product.releasedAt}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              releasedAt: event.target.value,
            })
          }
        />
        <AdminSelect
          label="Availability"
          value={product.available ? "available" : "bespoke"}
          options={[
            { label: "available", value: "available" },
            { label: "bespoke", value: "bespoke" },
          ]}
          onChange={(event) =>
            adminProductsStore.update(productId, {
              available: event.target.value === "available",
            })
          }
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
