"use client";

import type { FormEvent } from "react";
import type { CustomOrderStatus } from "@/types/custom-order";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

import { AdminDetailSection } from "@/components/admin/AdminDetailSection/AdminDetailSection";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge/AdminStatusBadge";
import { Button } from "@/components/ui/Button/Button";
import { adminCustomOrdersStore } from "@/store/admin-custom-orders.store";

import styles from "../../admin.module.scss";

const statusOptions: CustomOrderStatus[] = [
  "new",
  "in_review",
  "budget_sent",
  "approved",
  "production",
  "finished",
  "cancelled",
];

export default function AdminCustomOrderDetailPage() {
  const params = useParams<{ id: string }>();
  const order = adminCustomOrdersStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const [note, setNote] = useState("");

  if (!order) {
    return (
      <AdminEmptyState
        title="Pedido não encontrado"
        description="O registro local não existe mais."
      />
    );
  }

  const orderId = order.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!note.trim()) {
      return;
    }

    adminCustomOrdersStore.addInternalNote(orderId, note.trim());
    setNote("");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title={order.clientName}
        description="Detalhe local do pedido sob medida, com status, referências e notas internas."
        actions={
          <Link href="/admin/custom-orders" className={styles.secondaryLink}>
            Voltar
          </Link>
        }
      />

      <div className={styles.detailGrid}>
        <AdminDetailSection title="Resumo do pedido">
          <p className={styles.detailMeta}>
            <strong>E-mail:</strong> {order.email}
          </p>
          <p className={styles.detailMeta}>
            <strong>Telefone:</strong> {order.phone ?? "Não informado"}
          </p>
          <p className={styles.detailMeta}>
            <strong>Instagram:</strong> {order.instagram ?? "Não informado"}
          </p>
          <p className={styles.detailMeta}>
            <strong>Cidade:</strong> {order.city ?? "Não informada"}
          </p>
          <p className={styles.detailMeta}>
            <strong>Tipo:</strong> {order.pieceType}
          </p>
          <p className={styles.detailMeta}>
            <strong>Faixa de orçamento:</strong> {order.budgetRange}
          </p>
          <p className={styles.detailMeta}>
            <strong>Artefato de origem:</strong>{" "}
            {order.sourceArtifactSlug ? (
              <Link href={`/archive/${order.sourceArtifactSlug}`}>
                {order.sourceArtifactSlug}
              </Link>
            ) : (
              "Sem referência"
            )}
          </p>
        </AdminDetailSection>

        <AdminDetailSection title="Status e descrição">
          <AdminStatusBadge status={order.status} />
          <select
            className={styles.inlineSelect}
            value={order.status}
            onChange={(event) =>
              adminCustomOrdersStore.updateStatus(
                orderId,
                event.target.value as CustomOrderStatus,
              )
            }
          >
            {statusOptions.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
          <p className={styles.detailMeta}>{order.description}</p>
        </AdminDetailSection>
      </div>

      <AdminDetailSection title="Reference Links">
        {order.referenceLinks.length > 0 ? (
          <ul className={styles.referenceList}>
            {order.referenceLinks.map((link) => (
              <li key={link}>
                <a href={link} target="_blank" rel="noreferrer">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.detailMeta}>Nenhum link de referência enviado.</p>
        )}
      </AdminDetailSection>

      <div className={styles.detailGrid}>
        <AdminDetailSection title="Status History">
          <ul className={styles.noteList}>
            {order.statusHistory.map((entry) => (
              <li key={entry.id}>
                {entry.createdAt} / {entry.label}
              </li>
            ))}
          </ul>
        </AdminDetailSection>

        <AdminDetailSection title="Internal Notes">
          {order.internalNotes.length > 0 ? (
            <ul className={styles.noteList}>
              {order.internalNotes.map((entry) => (
                <li key={entry.id}>
                  {entry.createdAt} / {entry.author}: {entry.body}
                </li>
              ))}
            </ul>
          ) : (
            <p className={styles.detailMeta}>Nenhuma nota interna ainda.</p>
          )}
        </AdminDetailSection>
      </div>

      <form className={styles.noteForm} onSubmit={handleSubmit}>
        <label>
          <span className={styles.detailMeta}>Adicionar nota interna</span>
          <textarea
            className={styles.inlineTextarea}
            value={note}
            onChange={(event) => setNote(event.target.value)}
          />
        </label>
        <div className={styles.actionRow}>
          <Button type="submit">Salvar nota</Button>
        </div>
      </form>
    </div>
  );
}
