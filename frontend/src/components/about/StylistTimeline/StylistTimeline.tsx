import { WireframeList } from "@/components/common/WireframeList/WireframeList";
import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { stylistMock } from "@/mocks/stylist.mock";

export function StylistTimeline() {
  return (
    <WireframeSection
      eyebrow="Timeline"
      title="Trajectory timeline"
      description="A chronological block that explains how the stylist's practice evolved into the SDMA platform."
    >
      <WireframeList
        items={stylistMock.milestones.map((milestone) => ({
          title: milestone.title,
          body: milestone.description,
          meta: milestone.year,
        }))}
      />
    </WireframeSection>
  );
}
