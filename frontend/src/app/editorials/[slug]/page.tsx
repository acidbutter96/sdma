import { notFound } from "next/navigation";

import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { MediaPlaceholder } from "@/components/ui/MediaPlaceholder/MediaPlaceholder";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { getItemBySlug } from "@/lib/mock-utils";
import { routes } from "@/lib/routes";
import { collectionsMock } from "@/mocks/collections.mock";
import { editorialsMock } from "@/mocks/editorials.mock";

import styles from "./page.module.scss";

type EditorialDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EditorialDetailPage({
  params,
}: EditorialDetailPageProps) {
  const { slug } = await params;
  const editorial = getItemBySlug(editorialsMock, slug);

  if (!editorial) {
    notFound();
  }

  const relatedCollection = collectionsMock[0];

  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Detalhe editorial</span>
            <h1 className={styles.title}>{editorial.title}</h1>
            <p className={styles.meta}>{editorial.publishedAt}</p>
            <p className={styles.body}>{editorial.summary}</p>
          </div>

          <Card className={styles.mediaCard}>
            <MediaPlaceholder
              className={styles.media}
              label={`${editorial.title} capa editorial`}
            />
          </Card>
        </section>

        <section className={styles.grid}>
          <Card className={styles.panel}>
            <p className={styles.panelTitle}>Corpo narrativo</p>
            <p className={styles.body}>
              {editorial.summary} Esta página reserva leitura editorial longa,
              sequências visuais e relações entre campanha, matéria e identidade.
            </p>
          </Card>

          <Card className={styles.panel}>
            <p className={styles.panelTitle}>Coleção relacionada</p>
            <h2 className={styles.relatedTitle}>{relatedCollection?.name}</h2>
            <p className={styles.body}>{relatedCollection?.description}</p>
            <TextButton href={`${routes.collections}/${relatedCollection?.slug ?? ""}`}>
              Ver coleção
            </TextButton>
          </Card>
        </section>
      </div>
    </PageContainer>
  );
}
