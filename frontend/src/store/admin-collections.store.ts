"use client";

import type { Collection } from "@/types/collection";

import { collectionsMock } from "@/mocks/collections.mock";
import { createCrudStore } from "@/store/utils/createCrudStore";

export const adminCollectionsStore = createCrudStore<Collection>(
  "sdma-admin-collections",
  collectionsMock,
);
