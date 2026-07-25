import { ArtifactStoryGrid } from "@/components/common/ArtifactStoryGrid/ArtifactStoryGrid";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
    <ArtifactStoryGrid
      columns={2}
      items={[
        {
          title: "Casaco Estrutural em La Fria",
          body: "Corte arquitetonico com forro em seda crua e botoes em osso talhado a mao.",
          href: "/artefatos/casaco-estrutural-la-fria",
          code: "AR-014",
          mediaLabel: "Casaco Estrutural — vista frontal",
          status: "available",
          priceLabel: "R$ 4.280",
        },
        {
          title: "Vestido Longo Obsidiana",
          body: "Producao exclusiva sob encomenda, medidas personalizadas, entrega em seis semanas.",
          href: "/artefatos/vestido-longo-obsidiana",
          code: "AR-021",
          mediaLabel: "Vestido Longo Obsidiana — detalhe",
          status: "bespoke",
        },
        {
          title: "Manto Ritual em Couro Cru",
          body: "Peca unica, curtida artesanalmente e costurada a mao por atelier parceiro.",
          href: "/artefatos/manto-ritual-couro-cru",
          code: "AR-006",
          mediaLabel: "Manto Ritual — textura",
          status: "unique_piece",
          priceLabel: "R$ 9.150",
        },
        {
          title: "Botas Altas em Verniz Negro",
          body: "Solado em couro, cano rigido estruturado, acabamento espelhado.",
          href: "/artefatos/botas-altas-verniz-negro",
          code: "AR-032",
          mediaLabel: "Botas Altas — perfil",
          status: "sold_out",
        },
      ]}
    />
    </Surface>
  );
}

export function ThreeColumns() {
  return (
    <Surface>
    <ArtifactStoryGrid
      columns={3}
      items={[
        {
          title: "Anel Sinete em Prata Oxidada",
          body: "Fundido a partir de molde arquivado do atelier, gravacao sob consulta.",
          href: "/artefatos/anel-sinete-prata-oxidada",
          code: "AR-045",
          mediaLabel: "Anel Sinete — macro",
          status: "available",
          priceLabel: "R$ 890",
        },
        {
          title: "Cinto Trancado em Couro Vegetal",
          body: "Trama densa, fivela em latao envelhecido, feito por curtume regional.",
          href: "/artefatos/cinto-trancado-couro-vegetal",
          code: "AR-052",
          mediaLabel: "Cinto Trancado — detalhe",
          status: "archived",
        },
        {
          title: "Capa Longa em La Encerada",
          body: "Impermeabilizada artesanalmente, capuz estruturado, caimento arquitetonico.",
          href: "/artefatos/capa-longa-la-encerada",
          code: "AR-058",
          mediaLabel: "Capa Longa — vista lateral",
          status: "available",
          priceLabel: "R$ 5.640",
        },
      ]}
    />
    </Surface>
  );
}
