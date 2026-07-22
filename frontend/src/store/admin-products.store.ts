"use client";

import type { Product } from "@/types/product";

import { productsMock } from "@/mocks/products.mock";
import { createCrudStore } from "@/store/utils/createCrudStore";

export const adminProductsStore = createCrudStore<Product>(
  "sdma-admin-products",
  productsMock,
);
