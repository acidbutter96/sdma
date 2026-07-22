import { notFound } from "next/navigation";

import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { getItemBySlug } from "@/lib/mock-utils";
import { routes } from "@/lib/routes";
import { collectionsMock } from "@/mocks/collections.mock";
import { editorialsMock } from "@/mocks/editorials.mock";
import { artifactsMock } from "@/mocks/artifacts.mock";

import styles from "./page.module.scss";

type CollectionDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function CollectionDetailPage({
  params,
}: CollectionDetailPageProps) {
  const { slug } = await params;
  const collection = getItemBySlug(collectionsMock, slug);

  if (!collection) {
    notFound();
  }

  const relatedArtifacts = artifactsMock.filter(
    (artifact) => artifact.collectionSlug === collection.slug,
  );
  const relatedEditorial = editorialsMock[0];

  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Detalhe da coleção</span>
            <h1 className={styles.title}>{collection.name}</h1>
            <p className={styles.description}>{collection.description}</p>
          </div>

          <Card className={styles.mediaCard}>
            <MediaPlaceholder
              className={styles.media}
              label={`${collection.name} visual da coleção`}
            />
          </Card>
        </section>

        <section className={styles.grid}>
          <Card className={styles.panel}>
            <p className={styles.panelTitle}>Artefatos em destaque</p>
            <div className={styles.list}>
              {relatedArtifacts.map((artifact) => (
                <div key={artifact.slug} className={styles.listItem}>
                  <strong>{artifact.name}</strong>
                  <span>{artifact.description}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className={styles.panel}>
            <p className={styles.panelTitle}>Editorial relacionado</p>
            <h2 className={styles.relatedTitle}>{relatedEditorial?.title}</h2>
            <p className={styles.relatedBody}>{relatedEditorial?.summary}</p>
            <TextButton href={`${routes.editorials}/${relatedEditorial?.slug ?? ""}`}>
              Ver editorial
            </TextButton>
          </Card>
        </section>
      </div>
    </PageContainer>
  );
}
