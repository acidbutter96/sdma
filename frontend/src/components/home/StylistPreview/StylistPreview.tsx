"use client";

import { HoverLift } from "@/components/motion/HoverLift/HoverLift";
import { MediaZoom } from "@/components/motion/MediaZoom/MediaZoom";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";
import { journalMock } from "@/mocks/journal.mock";

import styles from "./StylistPreview.module.scss";

export function StylistPreview() {
  const [origin, process, culture] = journalMock;

  return (
    <section className={styles.section}>
      <div className={styles.heroRow}>
        <SectionReveal className={styles.copy} origin="left">
          <span className={styles.eyebrow}>Journal / The Stylist</span>
          <RevealText
            as="h2"
            className={styles.title}
            text="A trajetória por trás do couro, do metal e do ritual."
          />
          <p className={styles.description}>
            Uma camada editorial para contar quem cria as peças, como a linguagem
            nasceu, quais referências atravessam a marca e como cada coleção
            conversa com performance, noite, corpo e identidade.
          </p>
          <div className={styles.actions}>
            <TextButton href={routes.about}>Ler trajetória</TextButton>
            <TextButton href={routes.journal}>Ver diário</TextButton>
          </div>
        </SectionReveal>

        <SectionReveal className={styles.mediaCard} origin="right">
          <MediaZoom intensity="medium">
            <MediaPlaceholder
              className={styles.media}
              label="PROFILE / PROCESS / REFERENCES"
            />
          </MediaZoom>
          <p className={styles.mediaCaption}>PROFILE / PROCESS / REFERENCES</p>
        </SectionReveal>
      </div>

      <Stagger className={styles.storyGrid}>
        {[
          { post: origin, label: "LER ENTRADA" },
          { post: process, label: "LER ENTRADA" },
          { post: culture, label: "LER ENTRADA" },
        ]
          .filter((item) => item.post)
          .map(({ post, label }) => (
            <HoverLift key={post.slug} className={styles.storyCard} as="article">
              <p className={styles.storyMeta}>{post.category}</p>
              <h3 className={styles.storyTitle}>{post.title}</h3>
              <p className={styles.storyBody}>{post.excerpt}</p>
              <TextButton href={`${routes.journal}/${post.slug}`}>{label}</TextButton>
            </HoverLift>
          ))}
      </Stagger>
    </section>
  );
}
