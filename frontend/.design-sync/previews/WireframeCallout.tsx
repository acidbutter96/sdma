import { WireframeCallout } from "@/components/common/WireframeCallout/WireframeCallout";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <WireframeCallout
        title="Atendimento Sob Encomenda"
        body="Agende uma consulta privada com o atelier para pecas de medida exclusiva."
        actionLabel="Agendar consulta"
        actionHref="/sob-encomenda"
      />
    </Surface>
  );
}

export function NewsletterInvite() {
  return (
    <Surface>
      <WireframeCallout
        title="Antes de Todos"
        body="Assine o journal do atelier para acesso antecipado a novas colecoes e edicoes limitadas."
        actionLabel="Assinar journal"
        actionHref="/journal/assinar"
      />
    </Surface>
  );
}
