"use client";

import type { BespokeRequestDraft } from "@/types/bespoke";

import { createPersistedStore } from "@/store/utils/createPersistedStore";

type BespokeState = {
  draft: BespokeRequestDraft;
  lastSubmittedAt?: string;
};

export const emptyBespokeDraft: BespokeRequestDraft = {
  name: "",
  email: "",
  phone: "",
  instagram: "",
  city: "",
  pieceType: "other",
  budgetRange: "not_sure",
  description: "",
  referenceLinks: [],
  sourceArtifactSlug: undefined,
};

const initialState: BespokeState = {
  draft: emptyBespokeDraft,
};

const store = createPersistedStore<BespokeState>("sdma-bespoke", initialState);

export const bespokeStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  getState: store.getState,
  subscribe: store.subscribe,
  setDraft(draft: BespokeRequestDraft) {
    store.setState((current) => ({
      ...current,
      draft,
    }));
  },
  markSubmitted() {
    store.setState((current) => ({
      ...current,
      lastSubmittedAt: new Date().toISOString(),
    }));
  },
  clearDraft() {
    store.setState((current) => ({
      ...current,
      draft: emptyBespokeDraft,
    }));
  },
};
