import { WireframeSection } from "@/components/common/WireframeSection/WireframeSection";
import { Surface } from "./_Surface";

export function WithEyebrow() {
  return (
    <Surface>
      <WireframeSection
        eyebrow="Atelier"
        title="Construído sobre medida, peça por peça"
        description="Cada encomenda nasce de uma conversa sobre corpo, ocasião e material — e é costurada à mão em nosso atelier em Sao Paulo."
      />
    </Surface>
  );
}

export function WithContent() {
  return (
    <Surface>
      <WireframeSection
        eyebrow="Coleção"
        title="Penumbra, Outono-Inverno"
        description="Uma coleção sobre sombra, estrutura e a luz que sobra ao fim do dia — lã fria, couro escovado e metais envelhecidos."
      >
        <p style={{ color: "#c9c9c9" }}>
          Sete looks fotografados ao amanhecer, cada um numerado e assinado pela
          equipe do atelier.
        </p>
      </WireframeSection>
    </Surface>
  );
}
