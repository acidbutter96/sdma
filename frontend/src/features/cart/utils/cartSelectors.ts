import type { CartItem } from "@/types/cart";

export function getCartSubtotal(items: CartItem[]) {
  return items.reduce(
    (subtotal, item) => subtotal + item.priceInCents * item.quantity,
    0,
  );
}

export function getCartTotalItems(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}
