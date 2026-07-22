"use client";

import { useEffect, useSyncExternalStore } from "react";

type Listener = () => void;
type Updater<T> = T | ((current: T) => T);

type PersistedStore<T> = {
  getState: () => T;
  setState: (updater: Updater<T>) => void;
  subscribe: (listener: Listener) => () => void;
  hydrate: () => void;
  useStore: <Selected>(selector: (state: T) => Selected) => Selected;
};

export function createPersistedStore<T>(
  storageKey: string,
  initialState: T,
): PersistedStore<T> {
  let state = initialState;
  let hydrated = false;
  const listeners = new Set<Listener>();

  const notify = () => {
    listeners.forEach((listener) => listener());
  };

  const persist = () => {
    if (typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(storageKey, JSON.stringify(state));
  };

  const hydrate = () => {
    if (hydrated || typeof window === "undefined") {
      return;
    }

    hydrated = true;

    const storedValue = window.localStorage.getItem(storageKey);

    if (!storedValue) {
      return;
    }

    try {
      state = JSON.parse(storedValue) as T;
      notify();
    } catch {
      window.localStorage.removeItem(storageKey);
    }
  };

  const setState = (updater: Updater<T>) => {
    const nextState =
      typeof updater === "function"
        ? (updater as (current: T) => T)(state)
        : updater;

    state = nextState;
    persist();
    notify();
  };

  const subscribe = (listener: Listener) => {
    hydrate();
    listeners.add(listener);

    return () => {
      listeners.delete(listener);
    };
  };

  const useStore = <Selected,>(selector: (storeState: T) => Selected) => {
    useEffect(() => {
      hydrate();
    }, []);

    return useSyncExternalStore(
      subscribe,
      () => selector(state),
      () => selector(initialState),
    );
  };

  return {
    getState: () => state,
    setState,
    subscribe,
    hydrate,
    useStore,
  };
}
