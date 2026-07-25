import { PlaceholderSection } from "@/components/common/PlaceholderSection/PlaceholderSection";

export function Default() {
  return (
    <PlaceholderSection
      label="Sob Encomenda"
      body="Esta secao esta reservada para pecas produzidas exclusivamente apos consulta com o atelier."
    />
  );
}

export function ComingSoon() {
  return (
    <PlaceholderSection
      label="Arquivo em Construcao"
      body="Estamos digitalizando o arquivo historico do atelier. Novas pecas serao publicadas em breve."
    />
  );
}
