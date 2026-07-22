import { Card } from "@/components/ui/Card/Card";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { FadeIn } from "@/components/motion/FadeIn/FadeIn";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { RevealUp } from "@/components/motion/RevealUp/RevealUp";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { routes } from "@/lib/routes";

import styles from "./ManifestoWireframe.module.scss";

const manifestoBlocks = [
  {
    title: "Visão da marca",
    body: "Um bloco estrutural para valores, linguagem simbólica e o território emocional da marca.",
  },
  {
    title: "Objetos e significado",
    body: "Uma seção para mostrar como coleções e artefatos carregam ritual, memória e preservação.",
  },
  {
    title: "Posicionamento além do comércio",
    body: "Um bloco final que deixa claro por que a SDMA apresenta produtos só depois de história, autoria e contexto.",
  },
];

export function ManifestoWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <FadeIn>
              <span className={styles.eyebrow}>Manifesto</span>
            </FadeIn>
            <RevealText
              as="h1"
              className={styles.title}
              text={"Objetos, ritual\ne autoria antes\ndo comércio."}
            />
            <FadeIn>
              <p className={styles.description}>
                A SDMA enquadra peças e artefatos como portadores de memória,
                intimidade e peso simbólico. O manifesto abre o site com visão,
                clima e intenção antes de qualquer superfície transacional.
              </p>
            </FadeIn>
            <Stagger className={styles.actions}>
              <TextButton href={routes.collections}>Entrar nas coleções</TextButton>
              <TextButton href={routes.journal}>Ler o diário</TextButton>
            </Stagger>
          </div>

          <FadeIn>
            <Card className={styles.heroMediaCard}>
              <MediaPlaceholder
                className={styles.heroMedia}
                label="Composição visual do manifesto"
              />
              <p className={styles.mediaCaption}>
                Um still editorial, quadro de campanha ou close-up de objeto ritual
                ancora a página com atmosfera em vez de merchandising centrado no produto.
              </p>
            </Card>
          </FadeIn>
        </section>

        <Stagger className={styles.blockGrid} aria-label="Manifesto blocks">
          {manifestoBlocks.map((block) => (
            <FadeIn key={block.title} className={styles.blockCard} as="article">
              <span className={styles.blockIndex}>0{manifestoBlocks.indexOf(block) + 1}</span>
              <h2 className={styles.blockTitle}>{block.title}</h2>
              <p className={styles.blockBody}>{block.body}</p>
            </FadeIn>
          ))}
        </Stagger>

        <RevealUp className={styles.closing} as="section">
          <div className={styles.closingFrame}>
            <span className={styles.eyebrow}>Encerramento</span>
            <p className={styles.closingLead}>
              A pessoa deve sair desta página com a sensação clara de que a SDMA
              é um universo de marca, não um catálogo genérico.
            </p>
          </div>
          <div className={styles.closingLinks}>
            <TextButton href={routes.atelier}>Ver o atelier</TextButton>
            <TextButton href={routes.bespoke}>Abrir sob medida</TextButton>
            <TextButton href={routes.archive}>Visitar o arquivo</TextButton>
          </div>
        </RevealUp>
      </div>
    </PageContainer>
  );
}
