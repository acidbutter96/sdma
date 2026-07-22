import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { WireframeSplit } from "@/components/common/WireframeSplit/WireframeSplit";
import { stylistMock } from "@/mocks/stylist.mock";

export function StylistIntro() {
  return (
    <WireframeSection
      eyebrow="Journal / The Stylist"
      title={stylistMock.name}
      description={stylistMock.introduction}
    >
      <WireframeSplit
        leftTitle="Trajectory"
        leftBody={stylistMock.introduction}
        rightTitle="Profile / process / references"
        rightBody={stylistMock.portraitLabel}
      />
    </WireframeSection>
  );
}
