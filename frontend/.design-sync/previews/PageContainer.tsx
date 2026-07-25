import { PageContainer } from "@/components/layout/PageContainer/PageContainer";

// The capture harness's card body has no background of its own (see
// .design-sync/learnings/layout-batch.md #1) — PageContainer relies on the
// storefront's real <body> to paint the dark surface it's always shown
// against, so the story wraps it in that same dark backdrop to stay
// representative of production usage.
export function ManifestoPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <PageContainer>
        <h1 style={{ margin: 0, fontSize: "2rem", letterSpacing: "0.02em", color: "var(--color-bone-white)" }}>
          Manifesto
        </h1>
        <p style={{ margin: "1.5rem 0 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--color-chrome-silver)", maxWidth: "42rem" }}>
          Trabalhamos com silhuetas que resistem ao tempo. Cada peca nasce de um
          processo lento, deliberado, quase arquitetonico — tecidos escolhidos
          por sua memoria, cortes que respeitam o corpo sem se submeter a ele.
        </p>
        <p style={{ margin: "1rem 0 0", fontSize: "1rem", lineHeight: 1.7, color: "var(--color-chrome-silver)", maxWidth: "42rem" }}>
          Nao seguimos temporadas. Seguimos ideias que amadurecem.
        </p>
      </PageContainer>
    </div>
  );
}
