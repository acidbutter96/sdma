import { WireframeGrid } from "@/components/common/WireframeGrid/WireframeGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { routes } from "@/lib/routes";
import { journalMock } from "@/mocks/journal.mock";

import styles from "./JournalWireframe.module.scss";

export function JournalWireframe() {
  const [featuredPost, ...otherPosts] = journalMock;

  return (
    <PageContainer>
      <div className={styles.page}>
        <WireframeSection
          eyebrow="Journal / The Stylist"
          title="A trajetória por trás do couro, do metal e do ritual."
          description="Uma camada editorial para contar quem cria as peças, como a linguagem nasceu, quais referências atravessam a marca e como cada coleção conversa com performance, noite, corpo e identidade."
        >
          <WireframeGrid
            items={[
              {
                title: featuredPost.title,
                body: featuredPost.excerpt,
                meta: `${featuredPost.category} / ${featuredPost.publishedAt}`,
                href: `${routes.journal}/${featuredPost.slug}`,
                linkLabel: "Ler trajetória",
              },
            ]}
          />
        </WireframeSection>

        <WireframeSection
          eyebrow="Journal"
          title="Ver diário"
          description="Origem, processo e cultura aparecem como entradas editoriais recorrentes dentro do universo SDMA."
        >
          <WireframeGrid
            items={otherPosts.map((post) => ({
              title: post.title,
              body: post.excerpt,
              meta: `${post.category} / ${post.publishedAt}`,
              href: `${routes.journal}/${post.slug}`,
              linkLabel: "Ler entrada",
            }))}
          />
        </WireframeSection>

        <WireframeSection
          eyebrow="Journal"
          title="Categorias"
          description="A organização editorial precisa deixar claro como origem, processo e cultura estruturam o diário."
        >
          <WireframeGrid
            items={[...new Set(journalMock.map((post) => post.category))].map(
              (category) => ({
                title: category,
                body: `Categoria editorial para ${category.toLowerCase()} artigos e futura filtragem.`,
              }),
            )}
          />
        </WireframeSection>
      </div>
    </PageContainer>
  );
}
