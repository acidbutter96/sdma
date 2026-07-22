import { JournalStoryGrid } from "@/components/common/JournalStoryGrid/JournalStoryGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";
import { editorialsMock } from "@/mocks/editorials.mock";

export function EditorialsPreview() {
  return (
    <WireframeSection
      eyebrow="Journal / The Stylist"
      title="A trajetória por trás do couro, do metal e do ritual."
      description="Entradas editoriais para origem, processo e cultura, prolongando a atmosfera da SDMA além do catálogo."
    >
      <JournalStoryGrid
        actionLabel="Ler entrada"
        items={editorialsMock.map((editorial) => ({
          title: editorial.title,
          body: editorial.summary,
          href: `${routes.editorials}/${editorial.slug}`,
          meta: editorial.publishedAt,
        }))}
      />
    </WireframeSection>
  );
}
