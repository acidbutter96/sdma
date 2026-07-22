"use client";

import type { CartItem, CartState } from "@/types/cart";

import { createPersistedStore } from "@/store/utils/createPersistedStore";

type CartStoreState = CartState;

const initialState: CartStoreState = {
  items: [],
  subtotalInCents: 0,
  totalItems: 0,
};

function calculateCartState(items: CartItem[]): CartStoreState {
  const normalizedItems = items.filter((item) => item.quantity > 0);

  return {
    items: normalizedItems,
    subtotalInCents: normalizedItems.reduce(
      (subtotal, item) => subtotal + item.priceInCents * item.quantity,
      0,
    ),
    totalItems: normalizedItems.reduce(
      (total, item) => total + item.quantity,
      0,
    ),
  };
}

const store = createPersistedStore<CartStoreState>("sdma-cart", initialState);

export const cartStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  getState: store.getState,
  subscribe: store.subscribe,
  addItem(item: Omit<CartItem, "quantity"> & { quantity?: number }) {
    store.setState((current) => {
      const quantity = Math.max(1, item.quantity ?? 1);
      const existing = current.items.find(
        (currentItem) => currentItem.productId === item.productId,
      );

      if (existing) {
        return calculateCartState(
          current.items.map((currentItem) =>
            currentItem.productId === item.productId
              ? { ...currentItem, quantity: currentItem.quantity + quantity }
              : currentItem,
          ),
        );
      }

      return calculateCartState([
        ...current.items,
        {
          ...item,
          quantity,
        },
      ]);
    });
  },
  removeItem(productId: string) {
    store.setState((current) =>
      calculateCartState(
        current.items.filter((item) => item.productId !== productId),
      ),
    );
  },
  updateQuantity(productId: string, quantity: number) {
    store.setState((current) =>
      calculateCartState(
        current.items.map((item) =>
          item.productId === productId
            ? { ...item, quantity: Math.max(1, quantity) }
            : item,
        ),
      ),
    );
  },
  clearCart() {
    store.setState(initialState);
  },
  getTotalItems() {
    return store.getState().totalItems;
  },
  getSubtotal() {
    return store.getState().subtotalInCents;
  },
};
