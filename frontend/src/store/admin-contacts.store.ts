"use client";

import type { ContactMessage, ContactStatus } from "@/types/contact";

import { createMockId } from "@/lib/id";
import { contactsMock } from "@/mocks/contacts.mock";
import { createPersistedStore } from "@/store/utils/createPersistedStore";

type ContactsState = {
  items: ContactMessage[];
};

const store = createPersistedStore<ContactsState>("sdma-admin-contacts", {
  items: contactsMock,
});

export const adminContactsStore = {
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
  create(contact: ContactMessage) {
    store.setState((current) => ({
      items: [contact, ...current.items],
    }));
  },
  update(id: string, updates: Partial<ContactMessage>) {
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
  search(query: string) {
    const normalizedQuery = query.trim().toLowerCase();

    if (!normalizedQuery) {
      return store.getState().items;
    }

    return store.getState().items.filter((item) =>
      `${item.name} ${item.email}`.toLowerCase().includes(normalizedQuery),
    );
  },
  filter(predicate: (item: ContactMessage) => boolean) {
    return store.getState().items.filter(predicate);
  },
  updateStatus(id: string, status: ContactStatus) {
    store.setState((current) => ({
      items: current.items.map((item) =>
        item.id === id ? { ...item, status } : item,
      ),
    }));
  },
  addInternalNote(id: string, body: string, author = "Admin") {
    store.setState((current) => ({
      items: current.items.map((item) =>
        item.id === id
          ? {
              ...item,
              internalNotes: [
                ...item.internalNotes,
                {
                  id: createMockId("contactnote"),
                  body,
                  createdAt: new Date().toISOString(),
                  author,
                },
              ],
            }
          : item,
      ),
    }));
  },
};
