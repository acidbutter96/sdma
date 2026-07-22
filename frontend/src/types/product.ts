export type Product = {
  id: string;
  slug: string;
  name: string;
  description: string;
  priceInCents: number;
  images: string[];
  available: boolean;
  collectionSlug: string;
  productType: "harness" | "collar" | "headpiece" | "corset" | "accessory";
  releasedAt: string;
};
