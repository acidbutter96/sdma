"use client";

import type { FavoriteEntityType, FavoriteItem } from "@/types/favorite";

import { createPersistedStore } from "@/store/utils/createPersistedStore";

type FavoritesState = {
  items: FavoriteItem[];
};

const initialState: FavoritesState = {
  items: [],
};

const store = createPersistedStore<FavoritesState>(
  "sdma-favorites",
  initialState,
);

export const favoritesStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  getState: store.getState,
  subscribe: store.subscribe,
  toggle(item: FavoriteItem) {
    store.setState((current) => {
      const exists = current.items.some(
        (favorite) =>
          favorite.slug === item.slug && favorite.type === item.type,
      );

      return {
        items: exists
          ? current.items.filter(
              (favorite) =>
                !(favorite.slug === item.slug && favorite.type === item.type),
            )
          : [item, ...current.items],
      };
    });
  },
  isFavorite(slug: string, type: FavoriteEntityType) {
    return store
      .getState()
      .items.some((item) => item.slug === slug && item.type === type);
  },
};
