"use client";

import type { FormEvent } from "react";

import { useState, useTransition } from "react";

import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { RevealUp } from "@/components/motion/RevealUp/RevealUp";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { Card } from "@/components/ui/Card/Card";
import { Input } from "@/components/ui/Input/Input";
import { Textarea } from "@/components/ui/Textarea/Textarea";

import styles from "./ContactWireframe.module.scss";

export function ContactWireframe() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    startTransition(() => {
      setIsSubmitted(true);
    });
  }

  return (
    <PageContainer>
      <div className={styles.page}>
        <RevealUp className={styles.hero} as="section">
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Contact</span>
            <h1 className={styles.title}>CONTACT</h1>
            <p className={styles.description}>
              Para colabs, editoriais, artistas, performers e pedidos especiais.
              Contato direto por formulário, WhatsApp e Instagram.
            </p>

            <Stagger className={styles.channelGrid}>
              <Card className={styles.channelCard}>
                <h2 className={styles.channelTitle}>WhatsApp</h2>
                <p className={styles.channelBody}>
                  Canal direto para alinhamentos rápidos, dúvidas e continuidade de pedidos especiais.
                </p>
              </Card>

              <Card className={styles.channelCard}>
                <h2 className={styles.channelTitle}>Instagram</h2>
                <p className={styles.channelBody}>
                  Presença editorial e ponto de contato para colaborações, artistas e propostas externas.
                </p>
              </Card>
            </Stagger>
          </div>

          <Card className={styles.formCard}>
            <p className={styles.formHeading}>SEND</p>
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGrid}>
                <Input label="Nome" placeholder="Seu nome" />
                <Input label="Email" placeholder="voce@email.com" />
              </div>
              <Textarea
                label="Mensagem"
                placeholder="Descreva sua intenção, urgência e contexto."
              />
              <button type="submit" className={styles.submitButton} disabled={isPending}>
                {isPending ? "Enviando" : "Enviar mensagem"}
              </button>
            </form>
            {isSubmitted ? (
              <p className={styles.successState}>
                Contato mockado enviado. A próxima etapa prevista é consolidar o
                retorno por canal e prioridade sem depender de backend nesta fase.
              </p>
            ) : null}
          </Card>
        </RevealUp>
      </div>
    </PageContainer>
  );
}
