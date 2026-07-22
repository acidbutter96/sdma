"use client";

import type { FormEvent } from "react";
import type { BespokeBudgetRange, BespokePieceType, BespokeRequestDraft } from "@/types/bespoke";

import { useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { Select } from "@/components/ui/Select/Select";
import { Textarea } from "@/components/ui/Textarea/Textarea";

import styles from "./BespokeForm.module.scss";

type BespokeFormProps = {
  initialDraft: BespokeRequestDraft;
  onChange: (draft: BespokeRequestDraft) => void;
  onSubmit: (draft: BespokeRequestDraft) => void;
  onClearSourceArtifact?: () => void;
};

type BespokeErrors = Partial<Record<"name" | "email" | "description", string>>;

const pieceTypeOptions: { label: string; value: BespokePieceType }[] = [
  { label: "Harness", value: "harness" },
  { label: "Coleira", value: "collar" },
  { label: "Corset", value: "corset" },
  { label: "Headpiece", value: "headpiece" },
  { label: "Acessorio", value: "accessory" },
  { label: "Outro", value: "other" },
];

const budgetOptions: { label: string; value: BespokeBudgetRange }[] = [
  { label: "Ate R$ 500", value: "under_500" },
  { label: "R$ 500 a R$ 1.000", value: "500_1000" },
  { label: "R$ 1.000 a R$ 2.000", value: "1000_2000" },
  { label: "Acima de R$ 2.000", value: "above_2000" },
  { label: "Ainda nao sei", value: "not_sure" },
];

export function BespokeForm({
  initialDraft,
  onChange,
  onSubmit,
  onClearSourceArtifact,
}: BespokeFormProps) {
  const [draft, setDraft] = useState(initialDraft);
  const [errors, setErrors] = useState<BespokeErrors>({});

  function validate() {
    const nextErrors: BespokeErrors = {};

    if (!draft.name.trim()) {
      nextErrors.name = "Informe o nome.";
    }

    if (!draft.email.trim()) {
      nextErrors.email = "Informe o e-mail.";
    }

    if (!draft.description.trim()) {
      nextErrors.description = "Descreva a peca e o contexto.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function updateDraft(updater: (current: BespokeRequestDraft) => BespokeRequestDraft) {
    const nextDraft = updater(draft);
    setDraft(nextDraft);
    onChange(nextDraft);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit(draft);
  }

  const referenceLinksValue = (draft.referenceLinks ?? []).join("\n");

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {draft.sourceArtifactSlug ? (
        <div className={styles.reference}>
          <div>
            <p className={styles.referenceTitle}>Artefato de referencia</p>
            <p className={styles.referenceBody}>{draft.sourceArtifactSlug}</p>
          </div>
          {onClearSourceArtifact ? (
            <Button variant="ghost" onClick={onClearSourceArtifact}>
              Remover referencia
            </Button>
          ) : null}
        </div>
      ) : null}

      <div className={styles.grid}>
        <div>
          <Input
            label="Nome"
            value={draft.name}
            onChange={(event) =>
              updateDraft((current) => ({ ...current, name: event.target.value }))
            }
          />
          {errors.name ? <p className={styles.error}>{errors.name}</p> : null}
        </div>
        <div>
          <Input
            label="E-mail"
            type="email"
            value={draft.email}
            onChange={(event) =>
              updateDraft((current) => ({ ...current, email: event.target.value }))
            }
          />
          {errors.email ? <p className={styles.error}>{errors.email}</p> : null}
        </div>
        <Input
          label="Telefone"
          value={draft.phone ?? ""}
          onChange={(event) =>
            updateDraft((current) => ({ ...current, phone: event.target.value }))
          }
        />
        <Input
          label="Instagram"
          value={draft.instagram ?? ""}
          onChange={(event) =>
            updateDraft((current) => ({ ...current, instagram: event.target.value }))
          }
        />
        <Input
          label="Cidade"
          value={draft.city ?? ""}
          onChange={(event) =>
            updateDraft((current) => ({ ...current, city: event.target.value }))
          }
        />
        <Select
          label="Tipo da peca"
          value={draft.pieceType}
          options={pieceTypeOptions}
          onChange={(event) =>
            updateDraft((current) => ({
              ...current,
              pieceType: event.target.value as BespokePieceType,
            }))
          }
        />
      </div>

      <Select
        label="Faixa de orcamento"
        value={draft.budgetRange}
        options={budgetOptions}
        onChange={(event) =>
          updateDraft((current) => ({
            ...current,
            budgetRange: event.target.value as BespokeBudgetRange,
          }))
        }
      />

      <div>
        <Textarea
          label="Descricao do pedido"
          value={draft.description}
          onChange={(event) =>
            updateDraft((current) => ({ ...current, description: event.target.value }))
          }
          placeholder="Conte a atmosfera, o uso, a referencia corporal e o tipo de acabamento esperado."
        />
        {errors.description ? (
          <p className={styles.error}>{errors.description}</p>
        ) : null}
      </div>

      <Textarea
        label="Links de referencia"
        value={referenceLinksValue}
        onChange={(event) =>
          updateDraft((current) => ({
            ...current,
            referenceLinks: event.target.value
              .split("\n")
              .map((line) => line.trim())
              .filter(Boolean),
          }))
        }
        placeholder="Um link por linha para editoriais, imagens ou referencias de ferragem."
      />

      <Button type="submit">Enviar briefing</Button>
    </form>
  );
}
