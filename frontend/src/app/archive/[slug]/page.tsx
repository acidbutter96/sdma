import { notFound } from "next/navigation";

import { ArtifactDetailExperience } from "@/components/archive/ArtifactDetailExperience/ArtifactDetailExperience";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { getItemBySlug } from "@/lib/mock-utils";
import { routes } from "@/lib/routes";
import { artifactsMock } from "@/mocks/artifacts.mock";
import { collectionsMock } from "@/mocks/collections.mock";

type ArchiveDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function ArchiveDetailPage({
  params,
}: ArchiveDetailPageProps) {
  const { slug } = await params;
  const artifact = getItemBySlug(artifactsMock, slug);

  if (!artifact) {
    notFound();
  }

  const relatedCollection = collectionsMock.find(
    (collection) => collection.slug === artifact.collectionSlug,
  );
  const relatedArtifacts = artifactsMock.filter(
    (candidate) =>
      candidate.slug !== artifact.slug &&
      candidate.collectionSlug === artifact.collectionSlug,
  );

  return (
    <PageContainer>
      <ArtifactDetailExperience
        artifact={artifact}
        bespokeHref={`${routes.bespoke}?artifact=${artifact.slug}`}
        relatedArtifacts={relatedArtifacts}
        relatedCollection={
          relatedCollection
            ? {
                name: relatedCollection.name,
                description: relatedCollection.description,
              }
            : undefined
        }
      />
    </PageContainer>
  );
}
