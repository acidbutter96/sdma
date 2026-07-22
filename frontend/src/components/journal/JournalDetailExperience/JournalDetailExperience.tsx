"use client";

import { Card } from "@/components/ui/Card/Card";
import { CinematicGallery } from "@/components/ui/CinematicGallery/CinematicGallery";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import type { JournalPost } from "@/types/journal";

import styles from "@/app/journal/[slug]/page.module.scss";

type JournalDetailExperienceProps = {
  post: JournalPost;
  relatedPost?: JournalPost;
  relatedHref: string;
};

export function JournalDetailExperience({
  post,
  relatedPost,
  relatedHref,
}: JournalDetailExperienceProps) {
  const galleryItems = [
    {
      id: `${post.slug}-01`,
      label: `${post.title} / cover`,
      caption: "Capa principal da leitura editorial, com peso atmosférico suficiente para sustentar a entrada no texto.",
    },
    {
      id: `${post.slug}-02`,
      label: `${post.title} / fragmento`,
      caption: "Fragmento visual de processo, matéria ou cultura ligado ao argumento central do artigo.",
    },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <SectionReveal className={styles.copy} origin="left">
          <span className={styles.eyebrow}>Artigo do diário</span>
          <RevealText as="h1" className={styles.title} text={post.title} />
          <p className={styles.meta}>{post.category} / {post.publishedAt}</p>
          <p className={styles.body}>{post.excerpt}</p>
        </SectionReveal>

        <SectionReveal className={styles.mediaCard} origin="right">
          <CinematicGallery items={galleryItems} />
        </SectionReveal>
      </section>

      <Stagger className={styles.grid}>
        <Card className={styles.articleCard}>
          <p className={styles.panelTitle}>Leitura longa</p>
          <p className={styles.body}>
            {post.excerpt} Esta leitura avança em ritmo lento, alternando corpo, matéria,
            memória e construção de imagem para manter conforto de leitura sem perder densidade visual.
          </p>
          <p className={styles.body}>
            O objetivo desta camada não é só informar. Ela precisa sustentar atmosfera,
            autoria e permanência, como se cada parágrafo abrisse uma sala nova dentro do universo SDMA.
          </p>
        </Card>

        <Card className={styles.articleCard}>
          <p className={styles.panelTitle}>Artigo relacionado</p>
          <h2 className={styles.relatedTitle}>{relatedPost?.title ?? "Continuar leitura"}</h2>
          <p className={styles.body}>
            {relatedPost?.excerpt ?? "Uma nova entrada editorial prolonga origem, processo e cultura."}
          </p>
          <TextButton href={relatedHref}>Ler artigo relacionado</TextButton>
        </Card>
      </Stagger>
    </div>
  );
}
