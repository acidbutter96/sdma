import { JournalStoryGrid } from "@/components/common/JournalStoryGrid/JournalStoryGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";
import { journalMock } from "@/mocks/journal.mock";

export function JournalPreview() {
  return (
    <WireframeSection
      eyebrow="Journal"
      title="JOURNAL"
      description="Origem, processo e cultura aparecem como entradas editoriais recorrentes dentro do universo SDMA."
    >
      <JournalStoryGrid
        items={journalMock.map((post) => ({
          title: post.title,
          body: post.excerpt,
          href: `${routes.journal}/${post.slug}`,
          meta: post.category,
        }))}
      />
    </WireframeSection>
  );
}
