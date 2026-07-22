import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { Card } from "@/components/ui/Card/Card";
import { TextButton } from "@/components/ui/TextButton/TextButton";
import { routes } from "@/lib/routes";

import { CollectionGrid } from "../CollectionGrid/CollectionGrid";
import styles from "./CollectionsWireframe.module.scss";

export function CollectionsWireframe() {
  return (
    <PageContainer>
      <div className={styles.page}>
        <section className={styles.hero}>
          <div className={styles.copy}>
            <span className={styles.eyebrow}>Collections</span>
            <h1 className={styles.title}>Collections as visual territories, not a generic shop grid.</h1>
            <p className={styles.description}>
              Cada coleção abre um universo com sua própria tensão, matéria e
              linguagem. A navegação deve apresentar capítulos editoriais antes
              de conduzir o visitante ao acervo ou ao shop.
            </p>
          </div>

          <Card className={styles.noteCard}>
            <p className={styles.noteTitle}>Editorial navigation</p>
            <p className={styles.noteBody}>
              The Red Room, The Chains, The Spikes e The Ritual funcionam como
              portas de entrada para atmosferas distintas dentro da SDMA.
            </p>
            <TextButton href={routes.archive}>Ver archive / shop</TextButton>
          </Card>
        </section>

        <CollectionGrid />
      </div>
    </PageContainer>
  );
}
