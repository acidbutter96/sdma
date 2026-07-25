import { SectionTitle } from "@/components/ui/SectionTitle/SectionTitle";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <SectionTitle>Nova Coleção Inverno</SectionTitle>
    </Surface>
  );
}

export function PageHeading() {
  return (
    <Surface>
      <SectionTitle as="h1">Atelier SDMA</SectionTitle>
    </Surface>
  );
}

export function Subsection() {
  return (
    <Surface>
      <SectionTitle as="h3">Peças em Edição Limitada</SectionTitle>
    </Surface>
  );
}
