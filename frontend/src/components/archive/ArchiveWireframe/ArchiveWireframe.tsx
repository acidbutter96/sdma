 "use client";

import { useMemo, useState } from "react";

import { FavoriteButton } from "@/components/favorites/FavoriteButton/FavoriteButton";
import { Card } from "@/components/ui/Card/Card";
import { Select } from "@/components/ui/Select/Select";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { ArtifactStoryGrid } from "@/components/common/ArtifactStoryGrid/ArtifactStoryGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { collectionsMock } from "@/mocks/collections.mock";
import { routes } from "@/lib/routes";
import { artifactsMock } from "@/mocks/artifacts.mock";

import styles from "./ArchiveWireframe.module.scss";

export function ArchiveWireframe() {
  const [collection, setCollection] = useState("all");
  const [status, setStatus] = useState("all");
  const [material, setMaterial] = useState("all");

  const materialOptions = useMemo(() => {
    return Array.from(
      new Set(artifactsMock.flatMap((artifact) => artifact.materials)),
    );
  }, []);

  const filteredArtifacts = artifactsMock.filter((artifact) => {
    if (collection !== "all" && artifact.collectionSlug !== collection) {
      return false;
    }

    if (status !== "all" && artifact.status !== status) {
      return false;
    }

    if (material !== "all" && !artifact.materials.includes(material)) {
      return false;
    }

    return true;
  });

  return (
    <PageContainer>
      <div className={styles.page}>
        <WireframeSection
          eyebrow="Archive / Shop"
          title="ARCHIVE / SHOP"
          description="A loja existe como arquivo de artefatos. O produto aparece como peça de acervo, com descrição, disponibilidade e caminhos claros: comprar, solicitar personalização ou iniciar encomenda."
        >
          <div className={styles.filterGrid}>
            <Select
              label="Colecao"
              value={collection}
              options={[
                { label: "Todas", value: "all" },
                ...collectionsMock.map((item) => ({
                  label: item.name,
                  value: item.slug,
                })),
              ]}
              onChange={(event) => setCollection(event.target.value)}
            />
            <Select
              label="Status"
              value={status}
              options={[
                { label: "Todos", value: "all" },
                { label: "Disponivel", value: "available" },
                { label: "Bespoke", value: "bespoke" },
                { label: "Archived", value: "archived" },
                { label: "Sold out", value: "sold_out" },
              ]}
              onChange={(event) => setStatus(event.target.value)}
            />
            <Select
              label="Material"
              value={material}
              options={[
                { label: "Todos", value: "all" },
                ...materialOptions.map((item) => ({
                  label: item,
                  value: item,
                })),
              ]}
              onChange={(event) => setMaterial(event.target.value)}
            />
          </div>
        </WireframeSection>

        <WireframeSection
          eyebrow="Archive"
          title="Artifact grid"
          description="Artefatos apresentados como acervo visual, com leitura editorial e acesso direto aos detalhes."
        >
          {filteredArtifacts.length > 0 ? (
            <div className={styles.artifactGrid}>
              {filteredArtifacts.map((artifact) => (
                <Card key={artifact.id} className={styles.artifactCard}>
                  <div className={styles.media} aria-hidden="true" />
                  <div className={styles.cardHeader}>
                    <p className={styles.code}>
                      ARTIFACT {artifact.id.split("-")[1].padStart(3, "0")}
                    </p>
                    <FavoriteButton
                      id={artifact.id}
                      slug={artifact.slug}
                      title={artifact.name}
                      image={artifact.images[0]}
                      type="artifact"
                    />
                  </div>
                  <h2 className={styles.cardTitle}>{artifact.name}</h2>
                  <p className={styles.cardBody}>{artifact.description}</p>
                  <p className={styles.meta}>{artifact.materials.join(" / ")}</p>
                  <div className={styles.actions}>
                    <TextButton href={`${routes.archive}/${artifact.slug}`}>
                      Abrir detalhe
                    </TextButton>
                    <TextButton href={`${routes.bespoke}?artifact=${artifact.slug}`}>
                      Solicitar similar
                    </TextButton>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className={styles.emptyState}>
              <p className={styles.code}>Nenhum artefato</p>
              <h2 className={styles.cardTitle}>Sem resultado para este recorte</h2>
              <p className={styles.cardBody}>
                Ajuste o status, a coleção ou o material para recuperar peças do acervo.
              </p>
              <TextButton href={routes.bespoke}>Abrir sob medida</TextButton>
            </Card>
          )}
        </WireframeSection>
      </div>
    </PageContainer>
  );
}
