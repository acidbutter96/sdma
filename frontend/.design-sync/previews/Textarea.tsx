import { Textarea } from "@/components/ui/Textarea/Textarea";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <Textarea
        label="Mensagem"
        name="message"
        placeholder="Conte-nos como podemos ajudar com seu pedido de personal shopping."
      />
    </Surface>
  );
}

export function Filled() {
  return (
    <Surface>
      <Textarea
        label="Instruções de entrega"
        name="deliveryNotes"
        defaultValue="Entregar apenas ao destinatário, mediante apresentação de documento com foto. Embalagem original sem etiquetas visíveis, por favor."
      />
    </Surface>
  );
}

export function Disabled() {
  return (
    <Surface>
      <Textarea
        label="Observações do consultor"
        name="consultantNotes"
        defaultValue="Cliente prefere alfaiataria em tons neutros, tamanho 38."
        disabled
      />
    </Surface>
  );
}
