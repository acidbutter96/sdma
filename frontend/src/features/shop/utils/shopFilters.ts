import type { Product } from "@/types/product";

export type ShopFilters = {
  availableOnly: boolean;
  collection: string;
  productType: string;
  priceRange: string;
  sort: "newest" | "price_low_high" | "price_high_low";
};

export const defaultShopFilters: ShopFilters = {
  availableOnly: false,
  collection: "all",
  productType: "all",
  priceRange: "all",
  sort: "newest",
};

export function filterAndSortProducts(
  products: Product[],
  filters: ShopFilters,
) {
  const filtered = products.filter((product) => {
    if (filters.availableOnly && !product.available) {
      return false;
    }

    if (
      filters.collection !== "all" &&
      product.collectionSlug !== filters.collection
    ) {
      return false;
    }

    if (
      filters.productType !== "all" &&
      product.productType !== filters.productType
    ) {
      return false;
    }

    if (filters.priceRange === "under_300" && product.priceInCents >= 30000) {
      return false;
    }

    if (
      filters.priceRange === "300_500" &&
      (product.priceInCents < 30000 || product.priceInCents > 50000)
    ) {
      return false;
    }

    if (filters.priceRange === "above_500" && product.priceInCents <= 50000) {
      return false;
    }

    return true;
  });

  return filtered.sort((left, right) => {
    if (filters.sort === "price_low_high") {
      return left.priceInCents - right.priceInCents;
    }

    if (filters.sort === "price_high_low") {
      return right.priceInCents - left.priceInCents;
    }

    return (
      new Date(right.releasedAt).getTime() - new Date(left.releasedAt).getTime()
    );
  });
}
