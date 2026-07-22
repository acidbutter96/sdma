import { CollectionShowcaseGrid } from "@/components/common/CollectionShowcaseGrid/CollectionShowcaseGrid";
import { routes } from "@/lib/routes";
import { collectionsMock } from "@/mocks/collections.mock";

export function CollectionGrid() {
  return (
    <CollectionShowcaseGrid
      items={collectionsMock.map((collection) => ({
        title: collection.name,
        body: collection.description,
        href: `${routes.collections}/${collection.slug}`,
        hint: collection.slug.replace(/-/g, " / "),
        mediaLabel: `${collection.name} imagem da coleção`,
      }))}
    />
  );
}
