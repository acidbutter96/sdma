import { JournalStoryGrid } from "@/components/common/JournalStoryGrid/JournalStoryGrid";
import { Surface } from "./_Surface";

export function Default() {
  return (
    <Surface>
    <JournalStoryGrid
      items={[
        {
          title: "Notas sobre o Curtume de Couro Cru",
          body: "Uma visita ao atelier parceiro que trabalha exclusivamente com tecnicas pre-industriais.",
          href: "/journal/curtume-couro-cru",
          meta: "12 Mar 2026 — Materiais",
        },
        {
          title: "A Anatomia do Corte Estrutural",
          body: "Como o atelier desenvolve moldes que desafiam o corpo antes de servi-lo.",
          href: "/journal/anatomia-corte-estrutural",
          meta: "28 Fev 2026 — Processo",
        },
        {
          title: "Entre Ruinas: Bastidores da Colecao Obsidiana",
          body: "Registros do editorial fotografado em um mosteiro abandonado ao norte de Portugal.",
          href: "/journal/bastidores-colecao-obsidiana",
          meta: "05 Jan 2026 — Editorial",
        },
      ]}
    />
    </Surface>
  );
}

export function CustomActionLabel() {
  return (
    <Surface>
    <JournalStoryGrid
      actionLabel="Continuar leitura"
      items={[
        {
          title: "O Silencio como Material de Design",
          body: "Reflexoes sobre vazio, espaco negativo e a ausencia como escolha estetica deliberada.",
          href: "/journal/silencio-como-material",
          meta: "19 Nov 2025 — Ensaio",
        },
        {
          title: "Relicarios: Objetos que Carregamos",
          body: "A historia por tras da linha de acessorios em metal envelhecido do atelier.",
          href: "/journal/relicarios-objetos-que-carregamos",
          meta: "02 Out 2025 — Arquivo",
        },
      ]}
    />
    </Surface>
  );
}
