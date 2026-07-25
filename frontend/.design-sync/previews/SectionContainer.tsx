import { SectionContainer } from "@/components/layout/SectionContainer/SectionContainer";

// See .design-sync/learnings/layout-batch.md #1: the capture harness's card
// body has no background of its own, so the story supplies the same dark
// backdrop SectionContainer is always mounted against in production.
export function CollectionIntro() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--color-black-abyss)" }}>
      <SectionContainer>
        <p style={{ margin: 0, fontSize: "0.75rem", letterSpacing: "0.2em", textTransform: "uppercase", color: "var(--color-chrome-silver)" }}>
          Colecao Cinzas
        </p>
        <h2 style={{ margin: "0.75rem 0 0", fontSize: "1.75rem", color: "var(--color-bone-white)" }}>
          Estruturas em La Fria
        </h2>
        <p style={{ margin: "1rem 0 0", fontSize: "0.95rem", lineHeight: 1.7, color: "var(--color-chrome-silver)", maxWidth: "38rem" }}>
          Uma serie de dezoito pecas, produzidas em pequena escala em nosso
          atelie em Sao Paulo, exploram tons de cinza e osso contra volumes
          rigidos e forros em seda crua.
        </p>
      </SectionContainer>
    </div>
  );
}
