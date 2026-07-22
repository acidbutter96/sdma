"use client";

import type { FavoriteEntityType } from "@/types/favorite";

import { Button } from "@/components/ui/Button/Button";
import { favoritesStore } from "@/store/favorites.store";

type FavoriteButtonProps = {
  id: string;
  slug: string;
  title: string;
  image?: string;
  type: FavoriteEntityType;
  className?: string;
};

export function FavoriteButton({
  id,
  slug,
  title,
  image,
  type,
  className = "",
}: FavoriteButtonProps) {
  const items = favoritesStore.useStore((state) => state.items);
  const isFavorite = items.some(
    (item) => item.slug === slug && item.type === type,
  );

  return (
    <Button
      aria-pressed={isFavorite}
      className={className}
      variant={isFavorite ? "primary" : "secondary"}
      onClick={() =>
        favoritesStore.toggle({
          id,
          slug,
          title,
          image,
          type,
          createdAt: new Date().toISOString(),
        })
      }
    >
      {isFavorite ? "Salvo" : "Salvar"}
    </Button>
  );
}
