import { BespokeWireframe } from "@/components/bespoke/BespokeWireframe/BespokeWireframe";
import { getItemBySlug } from "@/lib/mock-utils";
import { artifactsMock } from "@/mocks/artifacts.mock";

type BespokePageProps = {
  searchParams: Promise<{
    artifact?: string;
  }>;
};

export default async function BespokePage({ searchParams }: BespokePageProps) {
  const { artifact } = await searchParams;
  const sourceArtifact = artifact
    ? getItemBySlug(artifactsMock, artifact)
    : undefined;

  return <BespokeWireframe sourceArtifact={sourceArtifact} />;
}
