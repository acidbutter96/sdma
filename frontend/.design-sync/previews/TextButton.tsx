import { TextButton } from "@/components/ui/TextButton/TextButton";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <TextButton href="/artefatos">Ver todos os artefatos</TextButton>
    </Surface>
  );
}

export function ProductLink() {
  return (
    <Surface>
      <TextButton href="/artefatos/casaco-estrutural-la-fria">
        Ver detalhes do artefato
      </TextButton>
    </Surface>
  );
}
