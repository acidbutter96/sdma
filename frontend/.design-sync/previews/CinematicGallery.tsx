import { CinematicGallery } from "@/components/ui/CinematicGallery/CinematicGallery";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
      <CinematicGallery
        items={[
          {
            id: "casaco-alfaiataria",
            label: "Casaco Alfaiataria Noturna",
            caption:
              "Lã dupla-face cortada à mão, forro em cetim preto. Peça única da coleção Inverno 26.",
          },
          {
            id: "vestido-seda",
            label: "Vestido Seda Preta",
            caption: "Seda encorpada com caimento fluido e fecho invisível nas costas.",
          },
          {
            id: "bota-couro",
            label: "Bota Couro Escovado",
            caption: "Couro italiano escovado, sola em borracha vulcanizada artesanal.",
          },
        ]}
      />
    </Surface>
  );
}

export function TwoItems() {
  return (
    <Surface>
      <CinematicGallery
        items={[
          {
            id: "blazer-cropped",
            label: "Blazer Cropped Estruturado",
            caption: "Ombreiras marcadas, botões em metal escovado. Edição limitada.",
          },
          {
            id: "calca-alfaiataria",
            label: "Calça Alfaiataria Reta",
            caption: "Cintura alta, cós interno em cetim, caimento reto até o tornozelo.",
          },
        ]}
      />
    </Surface>
  );
}
