export type JournalPublishStatus = "draft" | "published" | "archived";

export type JournalPost = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  publishedAt: string;
  content: string;
  publishStatus: JournalPublishStatus;
};
