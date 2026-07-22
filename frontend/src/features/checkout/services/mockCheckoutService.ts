import type { CheckoutDraft } from "@/types/checkout";
import type { CartItem } from "@/types/cart";
import type { MockOrder } from "@/types/order";

import { createMockId, createMockOrderCode } from "@/lib/id";

export function createMockOrder(
  draft: CheckoutDraft,
  items: CartItem[],
): MockOrder {
  return {
    id: createMockId("order"),
    code: createMockOrderCode(),
    customerName: draft.customer.name,
    customerEmail: draft.customer.email,
    items,
    subtotalInCents: items.reduce(
      (subtotal, item) => subtotal + item.priceInCents * item.quantity,
      0,
    ),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  };
}
