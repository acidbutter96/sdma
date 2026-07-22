import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { routes } from "@/lib/routes";
import { Card } from "@/components/ui/Card/Card";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";

import styles from "./AtelierWireframe.module.scss";

const atelierStages = [
  {
    label: "01 Research",
    title: "References and symbolic study",
    body: "The atelier begins with references, archival notes, materials, and the emotional logic behind each future object.",
  },
  {
    label: "02 Prototype",
    title: "Shape, fittings, and revisions",
    body: "Forms are tested through mockups, fittings, and adjustments that preserve both comfort and ceremonial intensity.",
  },
  {
    label: "03 Finish",
    title: "Surface, hardware, and closure",
    body: "Final pieces receive trims, metal elements, finishes, and construction details that define the SDMA signature.",
  },
];

export function AtelierWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>Atelier</span>
            <h1 className={styles.title}>Artesanato, metal, couro e construção deliberada.</h1>
            <p className={styles.description}>
              A página do atelier deve parecer mais um dossiê privado de
              oficina do que uma FAQ de fabricação. Ela introduz processo,
              materiais e o tempo por trás de cada peça da SDMA.
            </p>
            <TextButton href={routes.bespoke}>Solicitar sob medida</TextButton>
          </div>

          <Card className={styles.heroPanel}>
            <MediaPlaceholder
              className={styles.heroMedia}
              label="Imagem do atelier"
            />
            <div className={styles.heroNote}>
              <strong>Nota da oficina</strong>
              <p>
                Uma imagem futura ou loop curto pode mostrar mesas, ferramentas,
                retalhos de couro, ferragens e silhuetas em processo.
              </p>
            </div>
          </Card>
        </section>

        <section className={styles.stageGrid} aria-label="Atelier stages">
          {atelierStages.map((stage) => (
            <Card key={stage.label} className={styles.stageCard}>
              <span className={styles.stageLabel}>{stage.label}</span>
              <h2 className={styles.stageTitle}>{stage.title}</h2>
              <p className={styles.stageBody}>{stage.body}</p>
            </Card>
          ))}
        </section>

        <section className={styles.materials}>
          <Card className={styles.materialCard}>
            <span className={styles.eyebrow}>Materiais</span>
            <h2 className={styles.subheading}>Decisões táteis e presença de longa duração.</h2>
            <p className={styles.description}>
              Couro, ferragens metálicas e tecidos densos devem ser apresentados
              como decisões estéticas e estruturais, e não como fichas de produto planas.
            </p>
          </Card>

          <Card className={styles.materialCard}>
            <span className={styles.eyebrow}>Ambiente</span>
            <h2 className={styles.subheading}>Uma oficina com gravidade editorial.</h2>
            <p className={styles.description}>
              A página pode depois expandir para faixas de galeria, detalhes de
              ferramentas e fragmentos de processo que conectem a fabricação ao
              mito maior da marca.
            </p>
          </Card>
        </section>
      </div>
    </PageContainer>
  );
}
