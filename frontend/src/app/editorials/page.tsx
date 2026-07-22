import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";
import { editorialsMock } from "@/mocks/editorials.mock";

import styles from "./page.module.scss";

export default function EditorialsPage() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Journal / The Stylist</span>
            <h1 className={styles.title}>A trajetória por trás do couro, do metal e do ritual.</h1>
            <p className={styles.description}>
              Narrativas image-led que reforçam o universo da SDMA por meio de
              origem, processo e cultura.
            </p>
          </div>

          <Card className={styles.noteCard}>
            <p className={styles.noteTitle}>Projetos narrativos</p>
            <p className={styles.noteBody}>
              A página organiza ensaios editoriais como portas de entrada para o
              universo da marca.
            </p>
            <TextButton href={routes.collections}>Ver coleções</TextButton>
          </Card>
        </section>

        <section className={styles.grid}>
          {editorialsMock.map((editorial) => (
            <Card key={editorial.slug} className={styles.card}>
              <p className={styles.meta}>{editorial.publishedAt}</p>
              <h2 className={styles.cardTitle}>{editorial.title}</h2>
              <p className={styles.cardBody}>{editorial.summary}</p>
              <TextButton href={`${routes.editorials}/${editorial.slug}`}>
                Ver editorial
              </TextButton>
            </Card>
          ))}
        </section>
      </div>
    </PageContainer>
  );
}
