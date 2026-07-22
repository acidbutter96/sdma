"use client";

import Link from "next/link";

import { Badge } from "@/components/ui/Badge/Badge";
import { Card } from "@/components/ui/Card/Card";
import { CinematicGallery } from "@/components/ui/CinematicGallery/CinematicGallery";
import { FavoriteButton } from "@/components/favorites/FavoriteButton/FavoriteButton";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { RevealText } from "@/components/motion/RevealText/RevealText";
import { SectionReveal } from "@/components/motion/SectionReveal/SectionReveal";
import { Stagger } from "@/components/motion/Stagger/Stagger";
import { routes } from "@/lib/routes";
import type { Artifact } from "@/types/artifact";

import styles from "@/app/archive/[slug]/page.module.scss";

type ArtifactDetailExperienceProps = {
  artifact: Artifact;
  relatedCollection?: {
    name: string;
    description: string;
  };
  bespokeHref: string;
  relatedArtifacts: Artifact[];
};

export function ArtifactDetailExperience({
  artifact,
  relatedCollection,
  bespokeHref,
  relatedArtifacts,
}: ArtifactDetailExperienceProps) {
  const galleryItems = [
    {
      id: `${artifact.slug}-01`,
      label: `${artifact.name} / visão frontal`,
      caption: "Entrada principal da peça dentro de uma leitura de campanha, com foco em presença e materialidade.",
    },
    {
      id: `${artifact.slug}-02`,
      label: `${artifact.name} / ferragens`,
      caption: `Recorte de superfície para destacar ${artifact.materials.join(", ")} e a tensão entre peso, ritual e acabamento.`,
    },
    {
      id: `${artifact.slug}-03`,
      label: `${artifact.name} / contexto`,
      caption: "Leitura editorial de uso, performance e continuidade para sob medida.",
    },
  ];

  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <SectionReveal className={styles.mediaCard} origin="left">
          <CinematicGallery items={galleryItems} />
        </SectionReveal>

        <SectionReveal className={styles.copy} origin="right">
          <span className={styles.eyebrow}>Detalhe do artefato</span>
          <RevealText as="h1" className={styles.title} text={artifact.name} />
          <Badge variant={artifact.status}>{artifact.status.replace("_", " ")}</Badge>
          <p className={styles.body}>{artifact.description}</p>
          <p className={styles.meta}>{artifact.year} / {artifact.materials.join(" / ")}</p>
          <div className={styles.detailActions}>
            <FavoriteButton
              id={artifact.id}
              slug={artifact.slug}
              title={artifact.name}
              image={artifact.images[0]}
              type="artifact"
            />
            <TextButton href={bespokeHref}>Solicitar peça similar</TextButton>
          </div>
        </SectionReveal>
      </section>

      <Stagger className={styles.grid}>
        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Materiais e presença</p>
          <h2 className={styles.relatedTitle}>Industrial leather archive</h2>
          <p className={styles.body}>
            {artifact.materials.join(", ")} operam aqui como linguagem visual e tátil, não como especificação seca de catálogo.
          </p>
        </Card>

        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Collection</p>
          <h2 className={styles.relatedTitle}>{relatedCollection?.name ?? "Coleção"}</h2>
          <p className={styles.body}>
            {relatedCollection?.description ?? "A coleção relacionada ancora este artefato dentro de um território visual coerente."}
          </p>
        </Card>

        <Card className={styles.panel}>
          <p className={styles.panelTitle}>Continuar para sob medida</p>
          <p className={styles.body}>
            A mesma leitura visual pode continuar como derivação privada, ajuste de ferragem, novo encaixe corporal ou expansão cenográfica.
          </p>
          <Link href={bespokeHref} className={styles.requestLink}>
            Abrir sob medida com referência
          </Link>
        </Card>
      </Stagger>

      <section className={styles.relatedSection}>
        <div className={styles.relatedHeader}>
          <p className={styles.panelTitle}>Relacionados</p>
          <h2 className={styles.relatedTitle}>Outros artefatos desta coleção</h2>
        </div>
        <div className={styles.relatedGrid}>
          {relatedArtifacts.map((relatedArtifact) => (
            <Card key={relatedArtifact.id} className={styles.panel}>
              <p className={styles.panelTitle}>{relatedArtifact.status}</p>
              <h3 className={styles.relatedTitle}>{relatedArtifact.name}</h3>
              <p className={styles.body}>{relatedArtifact.description}</p>
              <TextButton href={`${routes.archive}/${relatedArtifact.slug}`}>
                Abrir artefato
              </TextButton>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
