export type FavoriteEntityType =
  | "artifact"
  | "product"
  | "journal_post";

export type FavoriteItem = {
  id: string;
  slug: string;
  type: FavoriteEntityType;
  title: string;
  image?: string;
  createdAt: string;
};
