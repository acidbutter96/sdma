"use client";

import { createMockId } from "@/lib/id";
import { createPersistedStore } from "@/store/utils/createPersistedStore";

type CrudState<T> = {
  items: T[];
};

export function createCrudStore<T extends { id: string }>(
  storageKey: string,
  initialItems: T[],
) {
  const store = createPersistedStore<CrudState<T>>(storageKey, {
    items: initialItems,
  });

  return {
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
    create(item: Omit<T, "id"> & { id?: string }) {
      const nextItem = {
        ...item,
        id: item.id ?? createMockId(storageKey.replace(/[^a-z0-9]/gi, "")),
      } as T;

      store.setState((current) => ({
        items: [nextItem, ...current.items],
      }));

      return nextItem;
    },
    update(id: string, updates: Partial<T>) {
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
    search(query: string, matcher: (item: T, normalizedQuery: string) => boolean) {
      const normalizedQuery = query.trim().toLowerCase();

      if (!normalizedQuery) {
        return store.getState().items;
      }

      return store
        .getState()
        .items.filter((item) => matcher(item, normalizedQuery));
    },
    filter(predicate: (item: T) => boolean) {
      return store.getState().items.filter(predicate);
    },
  };
}
