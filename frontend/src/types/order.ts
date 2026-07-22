import type { CartItem } from "@/types/cart";

export type MockOrderStatus =
  | "created"
  | "pending_payment"
  | "confirmed"
  | "cancelled";

export type MockOrder = {
  id: string;
  code: string;
  customerName: string;
  customerEmail: string;
  items: CartItem[];
  subtotalInCents: number;
  status: MockOrderStatus;
  createdAt: string;
};
