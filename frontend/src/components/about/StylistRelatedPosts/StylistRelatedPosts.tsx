import { WireframeGrid } from "@/components/common/WireframeGrid/WireframeGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";
import { journalMock } from "@/mocks/journal.mock";
import { stylistMock } from "@/mocks/stylist.mock";

export function StylistRelatedPosts() {
  const relatedPosts = journalMock.filter((post) =>
    stylistMock.relatedJournalSlugs.includes(post.slug),
  );

  return (
    <WireframeSection
      eyebrow="Reading paths"
      title="Ver diário"
      description="Entradas relacionadas que expandem origem, processo e cultura dentro da camada editorial da marca."
    >
      <WireframeGrid
        items={relatedPosts.map((post) => ({
          title: post.title,
          body: post.excerpt,
          meta: post.category,
          href: `${routes.journal}/${post.slug}`,
          linkLabel: "Ler entrada",
        }))}
      />
    </WireframeSection>
  );
}
