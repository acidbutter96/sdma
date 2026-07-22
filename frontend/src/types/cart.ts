export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  priceInCents: number;
  quantity: number;
  image?: string;
};

export type CartState = {
  items: CartItem[];
  subtotalInCents: number;
  totalItems: number;
};
