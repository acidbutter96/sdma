"use client";

import type { FormEvent } from "react";
import type { CheckoutDraft } from "@/types/checkout";

import { useState } from "react";

import { Button } from "@/components/ui/Button/Button";
import { Input } from "@/components/ui/Input/Input";
import { Textarea } from "@/components/ui/Textarea/Textarea";

import styles from "./CheckoutForm.module.scss";

type CheckoutFormProps = {
  initialDraft: CheckoutDraft;
  onChange: (draft: CheckoutDraft) => void;
  onSubmit: (draft: CheckoutDraft) => void;
};

type CheckoutErrors = Partial<Record<string, string>>;

const emptyAddress = {
  zipCode: "",
  street: "",
  number: "",
  complement: "",
  neighborhood: "",
  city: "",
  state: "",
};

export function CheckoutForm({
  initialDraft,
  onChange,
  onSubmit,
}: CheckoutFormProps) {
  const [draft, setDraft] = useState(initialDraft);
  const [errors, setErrors] = useState<CheckoutErrors>({});

  function updateField(path: string, value: string) {
    let nextDraft: CheckoutDraft;

    if (path.startsWith("customer.")) {
      const key = path.replace("customer.", "") as keyof CheckoutDraft["customer"];

      nextDraft = {
        ...draft,
        customer: {
          ...draft.customer,
          [key]: value,
        },
      };
    } else if (path.startsWith("address.")) {
      const key = path.replace("address.", "") as keyof NonNullable<CheckoutDraft["address"]>;

      nextDraft = {
        ...draft,
        address: {
          ...emptyAddress,
          ...draft.address,
          [key]: value,
        },
      };
    } else {
      nextDraft = {
        ...draft,
        notes: value,
      };
    }

    setDraft(nextDraft);
    onChange(nextDraft);
  }

  function validate() {
    const nextErrors: CheckoutErrors = {};

    if (!draft.customer.name.trim()) {
      nextErrors.name = "Informe o nome.";
    }

    if (!draft.customer.email.trim()) {
      nextErrors.email = "Informe o e-mail.";
    }

    if (!draft.address?.zipCode.trim()) {
      nextErrors.zipCode = "Informe o CEP.";
    }

    if (!draft.address?.street.trim()) {
      nextErrors.street = "Informe a rua.";
    }

    if (!draft.address?.number.trim()) {
      nextErrors.number = "Informe o numero.";
    }

    if (!draft.address?.neighborhood.trim()) {
      nextErrors.neighborhood = "Informe o bairro.";
    }

    if (!draft.address?.city.trim()) {
      nextErrors.city = "Informe a cidade.";
    }

    if (!draft.address?.state.trim()) {
      nextErrors.state = "Informe o estado.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit(draft);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.grid}>
        <div>
          <Input
            label="Nome"
            value={draft.customer.name}
            onChange={(event) => updateField("customer.name", event.target.value)}
          />
          {errors.name ? <p className={styles.error}>{errors.name}</p> : null}
        </div>
        <div>
          <Input
            label="E-mail"
            type="email"
            value={draft.customer.email}
            onChange={(event) => updateField("customer.email", event.target.value)}
          />
          {errors.email ? <p className={styles.error}>{errors.email}</p> : null}
        </div>
        <Input
          label="Telefone"
          value={draft.customer.phone ?? ""}
          onChange={(event) => updateField("customer.phone", event.target.value)}
        />
        <Input
          label="Instagram"
          value={draft.customer.instagram ?? ""}
          onChange={(event) => updateField("customer.instagram", event.target.value)}
        />
        <div>
          <Input
            label="CEP"
            value={draft.address?.zipCode ?? ""}
            onChange={(event) => updateField("address.zipCode", event.target.value)}
          />
          {errors.zipCode ? <p className={styles.error}>{errors.zipCode}</p> : null}
        </div>
        <div>
          <Input
            label="Rua"
            value={draft.address?.street ?? ""}
            onChange={(event) => updateField("address.street", event.target.value)}
          />
          {errors.street ? <p className={styles.error}>{errors.street}</p> : null}
        </div>
        <div>
          <Input
            label="Numero"
            value={draft.address?.number ?? ""}
            onChange={(event) => updateField("address.number", event.target.value)}
          />
          {errors.number ? <p className={styles.error}>{errors.number}</p> : null}
        </div>
        <Input
          label="Complemento"
          value={draft.address?.complement ?? ""}
          onChange={(event) => updateField("address.complement", event.target.value)}
        />
        <div>
          <Input
            label="Bairro"
            value={draft.address?.neighborhood ?? ""}
            onChange={(event) => updateField("address.neighborhood", event.target.value)}
          />
          {errors.neighborhood ? <p className={styles.error}>{errors.neighborhood}</p> : null}
        </div>
        <div>
          <Input
            label="Cidade"
            value={draft.address?.city ?? ""}
            onChange={(event) => updateField("address.city", event.target.value)}
          />
          {errors.city ? <p className={styles.error}>{errors.city}</p> : null}
        </div>
        <div>
          <Input
            label="Estado"
            value={draft.address?.state ?? ""}
            onChange={(event) => updateField("address.state", event.target.value)}
          />
          {errors.state ? <p className={styles.error}>{errors.state}</p> : null}
        </div>
      </div>

      <Textarea
        label="Notas do pedido"
        value={draft.notes ?? ""}
        onChange={(event) => updateField("notes", event.target.value)}
        placeholder="Referencias, entrega local, urgencia editorial ou observacoes."
      />

      <Button type="submit">Criar pedido mockado</Button>
    </form>
  );
}
