import type { BespokeRequestDraft } from "@/types/bespoke";

export function submitMockBespokeRequest(draft: BespokeRequestDraft) {
  return {
    id: `bespoke-${Date.now()}`,
    createdAt: new Date().toISOString(),
    draft,
    status: "received" as const,
  };
}
