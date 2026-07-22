import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { stylistMock } from "@/mocks/stylist.mock";

export function StylistStatement() {
  return (
    <WireframeSection
      eyebrow="Statement"
      title="A trajectory behind leather, metal and ritual."
      description={stylistMock.statement}
    />
  );
}
