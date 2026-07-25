import { CollectionShowcaseGrid } from "@/components/common/CollectionShowcaseGrid/CollectionShowcaseGrid";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
    <CollectionShowcaseGrid
      items={[
        {
          title: "Colecao Cinzas",
          body: "Uma meditacao sobre o luto em algodao encerado e la fria.",
          href: "/colecoes/cinzas",
          hint: "Outono/Inverno 2026",
          mediaLabel: "Colecao Cinzas — editorial",
        },
        {
          title: "Colecao Obsidiana",
          body: "Silhuetas rigidas em preto absoluto, inspiradas em arquitetura gotica.",
          href: "/colecoes/obsidiana",
          hint: "Colecao permanente",
          mediaLabel: "Colecao Obsidiana — editorial",
        },
        {
          title: "Colecao Vespertina",
          body: "Pecas de noite em veludo e seda crua para rituais intimos.",
          href: "/colecoes/vespertina",
          hint: "Edicao limitada — 30 pecas",
          mediaLabel: "Colecao Vespertina — editorial",
        },
        {
          title: "Colecao Relicario",
          body: "Acessorios em metal envelhecido, pensados como objetos de devocao.",
          href: "/colecoes/relicario",
          hint: "Primavera/Verao 2027",
          mediaLabel: "Colecao Relicario — editorial",
        },
      ]}
    />
    </Surface>
  );
}
