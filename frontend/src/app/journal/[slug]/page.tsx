import { notFound } from "next/navigation";

import { JournalDetailExperience } from "@/components/journal/JournalDetailExperience/JournalDetailExperience";
import { PageContainer } from "@/components/layout/PageContainer/PageContainer";
import { getItemBySlug } from "@/lib/mock-utils";
import { routes } from "@/lib/routes";
import { journalMock } from "@/mocks/journal.mock";

type JournalDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function JournalDetailPage({
  params,
}: JournalDetailPageProps) {
  const { slug } = await params;
  const post = getItemBySlug(journalMock, slug);

  if (!post) {
    notFound();
  }

  const relatedPost = journalMock.find((entry) => entry.slug !== post.slug);

  return (
    <PageContainer>
      <JournalDetailExperience
        post={post}
        relatedHref={`${routes.journal}/${relatedPost?.slug ?? ""}`}
        relatedPost={relatedPost}
      />
    </PageContainer>
  );
}
