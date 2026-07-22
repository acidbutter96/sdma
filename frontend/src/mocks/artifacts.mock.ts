import type { Artifact } from "@/types/artifact";

export const artifactsMock: Artifact[] = [
  {
    id: "artifact-1",
    slug: "harness-cromado",
    name: "Harness cromado",
    description: "Couro preto / corrente / spike",
    materials: ["couro preto", "corrente", "spike"],
    collectionSlug: "the-chains",
    year: 2026,
    status: "available",
    images: ["/artifacts/catacomb-altar-01.jpg"],
  },
  {
    id: "artifact-2",
    slug: "choker-sangue",
    name: "Choker sangue",
    description: "Couro vermelho / argolas",
    materials: ["couro vermelho", "argolas"],
    collectionSlug: "the-red-room",
    year: 2026,
    status: "available",
    images: ["/artifacts/obsidian-vessel-01.jpg"],
  },
  {
    id: "artifact-3",
    slug: "headpiece-ritual",
    name: "Headpiece ritual",
    description: "Spikes / ferragens / editorial",
    materials: ["spikes", "ferragens"],
    collectionSlug: "the-ritual",
    year: 2026,
    status: "bespoke",
    images: ["/artifacts/headpiece-ritual-01.jpg"],
  },
];
