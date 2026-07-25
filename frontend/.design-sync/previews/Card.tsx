import { Card } from "@/components/ui/Card/Card";
import { Eyebrow } from "@/components/ui/Eyebrow/Eyebrow";
import { Badge } from "@/components/ui/Badge/Badge";
import { TextButton } from "@/components/ui/TextButton/TextButton";

export function ArtifactSummary() {
  return (
    <Card>
      <Eyebrow>Colecao Cinzas</Eyebrow>
      <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-bone-white)" }}>
        Casaco Estrutural em La Fria
      </h3>
      <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-chrome-silver)" }}>
        Corte arquitetonico, forro em seda crua, botoes em osso talhado a mao.
      </p>
      <Badge variant="available">Disponivel</Badge>
      <TextButton href="/artefatos/casaco-estrutural-la-fria">Ver detalhes</TextButton>
    </Card>
  );
}

export function AsSection() {
  return (
    <Card as="section">
      <Eyebrow>Atelier</Eyebrow>
      <h3 style={{ margin: 0, fontSize: "1.1rem", color: "var(--color-bone-white)" }}>
        Sob Encomenda: Vestido Longo Obsidiana
      </h3>
      <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-chrome-silver)" }}>
        Producao exclusiva, medidas personalizadas, entrega em seis semanas.
      </p>
      <Badge variant="bespoke">Sob Encomenda</Badge>
    </Card>
  );
}
