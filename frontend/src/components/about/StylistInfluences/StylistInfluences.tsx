import { WireframeGrid } from "@/components/common/WireframeGrid/WireframeGrid";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { stylistMock } from "@/mocks/stylist.mock";

export function StylistInfluences() {
  return (
    <WireframeSection
      eyebrow="References"
      title="References"
      description="Key references, disciplines, and material cultures that shape the creative direction."
    >
      <WireframeGrid
        items={stylistMock.influences.map((influence) => ({
          title: influence.name,
          body: influence.description,
        }))}
      />
    </WireframeSection>
  );
}
