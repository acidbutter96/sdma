import { Input } from "@/components/ui/Input/Input";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <Input label="E-mail" name="email" type="email" placeholder="seu@email.com" />
    </Surface>
  );
}

export function Filled() {
  return (
    <Surface>
      <Input
        label="Nome completo"
        name="fullName"
        defaultValue="Isabela Monteiro"
      />
    </Surface>
  );
}

export function Disabled() {
  return (
    <Surface>
      <Input
        label="Código promocional"
        name="promoCode"
        defaultValue="ATELIER10"
        disabled
      />
    </Surface>
  );
}

export function Invalid() {
  return (
    <Surface>
      <Input
        label="CEP"
        name="postalCode"
        defaultValue="0000-000"
        aria-invalid="true"
      />
    </Surface>
  );
}
