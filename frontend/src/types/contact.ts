import type { InternalNote } from "@/types/custom-order";

export type ContactCategory =
  | "collaboration"
  | "product_inquiry"
  | "editorial"
  | "event"
  | "other";

export type ContactStatus =
  | "new"
  | "read"
  | "in_progress"
  | "answered"
  | "archived";

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  instagram?: string;
  category: ContactCategory;
  subject: string;
  message: string;
  status: ContactStatus;
  internalNotes: InternalNote[];
  createdAt: string;
};
