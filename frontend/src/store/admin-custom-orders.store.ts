"use client";

import type { CustomOrder, CustomOrderStatus } from "@/types/custom-order";

import { createMockId } from "@/lib/id";
import { customOrdersMock } from "@/mocks/custom-orders.mock";
import { createPersistedStore } from "@/store/utils/createPersistedStore";

type CustomOrdersState = {
  items: CustomOrder[];
};

const store = createPersistedStore<CustomOrdersState>("sdma-admin-custom-orders", {
  items: customOrdersMock,
});

export const adminCustomOrdersStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  subscribe: store.subscribe,
  getState: store.getState,
  list() {
    return store.getState().items;
  },
  getById(id: string) {
    return store.getState().items.find((item) => item.id === id);
  },
  create(order: CustomOrder) {
    store.setState((current) => ({
      items: [order, ...current.items],
    }));
  },
  update(id: string, updates: Partial<CustomOrder>) {
    store.setState((current) => ({
      items: current.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item,
      ),
    }));
  },
  delete(id: string) {
    store.setState((current) => ({
      items: current.items.filter((item) => item.id !== id),
    }));
  },
  search(query: string) {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return store.getState().items;
    }

    return store.getState().items.filter((item) =>
      `${item.clientName} ${item.email}`.toLowerCase().includes(normalizedQuery),
    );
  },
  filter(predicate: (item: CustomOrder) => boolean) {
    return store.getState().items.filter(predicate);
  },
  updateStatus(id: string, status: CustomOrderStatus) {
    store.setState((current) => ({
      items: current.items.map((item) =>
        item.id === id
          ? {
              ...item,
              status,
              statusHistory: [
                ...item.statusHistory,
                {
                  id: createMockId("orderstatus"),
                  status,
                  createdAt: new Date().toISOString(),
                  label: `Status alterado para ${status}`,
                },
              ],
            }
          : item,
      ),
    }));
  },
  addInternalNote(id: string, body: string, author = "Admin") {
    store.setState((current) => ({
      items: current.items.map((item) =>
        item.id === id
          ? {
              ...item,
              internalNotes: [
                ...item.internalNotes,
                {
                  id: createMockId("ordernote"),
                  body,
                  createdAt: new Date().toISOString(),
                  author,
                },
              ],
            }
          : item,
      ),
    }));
  },
};
