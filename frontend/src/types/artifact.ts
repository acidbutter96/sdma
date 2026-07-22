export type ArtifactStatus =
  | "available"
  | "bespoke"
  | "unique_piece"
  | "archived"
  | "sold_out";

export type Artifact = {
  id: string;
  slug: string;
  name: string;
  description: string;
  materials: string[];
  collectionSlug: string;
  year: number;
  status: ArtifactStatus;
  images: string[];
};
