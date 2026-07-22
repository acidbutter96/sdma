"use client";

import type { Artifact } from "@/types/artifact";

import { artifactsMock } from "@/mocks/artifacts.mock";
import { createCrudStore } from "@/store/utils/createCrudStore";

export const adminArtifactsStore = createCrudStore<Artifact>(
  "sdma-admin-artifacts",
  artifactsMock,
);
