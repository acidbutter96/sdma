"use client";

import type { CheckoutDraft } from "@/types/checkout";
import type { MockOrder } from "@/types/order";

import { createPersistedStore } from "@/store/utils/createPersistedStore";

type CheckoutState = {
  draft: CheckoutDraft;
  lastOrder?: MockOrder;
};

export const emptyCheckoutDraft: CheckoutDraft = {
  customer: {
    name: "",
    email: "",
    phone: "",
    instagram: "",
  },
  address: {
    zipCode: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  },
  notes: "",
};

const initialState: CheckoutState = {
  draft: emptyCheckoutDraft,
};

const store = createPersistedStore<CheckoutState>("sdma-checkout", initialState);

export const checkoutStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  getState: store.getState,
  subscribe: store.subscribe,
  setDraft(draft: CheckoutDraft) {
    store.setState((current) => ({
      ...current,
      draft,
    }));
  },
  setLastOrder(lastOrder: MockOrder) {
    store.setState((current) => ({
      ...current,
      lastOrder,
    }));
  },
  clearDraft() {
    store.setState((current) => ({
      ...current,
      draft: emptyCheckoutDraft,
    }));
  },
};
