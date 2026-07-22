"use client";

import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";

import styles from "./AtelierPreview.module.scss";

export function AtelierPreview() {
  return (
    <section className={styles.section}>
      <SectionReveal className={styles.copy} origin="left">
        <span className={styles.eyebrow}>Atelier</span>
        <RevealText
          as="h2"
          className={styles.title}
          text="Artesanato, metal, couro e construção deliberada."
        />
        <p className={styles.description}>
          O atelier apresenta processo, materiais e ritmo de construção com
          leitura mais próxima de dossiê editorial do que de ficha técnica.
        </p>
        <TextButton href={routes.atelier}>Ver atelier</TextButton>
      </SectionReveal>

      <SectionReveal className={styles.mediaCard} origin="right">
        <MediaZoom intensity="medium">
          <MediaPlaceholder
            className={styles.media}
            label="Composição visual do atelier"
          />
        </MediaZoom>
        <div className={styles.noteGrid}>
          <p className={styles.noteTitle}>Pesquisa / protótipo / acabamento</p>
          <p className={styles.noteBody}>
            Ferragens, couro, cortes e acabamento aparecem como partes do
            manifesto visual da SDMA.
          </p>
        </div>
      </SectionReveal>
    </section>
  );
}
