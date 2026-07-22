"use client";

import type { FormEvent } from "react";
import type { ContactStatus } from "@/types/contact";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

import { AdminDetailSection } from "@/components/admin/AdminDetailSection/AdminDetailSection";
import { AdminEmptyState } from "@/components/admin/AdminEmptyState/AdminEmptyState";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader/AdminPageHeader";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge/AdminStatusBadge";
import { Button } from "@/components/ui/Button/Button";
import { adminContactsStore } from "@/store/admin-contacts.store";

import styles from "../../admin.module.scss";

const statusOptions: ContactStatus[] = [
  "new",
  "read",
  "in_progress",
  "answered",
  "archived",
];

export default function AdminContactDetailPage() {
  const params = useParams<{ id: string }>();
  const contact = adminContactsStore.useStore((state) =>
    state.items.find((item) => item.id === params.id),
  );
  const [note, setNote] = useState("");

  if (!contact) {
    return (
      <AdminEmptyState
        title="Mensagem não encontrada"
        description="O registro local não existe mais."
      />
    );
  }

  const contactId = contact.id;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!note.trim()) {
      return;
    }

    adminContactsStore.addInternalNote(contactId, note.trim());
    setNote("");
  }

  return (
    <div className={styles.page}>
      <AdminPageHeader
        title={contact.name}
        description="Detalhe local da mensagem, com status, categoria e notas internas."
        actions={
          <Link href="/admin/contacts" className={styles.secondaryLink}>
            Voltar
          </Link>
        }
      />

      <div className={styles.detailGrid}>
        <AdminDetailSection title="Resumo do contato">
          <p className={styles.detailMeta}>
            <strong>E-mail:</strong> {contact.email}
          </p>
          <p className={styles.detailMeta}>
            <strong>Instagram:</strong> {contact.instagram ?? "Não informado"}
          </p>
          <p className={styles.detailMeta}>
            <strong>Categoria:</strong> {contact.category}
          </p>
          <p className={styles.detailMeta}>
            <strong>Assunto:</strong> {contact.subject}
          </p>
          <p className={styles.detailMeta}>
            <strong>Recebido em:</strong> {contact.createdAt}
          </p>
        </AdminDetailSection>

        <AdminDetailSection title="Status e mensagem">
          <AdminStatusBadge status={contact.status} />
          <select
            className={styles.inlineSelect}
            value={contact.status}
            onChange={(event) =>
              adminContactsStore.updateStatus(
                contactId,
                event.target.value as ContactStatus,
              )
            }
          >
            {statusOptions.map((entry) => (
              <option key={entry} value={entry}>
                {entry}
              </option>
            ))}
          </select>
          <p className={styles.detailMeta}>{contact.message}</p>
        </AdminDetailSection>
      </div>

      <AdminDetailSection title="Internal Notes">
        {contact.internalNotes.length > 0 ? (
          <ul className={styles.noteList}>
            {contact.internalNotes.map((entry) => (
              <li key={entry.id}>
                {entry.createdAt} / {entry.author}: {entry.body}
              </li>
            ))}
          </ul>
        ) : (
          <p className={styles.detailMeta}>Nenhuma nota interna ainda.</p>
        )}
      </AdminDetailSection>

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
