"use client";

import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";

import styles from "./ManifestoPreview.module.scss";

export function ManifestoPreview() {
  return (
    <section className={styles.section}>
      <SectionReveal className={styles.labelColumn} origin="left">
        <span className={styles.eyebrow}>Manifesto</span>
      </SectionReveal>

      <SectionReveal className={styles.copyColumn} origin="up">
        <RevealText
          as="h2"
          className={styles.title}
          text="Não criamos acessórios. Criamos extensões para quem transforma o corpo em expressão."
        />
        <p className={styles.description}>
          A SDMA vive entre o culto underground, a moda dark, o ritualismo
          visual e a produção artesanal. O site deve vender atmosfera antes de
          vender produto: couro como armadura, metal como extensão, vermelho
          como marca de presença.
        </p>
      </SectionReveal>

      <HoverLift className={styles.callout} as="article">
        <p className={styles.calloutTitle}>MANIFESTO</p>
        <p className={styles.calloutBody}>
          O manifesto precisa deixar claro que a SDMA é um universo autoral antes de ser uma vitrine de produto.
        </p>
        <TextButton href={routes.manifesto}>Ler manifesto</TextButton>
      </HoverLift>
    </section>
  );
}
