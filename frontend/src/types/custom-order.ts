export type CustomOrderStatus =
  | "new"
  | "in_review"
  | "budget_sent"
  | "approved"
  | "production"
  | "finished"
  | "cancelled";

export type StatusHistoryEntry = {
  id: string;
  status: string;
  createdAt: string;
  label: string;
};

export type InternalNote = {
  id: string;
  body: string;
  createdAt: string;
  author: string;
};

export type CustomOrder = {
  id: string;
  clientName: string;
  email: string;
  phone?: string;
  instagram?: string;
  city?: string;
  pieceType: string;
  budgetRange: string;
  description: string;
  referenceLinks: string[];
  sourceArtifactSlug?: string;
  status: CustomOrderStatus;
  statusHistory: StatusHistoryEntry[];
  internalNotes: InternalNote[];
  createdAt: string;
};
