import { Input } from "@/components/ui/Input/Input";
import { Select } from "@/components/ui/Select/Select";
import { Textarea } from "@/components/ui/Textarea/Textarea";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { bespokeMock } from "@/mocks/bespoke.mock";

import styles from "./BespokeWireframe.module.scss";

export function BespokeWireframe() {
  const lead = bespokeMock[0];

  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Bespoke</span>
            <h1 className={styles.title}>Bespoke custom creations.</h1>
            <p className={styles.description}>
              Sistema para encomendas de peças únicas: performance, editorial,
              drag, festa, palco ou uso pessoal. O formulário captura referência
              visual, orçamento, prazo e tipo da peça para virar pedido no
              painel interno.
            </p>

            <div className={styles.tagRow}>
              {lead.materials.map((material) => (
                <Badge key={material}>{material}</Badge>
              ))}
            </div>
          </div>

          <Card className={styles.formCard}>
            <p className={styles.formHeading}>INITIATE THE RITUAL</p>
            <form className={styles.form}>
            <div className={styles.formGrid}>
              <Input label="Nome" placeholder="Seu nome" />
              <Input label="Instagram" placeholder="@perfil" />
              <Input label="WhatsApp" placeholder="+55 11 99999-9999" />
              <Input label="Cidade" placeholder="Sua cidade" />
            </div>
            <Select
              label="Tipo da peça"
              defaultValue=""
              options={[
                { label: "Selecione uma direção", value: "" },
                { label: "Harness", value: "harness" },
                { label: "Coleira", value: "coleira" },
                { label: "Headpiece", value: "headpiece" },
                { label: "Corset", value: "corset" },
              ]}
            />
            <Textarea
              label="Descrição e referências"
              placeholder="Conte o contexto, a atmosfera e as referências do pedido."
            />
          </form>
          </Card>
        </section>

        <section className={styles.benefits}>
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
        </section>
      </div>
    </PageContainer>
  );
}
