"use client";

import type { Artifact } from "@/types/artifact";

import { useMemo, useState } from "react";

import { BespokeForm } from "@/components/forms/BespokeForm/BespokeForm";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { RevealUp } from "@/components/motion/RevealUp/RevealUp";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { bespokeMock } from "@/mocks/bespoke.mock";
import { bespokeStore, emptyBespokeDraft } from "@/store/bespoke.store";
import type { BespokeRequestDraft } from "@/types/bespoke";

import styles from "./BespokeWireframe.module.scss";

type BespokeWireframeProps = {
  sourceArtifact?: Artifact;
};

export function BespokeWireframe({ sourceArtifact }: BespokeWireframeProps) {
  const lead = bespokeMock[0];
  const persistedDraft = bespokeStore.useStore((state) => state.draft);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const initialDraft = useMemo<BespokeRequestDraft>(() => {
    return {
      ...emptyBespokeDraft,
      ...persistedDraft,
      sourceArtifactSlug:
        sourceArtifact?.slug ?? persistedDraft.sourceArtifactSlug,
    };
  }, [persistedDraft, sourceArtifact?.slug]);

  return (
    <PageContainer>
      <div className={styles.page}>
        <RevealUp className={styles.hero} as="section">
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Bespoke</span>
            <h1 className={styles.title}>Bespoke custom creations.</h1>
            <p className={styles.description}>
              Sistema para encomendas de peças únicas: performance, editorial, drag,
              festa, palco ou uso pessoal. O formulário captura referência visual,
              orçamento, prazo e tipo da peça para virar pedido local mockado.
            </p>

            <div className={styles.tagRow}>
              {lead.materials.map((material) => (
                <Badge key={material}>{material}</Badge>
              ))}
            </div>
          </div>

          <Card className={styles.formCard}>
            <p className={styles.formHeading}>INITIATE THE RITUAL</p>
            <BespokeForm
              key={initialDraft.sourceArtifactSlug ?? "bespoke-default"}
              initialDraft={initialDraft}
              onChange={(draft) => bespokeStore.setDraft(draft)}
              onSubmit={(draft) => {
                bespokeStore.setDraft(draft);
                bespokeStore.markSubmitted();
                setIsSubmitted(true);
              }}
              onClearSourceArtifact={() =>
                bespokeStore.setDraft({
                  ...initialDraft,
                  sourceArtifactSlug: undefined,
                })
              }
            />
            {isSubmitted ? (
              <p className={styles.successState}>
                Pedido mockado enviado. O próximo passo aqui é abrir a conversa curatorial com prazo, orçamento, referências e materiais já organizados.
              </p>
            ) : null}
          </Card>
        </RevealUp>

        <Stagger className={styles.benefits}>
          <Card className={styles.benefitCard}>
            <p className={styles.metric}>{lead.leadTimeInDays}d</p>
            <h2 className={styles.benefitTitle}>Tempo inicial de condução</h2>
            <p className={styles.benefitBody}>
              A jornada de encomenda apresenta tipo da peça, prazo estimado e
              escopo de criação sob medida.
            </p>
          </Card>

          <Card className={styles.benefitCard}>
            <h2 className={styles.benefitTitle}>Direção sob medida</h2>
            <p className={styles.benefitBody}>
              Peças pensadas para performance, editorial, festa, palco e uso pessoal.
            </p>
          </Card>

          <Card className={styles.benefitCard}>
            <h2 className={styles.benefitTitle}>Diálogo de materiais</h2>
            <p className={styles.benefitBody}>
              Referência visual, acabamento e ferragens entram como parte da conversa criativa.
            </p>
          </Card>

          <Card className={styles.benefitCard}>
            <h2 className={styles.benefitTitle}>Processo reservado</h2>
            <p className={styles.benefitBody}>
              O pedido chega ao painel interno com prazo, orçamento e tipo da peça já estruturados.
            </p>
          </Card>
        </Stagger>
      </div>
    </PageContainer>
  );
}
