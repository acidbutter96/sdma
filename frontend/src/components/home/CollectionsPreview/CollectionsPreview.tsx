import { CollectionShowcaseGrid } from "@/components/common/CollectionShowcaseGrid/CollectionShowcaseGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";
import { collectionsMock } from "@/mocks/collections.mock";

export function CollectionsPreview() {
  return (
    <WireframeSection
      eyebrow="Collections"
      title="COLLECTIONS"
      description="Coleções como territórios visuais. Nada de grid comum de loja; cada bloco abre um universo editorial e depois conecta ao shop."
    >
      <CollectionShowcaseGrid
        items={collectionsMock.map((collection) => ({
          title: collection.name,
          body: collection.description,
          href: `${routes.collections}/${collection.slug}`,
          hint: collection.description,
          mediaLabel: `${collection.name} collection image`,
        }))}
      />
    </WireframeSection>
  );
}
