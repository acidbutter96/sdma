import { ArtifactStoryGrid } from "@/components/common/ArtifactStoryGrid/ArtifactStoryGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { routes } from "@/lib/routes";
import { artifactsMock } from "@/mocks/artifacts.mock";

export function ArchivePreview() {
  return (
    <WireframeSection
      eyebrow="Archive / Shop"
      title="ARCHIVE / SHOP"
      description="A loja existe como arquivo de artefatos. A peça aparece como acervo, com descrição, disponibilidade e caminhos claros: comprar, solicitar personalização ou iniciar encomenda."
    >
      <ArtifactStoryGrid
        items={artifactsMock.map((artifact) => ({
          title: artifact.name,
          body: artifact.description,
          href: `${routes.archive}/${artifact.slug}`,
          code: `ARTIFACT ${artifact.id.split("-")[1].padStart(3, "0")}`,
          mediaLabel: `${artifact.name} artifact image`,
          status: artifact.status,
          priceLabel:
            artifact.slug === "harness-cromado"
              ? "R$ 480"
              : artifact.slug === "choker-sangue"
                ? "R$ 260"
                : "Sob consulta",
        }))}
      />
    </WireframeSection>
  );
}
