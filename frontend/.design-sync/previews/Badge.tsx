import { Badge } from "@/components/ui/Badge/Badge";
import { Surface } from "./_Surface";

export function Available() {
  return (
    <Surface>
      <Badge variant="available">Disponivel</Badge>
    </Surface>
  );
}

export function Bespoke() {
  return (
    <Surface>
      <Badge variant="bespoke">Sob Encomenda</Badge>
    </Surface>
  );
}

export function UniquePiece() {
  return (
    <Surface>
      <Badge variant="unique_piece">Peca Unica</Badge>
    </Surface>
  );
}

export function Archived() {
  return (
    <Surface>
      <Badge variant="archived">Arquivado</Badge>
    </Surface>
  );
}

export function SoldOut() {
  return (
    <Surface>
      <Badge variant="sold_out">Esgotado</Badge>
    </Surface>
  );
}
