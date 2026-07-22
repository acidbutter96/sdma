export type BespokePieceType =
  | "harness"
  | "collar"
  | "corset"
  | "headpiece"
  | "accessory"
  | "other";

export type BespokeBudgetRange =
  | "under_500"
  | "500_1000"
  | "1000_2000"
  | "above_2000"
  | "not_sure";

export type BespokeRequestDraft = {
  name: string;
  email: string;
  phone?: string;
  instagram?: string;
  city?: string;
  pieceType: BespokePieceType;
  budgetRange: BespokeBudgetRange;
  description: string;
  referenceLinks?: string[];
  sourceArtifactSlug?: string;
};

export type BespokeRequest = {
  id: string;
  title: string;
  description: string;
  leadTimeInDays: number;
  materials: string[];
};
