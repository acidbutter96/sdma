"use client";

import type { MockAdminUser } from "@/types/admin";

import { adminUsersMock } from "@/mocks/admin-users.mock";
import { createPersistedStore } from "@/store/utils/createPersistedStore";

type AdminSessionState = {
  user?: MockAdminUser;
};

const store = createPersistedStore<AdminSessionState>("sdma-admin-session", {});

export const adminSessionStore = {
  useStore: store.useStore,
  hydrate: store.hydrate,
  subscribe: store.subscribe,
  getState: store.getState,
  login(email: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const knownUser = adminUsersMock.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );

    const nextUser =
      knownUser ??
      ({
        id: "admin-session-user",
        name: normalizedEmail.split("@")[0] || "Admin",
        email: normalizedEmail,
        role: "admin",
      } satisfies MockAdminUser);

    store.setState({
      user: nextUser,
    });
  },
  logout() {
    store.setState({});
  },
};
