"use client";

import type { JournalPost } from "@/types/journal";

import { journalMock } from "@/mocks/journal.mock";
import { createCrudStore } from "@/store/utils/createCrudStore";

export const adminJournalStore = createCrudStore<JournalPost>(
  "sdma-admin-journal",
  journalMock,
);
